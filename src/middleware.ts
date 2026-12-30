import { defineMiddleware } from 'astro:middleware';

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://cloudflareinsights.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  // Cloudflare Web Analytics beacon posts to cloudflareinsights.com/cdn-cgi/rum;
  // omitting it there logs a console CORS error and silently drops page views.
  "connect-src 'self' https://base-impact-helper-2977.twil.io https://static.cloudflareinsights.com https://cloudflareinsights.com https://challenges.cloudflare.com",
  "frame-src 'self' https://zeffy.io",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://zeffy.io",
  "object-src 'none'",
].join('; ');

// /directory/ SSR-renders every card (the client filters that same DOM), which
// can exceed the Worker CPU limit and intermittently return Cloudflare 1102
// "Worker exceeded CPU time limit" 503s. Serve the last good HTML from the
// Cache API for 60s so the expensive render happens once per window; D1 remains
// the source on a miss. These pages set no cookies, so the response is safe to
// share across visitors.
const DIRECTORY_CACHE_TTL_MS = 60_000;
const DIRECTORY_CACHE_PATH = '/directory/';
const CACHE_AT_HEADER = 'x-directory-cache-at';

function applySecurityHeaders(response: Response): void {
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.headers.set('Content-Security-Policy-Report-Only', CSP);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'geolocation=(self), microphone=(), camera=()');
}

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const cacheable =
    context.request.method === 'GET' && url.pathname === DIRECTORY_CACHE_PATH;
  const cacheKey = cacheable
    ? new Request(`${url.origin}${url.pathname}`, { method: 'GET' })
    : null;

  if (cacheKey) {
    try {
      const cached = await caches.default.match(cacheKey);
      if (cached) {
        const storedAt = Number(cached.headers.get(CACHE_AT_HEADER) ?? 0);
        if (Number.isFinite(storedAt) && Date.now() - storedAt < DIRECTORY_CACHE_TTL_MS) {
          const headers = new Headers(cached.headers);
          headers.delete(CACHE_AT_HEADER);
          headers.set('x-directory-cache', 'HIT');
          return new Response(cached.body, {
            status: cached.status,
            statusText: cached.statusText,
            headers,
          });
        }
      }
    } catch {
      // Cache API unavailable (local dev); render normally.
    }
  }

  const response = await next();
  applySecurityHeaders(response);

  if (cacheKey) {
    const isHtml = (response.headers.get('content-type') ?? '').includes('text/html');
    if (response.status === 200 && isHtml) {
      try {
        const toCache = response.clone();
        toCache.headers.set(CACHE_AT_HEADER, String(Date.now()));
        toCache.headers.delete('x-directory-cache');
        await caches.default.put(cacheKey, toCache);
        response.headers.set('x-directory-cache', 'MISS');
      } catch {
        response.headers.set('x-directory-cache', 'BYPASS');
      }
    } else {
      response.headers.set('x-directory-cache', 'BYPASS');
    }
  }

  return response;
});