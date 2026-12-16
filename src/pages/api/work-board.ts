/**
 * /api/work-board — post a gig (kind=gig) or a marketplace item (kind=item).
 *
 * Form endpoint (plain HTML POST). Rate-limits per IP, validates, inserts into
 * gigs / marketplace_items with status 'open', then redirects back with
 * ?posted=gig|item on success or ?error=schema|rate|validation on failure so
 * the page can show a friendly message. Mirrors the volunteer-signup pattern
 * (no transaction wrapper, individual statements). Turnstile is not enforced in
 * v1 — add it once a site key is configured; rate limiting + validation are the
 * baseline guard. If migration 0007 has not been applied to D1, the insert
 * fails and the user sees ?error=schema (a friendly "being enabled" message).
 */

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

type CfEnv = { baseimpact_verify?: D1Database };

const MAX_PER_HOUR = 5;

const GIG_CATEGORIES = ['Day labor / temp', 'Skilled', 'Freelance / gig', 'Seasonal', 'Other'];
const WORK_TYPES = ['Full-time', 'Part-time', 'Temporary', 'Per-job / gig', 'Seasonal', 'Other'];
const ITEM_CATEGORIES = [
  'Furniture',
  'Tools',
  'Electronics',
  'Clothing',
  'Kids / baby',
  'Vehicle / parts',
  'Household',
  'Other',
];
const EXCHANGES = ['trade', 'give', 'either'];

async function hashIp(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function redirect(location: string): Response {
  return new Response(null, { status: 303, headers: { Location: location } });
}

function pick(value: FormDataEntryValue | null, allowed: string[], fallback: string): string {
  const v = String(value ?? '').trim();
  return allowed.includes(v) ? v : fallback;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const form = await request.formData();
    const kind = String(form.get('kind') ?? '').trim();
    const isItem = kind === 'item';
    const page = isItem ? '/trade' : '/find-work';

    const db = (env as unknown as CfEnv).baseimpact_verify;
    if (!db) return redirect(`${page}?error=schema`);

    const clientIp = clientAddress || request.headers.get('cf-connecting-ip') || 'unknown';
    const ipHash = await hashIp(clientIp);
    const action = isItem ? 'work_board_item' : 'work_board_gig';

    const limitRow = await db
      .prepare(
        `SELECT COUNT(*) AS count FROM rate_limits
         WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`
      )
      .bind(ipHash, action)
      .first<{ count: number }>();
    if ((limitRow?.count ?? 0) >= MAX_PER_HOUR) return redirect(`${page}?error=rate`);

    if (kind !== 'gig' && kind !== 'item') return redirect(`${page}?error=validation`);

    if (kind === 'gig') {
      const title = String(form.get('title') ?? '')
        .trim()
        .slice(0, 120);
      const category = pick(form.get('category'), GIG_CATEGORIES, 'Other');
      const workType = pick(form.get('work_type'), WORK_TYPES, 'Other');
      const location =
        String(form.get('location') ?? '')
          .trim()
          .slice(0, 120) || null;
      const payText =
        String(form.get('pay_text') ?? '')
          .trim()
          .slice(0, 80) || null;
      const summary = String(form.get('summary') ?? '')
        .trim()
        .slice(0, 2000);
      const details =
        String(form.get('details') ?? '')
          .trim()
          .slice(0, 5000) || null;
      const contact =
        String(form.get('contact') ?? '')
          .trim()
          .slice(0, 200) || null;

      if (!title || !summary) return redirect(`${page}?error=validation`);

      try {
        await db
          .prepare(
            `INSERT INTO gigs (title, category, work_type, location, pay_text, summary, details, contact, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')`
          )
          .bind(title, category, workType, location, payText, summary, details, contact)
          .run();
      } catch {
        return redirect(`${page}?error=schema`);
      }
      try {
        await db
          .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
          .bind(ipHash, action)
          .run();
      } catch {
        // best-effort rate log; do not fail the post
      }
      return redirect(`${page}?posted=gig`);
    }

    const title = String(form.get('title') ?? '')
      .trim()
      .slice(0, 120);
    const category = pick(form.get('category'), ITEM_CATEGORIES, 'Other');
    const exchange = pick(form.get('exchange'), EXCHANGES, 'trade');
    const condition =
      String(form.get('condition') ?? '')
        .trim()
        .slice(0, 60) || null;
    const location =
      String(form.get('location') ?? '')
        .trim()
        .slice(0, 120) || null;
    const description = String(form.get('description') ?? '')
      .trim()
      .slice(0, 2000);
    const details =
      String(form.get('details') ?? '')
        .trim()
        .slice(0, 5000) || null;
    const contact =
      String(form.get('contact') ?? '')
        .trim()
        .slice(0, 200) || null;

    if (!title || !description) return redirect(`${page}?error=validation`);

    try {
      await db
        .prepare(
          `INSERT INTO marketplace_items
             (title, category, exchange, condition, location, description, details, contact, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')`
        )
        .bind(title, category, exchange, condition, location, description, details, contact)
        .run();
    } catch {
      return redirect(`${page}?error=schema`);
    }
    try {
      await db
        .prepare('INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)')
        .bind(ipHash, action)
        .run();
    } catch {
      // best-effort rate log; do not fail the post
    }
    return redirect(`${page}?posted=item`);
  } catch {
    return redirect('/find-work?error=schema');
  }
};
