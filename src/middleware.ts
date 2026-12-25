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

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.headers.set('Content-Security-Policy-Report-Only', CSP);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'geolocation=(self), microphone=(), camera=()');
  return response;
});