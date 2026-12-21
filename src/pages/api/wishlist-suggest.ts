import type { APIRoute } from 'astro';

import { env } from 'cloudflare:workers';

type CfEnv = { baseimpact_verify?: D1Database };

export const prerender = false;

const MAX_SUBMISSIONS_PER_HOUR = 3;
const KINDS = new Set(['item', 'website', 'feedback', 'other']);

const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

async function hashIp(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function isRateLimited(
  db: D1Database,
  ipHash: string,
  action: string,
  maxPerHour: number
): Promise<boolean> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS count FROM rate_limits
       WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`
    )
    .bind(ipHash, action)
    .first<{ count: number }>();
  return (row?.count ?? 0) >= maxPerHour;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const db = (env as unknown as CfEnv).baseimpact_verify;
  if (!db) return json({ error: 'Server error' }, 500);

  try {
    const body = (await request.json()) as {
      kind?: string;
      name?: string;
      email?: string;
      message?: string;
      company?: string;
    };

    // Honeypot: real visitors do not fill this hidden field.
    if (body.company) return json({ ok: true });

    const kind = body.kind?.trim() ?? 'other';
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const message = body.message?.trim() ?? '';

    if (!KINDS.has(kind)) return json({ error: 'Invalid feedback type' }, 400);
    if (message.length < 5 || message.length > 2000) {
      return json({ error: 'Please add a short message (5–2000 characters).' }, 400);
    }
    if (name.length > 120 || email.length > 200) {
      return json({ error: 'Contact details are too long.' }, 400);
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please enter a valid email, or leave it blank.' }, 400);
    }

    const clientIp = clientAddress || request.headers.get('cf-connecting-ip') || 'unknown';
    const ipHash = await hashIp(clientIp);

    if (await isRateLimited(db, ipHash, 'wishlist_suggest', MAX_SUBMISSIONS_PER_HOUR)) {
      return json({ error: 'Too many submissions. Please try again later.' }, 429);
    }

    await db
      .prepare('INSERT INTO wishlist_suggestions (kind, name, email, message) VALUES (?, ?, ?, ?)')
      .bind(kind, name || null, email || null, message)
      .run();

    await db
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'wishlist_suggest')
      .run();

    return json({ ok: true });
  } catch {
    return json({ error: 'Server error' }, 500);
  }
};
