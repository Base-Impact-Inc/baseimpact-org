import { env } from 'cloudflare:workers';

import { ALL_RESOURCES } from './data';

export type SiteStats = {
  resources: number;
  serviceTypes: number;
  helpAvailable: string;
  source: 'database' | 'snapshot';
};

const HELP_AVAILABLE = '24/7';

/** Counts from the bundled snapshot. Used for the no-JS/first-paint fallback. */
export function snapshotStats(): SiteStats {
  return {
    resources: ALL_RESOURCES.length,
    serviceTypes: new Set(ALL_RESOURCES.map((resource) => resource.group).filter(Boolean)).size,
    helpAvailable: HELP_AVAILABLE,
    source: 'snapshot',
  };
}

async function databaseStats(): Promise<SiteStats | null> {
  const db = (
    env as unknown as {
      baseimpact_verify?: {
        prepare: (sql: string) => { first: () => Promise<Record<string, unknown> | null> };
      };
    }
  ).baseimpact_verify;

  if (!db) return null;

  try {
    const row = await db
      .prepare(
        `SELECT
          COUNT(*) AS resources,
          COUNT(DISTINCT help_group) AS serviceTypes
         FROM resources`
      )
      .first();

    if (!row) return null;
    const resources = Number(row.resources);
    if (!Number.isFinite(resources) || resources === 0) return null;

    return {
      resources,
      serviceTypes: Number(row.serviceTypes) || 0,
      helpAvailable: HELP_AVAILABLE,
      source: 'database',
    };
  } catch {
    return null;
  }
}

export async function getSiteStats(): Promise<SiteStats> {
  return (await databaseStats()) ?? snapshotStats();
}
