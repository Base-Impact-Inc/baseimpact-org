import type { APIRoute } from 'astro';

import { env } from 'cloudflare:workers';

type CfEnv = { baseimpact_verify?: D1Database };

export const prerender = false;

const MAX_VOTES_PER_HOUR = 20;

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

async function countFor(db: D1Database, itemId: number): Promise<number> {
  const row = await db
    .prepare('SELECT COUNT(*) AS count FROM wishlist_votes WHERE item_id = ?')
    .bind(itemId)
    .first<{ count: number }>();
  return row?.count ?? 0;
}

export const GET: APIRoute = async () => {
  const db = (env as unknown as CfEnv).baseimpact_verify;
  if (!db) return json({ error: 'Server error', counts: {} }, 500);

  try {
    const result = await db
      .prepare('SELECT item_id, COUNT(*) AS count FROM wishlist_votes GROUP BY item_id')
      .all();

    const counts: Record<string, number> = {};
    for (const row of result.results || []) {
      counts[String(row.item_id)] = Number(row.count);
    }

    return json({ counts });
  } catch {
    return json({ error: 'Server error', counts: {} }, 500);
  }
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const db = (env as unknown as CfEnv).baseimpact_verify;
  if (!db) return json({ error: 'Server error' }, 500);

  try {
    const body = (await request.json()) as { item_id?: number | string };
    const itemId = Number(body.item_id);

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return json({ error: 'Invalid item' }, 400);
    }

    const inventory = await db
      .prepare('SELECT item_id FROM wishlist_inventory WHERE item_id = ?')
      .bind(itemId)
      .first();
    if (!inventory) return json({ error: 'Item not found' }, 404);

    const clientIp = clientAddress || request.headers.get('cf-connecting-ip') || 'unknown';
    const ipHash = await hashIp(clientIp);

    if (await isRateLimited(db, ipHash, 'wishlist_vote', MAX_VOTES_PER_HOUR)) {
      return json({ error: 'Too many votes. Please try again later.' }, 429);
    }

    const insert = await db
      .prepare('INSERT OR IGNORE INTO wishlist_votes (item_id, ip_hash) VALUES (?, ?)')
      .bind(itemId, ipHash)
      .run();

    await db
      .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
      .bind(ipHash, 'wishlist_vote')
      .run();

    const count = await countFor(db, itemId);
    const voted = ((insert.meta as { changes?: number } | undefined)?.changes ?? 0) > 0;

    return json({ ok: true, count, voted });
  } catch {
    return json({ error: 'Server error' }, 500);
  }
};
