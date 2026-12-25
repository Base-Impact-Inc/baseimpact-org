import { test, expect } from '@playwright/test';

/**
 * Internal link integrity across the whole site.
 *
 * The smoke suite checks that sitemap URLs resolve and that the homepage's
 * own links resolve. This goes one step further: every page listed in the
 * sitemap is fetched, every same-origin href on it is extracted, and each
 * target is requested. A route rename or a removed page that leaves a stale
 * href behind fails here instead of shipping.
 *
 * Read-only: nothing is written and no D1 data is touched.
 */

const SITEMAP_INDEX = '/sitemap-index.xml';
const SITEMAP_URLSET = '/sitemap-0.xml';
const BATCH = 8;
const TIMEOUT = 20_000;

// The Playwright config uses BASE_URL (or localhost:4321) as baseURL, so the
// origin is the same either way. Absolute URLs keep this file independent of
// whether the `request` fixture carries a baseURL.
const ORIGIN = (process.env.BASE_URL || 'http://localhost:4321').replace(/\/+$/, '');

async function fetchText(url) {
  const res = await request.get(url, { timeout: TIMEOUT, maxRedirects: 5 });
  return { status: res.status(), body: await res.text().catch(() => '') };
}

let request;

/** Follow a sitemap index (or a plain urlset) and return every <loc>. */
async function sitemapUrls() {
  const visited = new Set();
  const urls = [];
  const queue = [`${ORIGIN}${SITEMAP_INDEX}`];

  while (queue.length > 0 && visited.size < 50) {
    const url = queue.shift();
    if (visited.has(url)) continue;
    visited.add(url);

    const { status, body } = await fetchText(url);
    if (status !== 200) continue;

    const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const isIndex = body.includes('<sitemapindex');
    for (const loc of locs) {
      if (isIndex) queue.push(loc);
      else urls.push(loc);
    }
  }

  // Fallback for environments that serve only the urlset (e.g. `astro dev`).
  if (urls.length === 0) {
    const { status, body } = await fetchText(`${ORIGIN}${SITEMAP_URLSET}`);
    if (status === 200) {
      for (const loc of body.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(loc[1]);
    }
  }
  return urls;
}

/** Same-origin hrefs on a page, fragments stripped, deduped. Query kept. */
function internalLinks(pageUrl, html) {
  const origin = new URL(pageUrl).origin;
  const found = new Set();

  for (const match of html.matchAll(/href=["']([^"']+)["']/gi)) {
    const raw = match[1].trim();
    if (!raw || /^(mailto:|tel:|javascript:|#)/i.test(raw)) continue;

    let absolute;
    try {
      absolute = new URL(raw, pageUrl);
    } catch {
      continue;
    }
    if (absolute.origin !== origin) continue;

    found.add(`${absolute.origin}${absolute.pathname}${absolute.search}`);
  }
  return [...found];
}

test.describe('internal links across the sitemap', () => {
  test('every internal link on every sitemap page resolves', async ({ request: apiRequest }) => {
    test.setTimeout(300_000);
    request = apiRequest;

    const sitemap = await sitemapUrls();
    expect(sitemap.length, 'sitemap should list pages').toBeGreaterThan(20);

    const seen = new Set();
    const broken = [];

    for (const url of sitemap) {
      const { status, body } = await fetchText(url);
      if (status !== 200) {
        broken.push({ url, status, why: 'sitemap page did not return 200' });
        continue;
      }
      if (!/<html[\s>]/i.test(body)) continue;

      for (const link of internalLinks(url, body)) {
        if (seen.has(link)) continue;
        seen.add(link);
      }
    }

    const targets = [...seen];
    expect(targets.length, 'expected a meaningful link surface').toBeGreaterThan(50);

    // Check in bounded batches so one slow page cannot stall the run.
    for (let i = 0; i < targets.length; i += BATCH) {
      const batch = targets.slice(i, i + BATCH);
      const results = await Promise.all(
        batch.map(async (url) => {
          const { status } = await fetchText(url);
          return { url, status };
        }),
      );
      for (const { url, status } of results) {
        if (status !== 200) broken.push({ url, status, why: 'internal link did not return 200' });
      }
    }

    expect(
      broken,
      `broken internal links (${broken.length}):\n` +
        broken.map((b) => `  ${b.status} ${b.url} — ${b.why}`).join('\n'),
    ).toEqual([]);
  });
});