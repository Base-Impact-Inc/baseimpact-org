// Cloudflare Pages Function: /api/wishlist-vote
// Visitor votes for a wishlist item. One vote per visitor IP per item; rate-limited.
// Votes are signals for staff, not an automatic purchase or promise of supply.

interface Env {
  baseimpact_verify: D1Database;
}

const MAX_VOTES_PER_HOUR = 20;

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

async function countsFor(env: D1Database, itemId: number): Promise<number> {
  const row = await env
    .prepare('SELECT COUNT(*) AS count FROM wishlist_votes WHERE item_id = ?')
    .bind(itemId)
    .first<{ count: number }>();
  return row?.count ?? 0;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;

  try {
    const result = await env.baseimpact_verify
      .prepare('SELECT item_id, COUNT(*) AS count FROM wishlist_votes GROUP BY item_id')
      .all();

    const counts: Record<string, number> = {};
    for (const row of result.results || []) {
      counts[String(row.item_id)] = Number(row.count);
    }

    return new Response(JSON.stringify({ counts }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Server error', counts: {} }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const body = (await request.json()) as { item_id?: number | string };
    const itemId = Number(body.item_id);

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return new Response(JSON.stringify({ error: 'Invalid item' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const inventory = await env.baseimpact_verify
      .prepare('SELECT item_id FROM wishlist_inventory WHERE item_id = ?')
      .bind(itemId)
      .first();
    if (!inventory) {
      return new Response(JSON.stringify({ error: 'Item not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const clientIp = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const ipHash = await hashIp(clientIp);

    if (await isRateLimited(env.baseimpact_verify, ipHash, 'wishlist_vote', MAX_VOTES_PER_HOUR)) {
      return new Response(JSON.stringify({ error: 'Too many votes. Please try again later.' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const insert = await env.baseimpact_verify
      .prepare('INSERT OR IGNORE INTO wishlist_votes (item_id, ip_hash) VALUES (?, ?)')
      .bind(itemId, ipHash)
      .run();

    await env.baseimpact_verify
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'wishlist_vote')
      .run();

    const count = await countsFor(env.baseimpact_verify, itemId);
    const voted = ((insert.meta as { changes?: number } | undefined)?.changes ?? 0) > 0;

    return new Response(JSON.stringify({ ok: true, count, voted }), {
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
