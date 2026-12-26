/**
 * Full-site WCAG 2.1 A/AA sweep across every URL in the sitemap.
 *
 * The smoke matrix (tests/a11y.spec.mjs) covers key routes; this covers the
 * whole published surface, including blog posts and program pages, on whatever
 * BASE_URL points at (production or a built preview).
 *
 * Read-only: it only GETs pages and runs axe-core in the browser. It does not
 * write to D1, the CMS, or any service.
 *
 * Usage:
 *   node scripts/a11y-sweep.mjs                 # BASE_URL or localhost:4321
 *   BASE_URL=https://baseimpact.org node scripts/a11y-sweep.mjs
 *   node scripts/a11y-sweep.mjs --limit 5        # first 5 URLs only
 *
 * Exit code 0 = no violations, 1 = at least one violation, 2 = setup/sitemap
 * failure.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const PER_PAGE_TIMEOUT = 25_000;
const NAV_TIMEOUT = 20_000;
const CONCURRENCY = 1; // sequential keeps the sweep predictable on production

const args = process.argv.slice(2);
const limitArg = args.indexOf('--limit');
const limit = limitArg >= 0 ? Number(args[limitArg + 1]) : Infinity;

const ORIGIN = (process.env.BASE_URL || 'http://localhost:4321').replace(/\/+$/, '');
// The sitemap emits absolute canonical URLs; when targeting a preview or a
// different origin, rewrite the host so the sweep tests what is being served.
const CANONICAL_ORIGIN = 'https://baseimpact.org';
const mapUrl = (absolute) =>
  absolute.startsWith(CANONICAL_ORIGIN) && ORIGIN !== CANONICAL_ORIGIN
    ? ORIGIN + absolute.slice(CANONICAL_ORIGIN.length)
    : absolute;
const RESULTS_FILE = path.join('test-results', 'a11y-sweep.json');

async function sitemapUrls() {
  const index = await fetch(`${ORIGIN}/sitemap-index.xml`, { redirect: 'follow' });
  if (!index.ok) throw new Error(`sitemap-index.xml returned ${index.status}`);
  const indexBody = await index.text();
  const locs = [...indexBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const loc of locs) {
    const res = await fetch(loc, { redirect: 'follow' });
    if (!res.ok) throw new Error(`sitemap ${loc} returned ${res.status}`);
    const body = await res.text();
    urls.push(...[...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  return [...new Set(urls)];
}

function summarize(violation) {
  return {
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
  };
}

const urls = (await sitemapUrls()).slice(0, limit);
if (urls.length === 0) {
  console.error('No sitemap URLs found.');
  process.exit(2);
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  reducedMotion: 'reduce',
});

const results = [];
let done = 0;

for (const absolute of urls) {
  const url = mapUrl(absolute);
  done += 1;
  const page = await context.newPage();
  const label = url.replace(`${ORIGIN}`, '') || '/';
  const row = { url: label, violations: [] };
  try {
    await page.goto(url, { timeout: NAV_TIMEOUT, waitUntil: 'load' });
    if (label.startsWith('/directory')) {
      await page.waitForSelector('.resource-item', { timeout: 10_000 });
    }
    if (label.startsWith('/wishlist')) {
      await page.waitForLoadState('networkidle').catch(() => {});
    }
    const results_ = await new AxeBuilder({ page })
      .withTags(TAGS)
      // The site's only iframe is a third-party YouTube embed in one blog post.
      // YouTube injects its own player chrome into the parent document (aria-level
      // on its title anchor, an aria-label on #movie_player, an icon-only channel
      // button) — markup we don't control and can't remediate. The embed itself
      // carries a proper title; keep iframes excluded from the sweep and re-check
      // if a first-party iframe is ever added.
      .exclude('iframe')
      .analyze();
    row.violations = results_.violations.map(summarize);
  } catch (error) {
    row.violations = [
      { id: 'sweep-error', impact: 'critical', help: String(error.message ?? error), nodes: [] },
    ];
  } finally {
    await page.close();
  }

  results.push(row);
  const bad = row.violations.length;
  process.stdout.write(
    `[${(String(done).padStart(2))}/${urls.length}] ${bad === 0 ? 'OK  ' : 'FAIL'} ${label}` +
      (bad ? ` (${bad} violation type(s))` : '') +
      '\n'
  );
}

await context.close();
await browser.close();

const failing = results.filter((r) => r.violations.length > 0);
fs.mkdirSync('test-results', { recursive: true });
fs.writeFileSync(RESULTS_FILE, JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2));

const summary = failing.reduce((acc, r) => {
  for (const v of r.violations) acc[v.id] = (acc[v.id] ?? 0) + 1;
  return acc;
}, {});

console.log(`\nSweep: ${results.length - failing.length}/${results.length} pages clean`);
if (Object.keys(summary).length > 0) {
  console.log('Violation types by page:');
  for (const [id, count] of Object.entries(summary).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${count} page(s) — ${id}`);
  }
}
console.log(`Detail: ${RESULTS_FILE}`);

if (failing.length > 0) {
  for (const r of failing) {
    console.log(`\n${r.url}`);
    for (const v of r.violations) {
      console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} node(s))`);
    }
  }
  process.exit(1);
}