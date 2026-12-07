import { normalizeResource } from '../sync/dedupe.mjs';

const DEFAULT_FEED_URL = 'https://baseimpact.org/resources/feed.json';

/**
 * Fetch the generated BaseImpact.org resource feed.
 *
 * The feed is a snapshot of the reviewed directory, generated from the same
 * source files the website builds. It is the right partner feed for another
 * site that needs a complete, stable export: it includes provenance, tags,
 * eligibility, and the canonical ID.
 */
export async function fetchBaseImpactFeed({
  url = DEFAULT_FEED_URL,
  fetchImpl = globalThis.fetch,
  sourceLabel = 'BaseImpact.org',
} = {}) {
  const response = await fetchImpl(url, { headers: { accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`BaseImpact feed request failed: ${response.status} ${response.statusText} (${url})`);
  }

  const payload = await response.json();
  const rows = Array.isArray(payload)
    ? payload
    : payload.resources || payload.items || payload.data;

  if (!Array.isArray(rows)) {
    throw new Error('BaseImpact feed is not a JSON array or a { resources: [...] } object');
  }

  return rows
    .map((row) => {
      const normalized = normalizeResource(row);
      if (!normalized) return null;
      return {
        ...normalized,
        sourceId: normalized.sourceId || row.id || row.sourceId,
        sourceName: row.provider || row.name,
        sourceLabel,
      };
    })
    .filter(Boolean);
}