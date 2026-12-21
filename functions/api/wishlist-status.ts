// Cloudflare Pages Function: /api/wishlist-status
// Public inventory and recent giveaway highlights for the wishlist.
// Available counts are staff-entered; NULL means "not reported yet".

interface Env {
  baseimpact_verify: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;

  try {
    const inventory = await env.baseimpact_verify
      .prepare(
        `SELECT item_id, needed, available, reserved, given_out, updated_at, note
         FROM wishlist_inventory
         ORDER BY item_id`
      )
      .all();

    const giveaways = await env.baseimpact_verify
      .prepare(
        `SELECT id, item_id, item_name, quantity, recipient_area, partner, given_on, note
         FROM wishlist_giveaways
         ORDER BY given_on DESC, id DESC
         LIMIT 20`
      )
      .all();

    return new Response(
      JSON.stringify({
        inventory: inventory.results || [],
        giveaways: giveaways.results || [],
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      }
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Server error', inventory: [], giveaways: [] }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
