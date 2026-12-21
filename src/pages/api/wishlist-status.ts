import type { APIRoute } from 'astro';

import { env } from 'cloudflare:workers';

type CfEnv = { baseimpact_verify?: D1Database };

export const prerender = false;

const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const GET: APIRoute = async () => {
  const db = (env as unknown as CfEnv).baseimpact_verify;
  if (!db) return json({ error: 'Server error', inventory: [], giveaways: [] }, 500);

  try {
    const inventory = await db
      .prepare(
        `SELECT item_id, needed, available, reserved, given_out, updated_at, note
         FROM wishlist_inventory
         ORDER BY item_id`
      )
      .all();

    const giveaways = await db
      .prepare(
        `SELECT id, item_id, item_name, quantity, recipient_area, partner, given_on, note
         FROM wishlist_giveaways
         ORDER BY given_on DESC, id DESC
         LIMIT 20`
      )
      .all();

    return json({ inventory: inventory.results || [], giveaways: giveaways.results || [] });
  } catch {
    return json({ error: 'Server error', inventory: [], giveaways: [] }, 500);
  }
};
