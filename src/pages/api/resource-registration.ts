/**
 * /api/resource-registration — provider submits a resource for review.
 *
 * The submission is stored with status "pending". It is never inserted into the
 * public `resources` table automatically; a staff member reviews it and adds the
 * listing through the normal directory process.
 */

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

type CfEnv = {
  baseimpact_verify?: D1Database;
  TURNSTILE_SECRET?: string;
};

const SERVICE_TYPES = new Set([
  'food',
  'shelter',
  'housing',
  'phone',
  'lifeline',
  'technology',
  'jobs',
  'health',
  'legal',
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
  return htmlResult('Not submitted', message, status, [
    ['/register', 'Register a resource'],
    ['/partners', 'Partners'],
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

function jsonArray(value: FormDataEntryValue | string | null | undefined): string {
  if (Array.isArray(value)) return JSON.stringify(value.map((v) => String(v)).slice(0, 20));
  const text = String(value ?? '').trim();
  if (!text) return '[]';
  return JSON.stringify(
    text.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 20)
  );
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const cf = env as unknown as CfEnv;
  try {
    const contentType = request.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const body = isJson ? await request.json() : Object.fromEntries(await request.formData());
    const wantsJson =
      isJson || (request.headers.get('accept') ?? '').includes('application/json');

    const organization = String(body.organization ?? '').trim();
    const contactName = String(body.contact_name ?? body.contactName ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const website = String(body.website ?? '').trim();
    const serviceType = String(body.service_type ?? body.serviceType ?? '').trim();
    const programName = String(body.program_name ?? body.programName ?? '').trim();
    const description = String(body.description ?? '').trim();
    const eligibility = String(body.eligibility ?? '').trim();
    const documents = String(body.documents ?? '').trim();
    const hoursText = String(body.hours_text ?? body.hoursText ?? '').trim();
    const address = String(body.address ?? '').trim();
    const city = String(body.city ?? '').trim();
    const state = String(body.state ?? 'FL').trim() || 'FL';
    const zip = String(body.zip ?? '').trim();
    const county = String(body.county ?? '').trim();
    const services = jsonArray(body.services ?? null);
    const languages = jsonArray(body.languages ?? null);
    const accessibility = String(body.accessibility ?? '').trim();
    const notes = String(body.notes ?? '').trim();
    const token = String(body['cf-turnstile-response'] ?? body.turnstileToken ?? '').trim();

    if (!organization || !contactName || !email || !serviceType || !description || !hoursText) {
      return fail(request, 'Please fill in the organization, contact, email, service type, description, and hours.', 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return fail(request, 'Please enter a valid email address.', 400);
    }
    if (!SERVICE_TYPES.has(serviceType)) return fail(request, 'Choose a valid service type.', 400);
    if (
      organization.length > 200 ||
      contactName.length > 200 ||
      email.length > 200 ||
      phone.length > 100 ||
      website.length > 300 ||
      programName.length > 200 ||
      description.length > 4000 ||
      eligibility.length > 2000 ||
      documents.length > 2000 ||
      hoursText.length > 500 ||
      address.length > 300 ||
      city.length > 100 ||
      zip.length > 20 ||
      county.length > 100 ||
      accessibility.length > 1000 ||
      notes.length > 4000
    ) {
      return fail(request, 'Some of the details are too long. Please shorten them and try again.', 400);
    }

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
      .bind(ipHash, 'resource_registration')
      .first<{ count: number }>();
    if ((limitRow?.count ?? 0) >= MAX_PER_HOUR) {
      return fail(request, 'You have submitted several listings recently. Please wait an hour, then try again.', 429);
    }

    await db
      .prepare(
        `INSERT INTO resource_submissions
          (organization, contact_name, email, phone, website, service_type, program_name,
           description, eligibility, documents, hours_text, address, city, state, zip, county,
           services, languages, accessibility, notes, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
      )
      .bind(
        organization.slice(0, 200),
        contactName.slice(0, 200),
        email.slice(0, 200),
        phone.slice(0, 100) || null,
        website.slice(0, 300) || null,
        serviceType,
        programName.slice(0, 200) || null,
        description.slice(0, 4000),
        eligibility.slice(0, 2000) || null,
        documents.slice(0, 2000) || null,
        hoursText.slice(0, 500),
        address.slice(0, 300) || null,
        city.slice(0, 100) || null,
        state.slice(0, 2) || 'FL',
        zip.slice(0, 20) || null,
        county.slice(0, 100) || null,
        services,
        languages,
        accessibility.slice(0, 1000) || null,
        notes.slice(0, 4000) || null
      )
      .run();
    await db
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'resource_registration')
      .run();

    if (wantsJson) return json({ ok: true, status: 'pending' }, 201);
    return htmlResult(
      'Submission received',
      'Thanks — your listing is in the review queue. Base Impact reviews every provider submission before publishing, so it is not live in the directory yet. A person will contact you if something is missing.',
      201,
      [
        ['/directory', 'Browse the directory'],
        ['/partners', 'Partner with Base Impact'],
        ['/apply', 'Apply for help'],
      ]
    );
  } catch {
    return fail(request, 'Something went wrong on our side. Please try again in a few minutes.', 500);
  }
};