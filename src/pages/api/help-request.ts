/**
 * /api/help-request — person asks Base Impact for help applying or navigating.
 *
 * Accepts a plain form POST (no-JS fallback) or JSON. Stores a pending request
 * for staff follow-up. Never publishes anything to the directory.
 */

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

type CfEnv = {
  baseimpact_verify?: D1Database;
  TURNSTILE_SECRET?: string;
};

const NEEDS = new Set([
  'food',
  'shelter',
  'housing',
  'phone',
  'lifeline',
  'jobs',
  'technology',
  'other',
]);
const MAX_PER_HOUR = 5;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function htmlResult(title: string, message: string, status: number, links: Array<[string, string]>): Response {
  const linkList = links
    .map(([href, label]) => `<li class="mb-2"><a href="${href}">${label}</a></li>`)
    .join('');
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} - Base Impact</title>
<style>
  :root { color-scheme: light; }
  body { margin: 0; font: 16px/1.6 system-ui, -apple-system, "Segoe UI", sans-serif; background: #f8fafc; color: #0f172a; }
  main { max-width: 38rem; margin: 0 auto; padding: 4rem 1.25rem; }
  h1 { font-size: 1.6rem; margin: 0 0 .75rem; }
  p { margin: 0 0 1rem; }
  ul { padding-left: 1.25rem; }
  a { color: #1d4ed8; }
</style>
</head>
<body>
<main>
  <h1>${title}</h1>
  <p>${message}</p>
  <ul>${linkList}</ul>
</main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

function fail(request: Request, message: string, status = 400): Response {
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return json({ ok: false, error: message }, status);
  }
  return htmlResult('Not sent', message, status, [
    ['/apply', 'Apply for help'],
    ['/get-help', 'Get help 24/7'],
  ]);
}

async function hashIp(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function checkTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const cf = env as unknown as CfEnv;
  try {
    const contentType = request.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const body = isJson ? await request.json() : Object.fromEntries(await request.formData());
    const wantsJson =
      isJson || (request.headers.get('accept') ?? '').includes('application/json');

    const name = String(body.name ?? '').trim();
    const contact = String(body.contact ?? '').trim();
    const needType = String(body.need_type ?? body.need ?? '').trim();
    const situation = String(body.situation ?? '').trim();
    const token = String(body['cf-turnstile-response'] ?? body.turnstileToken ?? '').trim();

    if (!name || !contact || !needType) return fail(request, 'Please fill in your name, how to reach you, and what you need help with.', 400);
    if (name.length > 200 || contact.length > 200 || situation.length > 4000) {
      return fail(request, 'Some of the details are too long. Please shorten them and try again.', 400);
    }
    if (!NEEDS.has(needType)) return fail(request, 'Choose a valid help type.', 400);

    const db = cf.baseimpact_verify;
    if (!db) return fail(request, 'Server error. Please try again later.', 500);

    // Turnstile is optional in fallback mode. Without a secret we accept the
    // submission for manual review instead of failing closed. Set TURNSTILE_SECRET
    // to enforce bot checking; the review queue still covers unverified rows.
    const clientIp = clientAddress || request.headers.get('cf-connecting-ip') || 'unknown';

    if (cf.TURNSTILE_SECRET && !(await checkTurnstile(token, cf.TURNSTILE_SECRET, clientIp))) {
      return fail(request, 'The spam check did not complete. Please try again.', 403);
    }

    const ipHash = await hashIp(clientIp);
    const limitRow = await db
      .prepare(
        `SELECT COUNT(*) AS count FROM rate_limits
         WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`
      )
      .bind(ipHash, 'help_request')
      .first<{ count: number }>();
    if ((limitRow?.count ?? 0) >= MAX_PER_HOUR) {
      return fail(request, 'You have sent several requests recently. Please wait an hour, then try again.', 429);
    }

    await db
      .prepare('INSERT INTO help_requests (name, contact, need_type, situation) VALUES (?, ?, ?, ?)')
      .bind(name.slice(0, 200), contact.slice(0, 200), needType, situation.slice(0, 4000) || null)
      .run();
    await db
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'help_request')
      .run();

    if (wantsJson) return json({ ok: true }, 200);
    return htmlResult(
      'Request received',
      'Thanks — your request is in. A person will follow up using the contact details you provided. If you need help right now and are in immediate danger, call 911; for crisis support, call or text 988.',
      200,
      [
        ['/directory', 'Browse the resource directory'],
        ['/id-and-phone', 'Get an ID & phone (including Lifeline)'],
        ['/technology-access', 'Request a device or service help'],
        ['/get-help', 'Get help 24/7'],
      ]
    );
  } catch {
    return fail(request, 'Something went wrong on our side. Please try again in a few minutes.', 500);
  }
};