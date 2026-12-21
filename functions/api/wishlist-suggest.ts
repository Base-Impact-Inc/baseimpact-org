// Cloudflare Pages Function: /api/wishlist-suggest
// Accepts item suggestions and general feedback from visitors.
// Rate-limited; no automatic public posting. Name/email are optional.

interface Env {
  baseimpact_verify: D1Database;
}

const MAX_SUBMISSIONS_PER_HOUR = 3;
const KINDS = new Set(['item', 'website', 'feedback', 'other']);

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function isRateLimited(
  env: D1Database,
  ipHash: string,
  action: string,
  maxPerHour: number
): Promise<boolean> {
  const row = await env
    .prepare(
      `SELECT COUNT(*) AS count FROM rate_limits
       WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`
    )
    .bind(ipHash, action)
    .first<{ count: number }>();
  return (row?.count ?? 0) >= maxPerHour;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const body = (await request.json()) as {
      kind?: string;
      name?: string;
      email?: string;
      message?: string;
      company?: string;
    };

    // Honeypot: real visitors do not fill this hidden field.
    if (body.company) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const kind = body.kind?.trim() ?? 'other';
    const name = body.name?.trim() ?? '';
    const email = body.email?.trim() ?? '';
    const message = body.message?.trim() ?? '';

    if (!KINDS.has(kind)) {
      return new Response(JSON.stringify({ error: 'Invalid feedback type' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (message.length < 5 || message.length > 2000) {
      return new Response(
        JSON.stringify({ error: 'Please add a short message (5–2000 characters).' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
    if (name.length > 120 || email.length > 200) {
      return new Response(JSON.stringify({ error: 'Contact details are too long.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Please enter a valid email, or leave it blank.' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const clientIp = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const ipHash = await hashIp(clientIp);

    if (
      await isRateLimited(
        env.baseimpact_verify,
        ipHash,
        'wishlist_suggest',
        MAX_SUBMISSIONS_PER_HOUR
      )
    ) {
      return new Response(
        JSON.stringify({ error: 'Too many submissions. Please try again later.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    await env.baseimpact_verify
      .prepare('INSERT INTO wishlist_suggestions (kind, name, email, message) VALUES (?, ?, ?, ?)')
      .bind(kind, name || null, email || null, message)
      .run();

    await env.baseimpact_verify
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'wishlist_suggest')
      .run();

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
