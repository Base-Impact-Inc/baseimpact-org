import { env } from 'cloudflare:workers';

import { SAMPLE_GIGS, SAMPLE_ITEMS } from './data';
import type { Gig, MarketplaceItem, WorkBoard, WorkBoardSource } from './types';

type Row = Record<string, unknown>;

function str(value: unknown): string {
  return typeof value === 'string' ? value : value == null ? '' : String(value);
}

function num(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function mapGig(row: Row): Gig {
  return {
    id: num(row.id),
    title: str(row.title),
    category: str(row.category) || 'Other',
    workType: str(row.work_type) || 'Other',
    location: str(row.location),
    payText: str(row.pay_text),
    summary: str(row.summary),
    details: str(row.details),
    contact: str(row.contact),
    status: str(row.status) || 'open',
    createdAt: str(row.created_at),
  };
}

function mapItem(row: Row): MarketplaceItem {
  return {
    id: num(row.id),
    title: str(row.title),
    category: str(row.category) || 'Other',
    exchange: str(row.exchange) || 'trade',
    condition: str(row.condition),
    location: str(row.location),
    description: str(row.description),
    details: str(row.details),
    contact: str(row.contact),
    status: str(row.status) || 'open',
    createdAt: str(row.created_at),
  };
}

async function query(db: D1Database, sql: string): Promise<Row[]> {
  const result = await db.prepare(sql).all();
  return (result?.results ?? []) as Row[];
}

/**
 * Load open gigs and marketplace items from D1.
 *
 * - missing/unreachable table or binding -> bundled samples
 * - query succeeds with rows -> database rows
 * - query succeeds with zero rows -> explicit empty state (no samples)
 */
type Loaded<T> = { rows: T[] | null; source: WorkBoardSource };

async function loadOpen<T>(
  db: D1Database | undefined,
  sql: string,
  map: (row: Row) => T
): Promise<Loaded<T>> {
  if (!db) return { rows: null, source: 'snapshot' };
  try {
    const rows = await query(db, sql);
    if (rows.length === 0) return { rows: [], source: 'empty' };
    return { rows: rows.map(map), source: 'database' };
  } catch {
    return { rows: null, source: 'snapshot' };
  }
}

export async function loadWorkBoard(): Promise<WorkBoard> {
  const db = (env as unknown as { baseimpact_verify?: D1Database })?.baseimpact_verify;

  const gigs = await loadOpen<Gig>(
    db,
    "SELECT * FROM gigs WHERE status = 'open' ORDER BY created_at DESC LIMIT 100",
    mapGig
  );
  const items = await loadOpen<MarketplaceItem>(
    db,
    "SELECT * FROM marketplace_items WHERE status = 'open' ORDER BY created_at DESC LIMIT 100",
    mapItem
  );

  return {
    gigs: gigs.rows ?? SAMPLE_GIGS,
    items: items.rows ?? SAMPLE_ITEMS,
    gigsSource: gigs.source,
    itemsSource: items.source,
  };
}
