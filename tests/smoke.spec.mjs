import { test, expect } from '@playwright/test';
import { formatUpdated } from '../src/lib/jobs/format-updated.js';

const PROD = /baseimpact\.org/.test(process.env.BASE_URL ?? '');

const ROUTES = [
  '/',
  '/directory',
  '/jobs-training',
  '/id-and-phone',
  '/privacy',
  '/terms',
  '/contact',
  '/get-help',
  '/donate',
  '/apply/',
  '/register/',
];

test.describe('production routes and metadata', () => {
  for (const route of ROUTES) {
    test(`${route} returns 200`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
    });
  }

  test('legal pages have unique titles and descriptions', async ({ page }) => {
    for (const [route, title] of [
      ['/privacy', 'Privacy Policy | Base Impact'],
      ['/terms', 'Terms of Use'],
      ['/contact', 'Contact Base Impact'],
    ]) {
      await page.goto(route);
      await expect(page).toHaveTitle(new RegExp(title));
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description, route).toBeTruthy();
      expect(description.length).toBeGreaterThan(40);
    }
  });

  test('navigation no longer links to retired /jobs or /lifeline routes', async ({ page }) => {
    await page.goto('/');
    const links = await page.$$eval('a[href]', (as) =>
      as.map((a) => a.getAttribute('href')).filter(Boolean)
    );
    expect(links).not.toContain('/jobs');
    expect(links).not.toContain('/lifeline');
    expect(links).toContain('/jobs-training');
    expect(links).toContain('/id-and-phone');
  });

  test('/search redirects to the directory with query params preserved', async ({ page }) => {
    const target = '/search?q=food&zip=32955&radius=10&category=work';
    const res = await page.request.get(target, { maxRedirects: 0 });
    // The edge may normalize the redirect status; 301 and 307 both work.
    expect([301, 307]).toContain(res.status());
    expect(res.headers().location).toContain('/directory?');
    expect(res.headers().location).toContain('q=food');
    expect(res.headers().location).toContain('zip=32955');

    await page.goto(target);
    expect(new URL(page.url()).pathname).toBe('/directory');
  });

  test('/api/stats reports the live database and matches /api/resources', async ({ request }) => {
    // The stats route falls back to the bundled snapshot when D1 is unavailable.
    // That fallback is intentional for no-D1 environments, but production must
    // not silently serve a stale snapshot; assert the source there and keep the
    // count consistent with the directory API in every environment.
    const statsRes = await request.get('/api/stats');
    expect(statsRes.ok(), '/api/stats should respond').toBeTruthy();
    const stats = await statsRes.json();
    expect(stats.helpAvailable).toBe('24/7');
    expect(stats.resources).toBeGreaterThanOrEqual(229);
    expect(stats.serviceTypes).toBeGreaterThan(0);

    if (!PROD) {
      // Local preview has no D1 binding and /api/resources can 500 there. The
      // production consistency/source checks below are the real guard.
      return;
    }

    const resourcesRes = await request.get('/api/resources?limit=1');
    expect(resourcesRes.ok(), '/api/resources should respond').toBeTruthy();
    const resources = await resourcesRes.json();
    expect(resources.total).toBe(stats.resources);
    expect(stats.source, 'production /api/stats should come from D1').toBe('database');
  });

  test('directory SSR total matches /api/stats (no stale snapshot)', async ({ request }) => {
    // The directory SSR-renders "Viewing 1–12 of N". A stale CDN/snapshot or a
    // mismatch between the directory query and the stats query would show a
    // wrong total to users; assert the two agree on every response.
    const stats = await (await request.get('/api/stats')).json();
    const html = await (await request.get('/directory/')).text();
    const match = html.match(/Viewing\s+1[–-]\d+ of\s+([\d,]+)/);
    expect(match, 'directory SSR should expose its viewed range').toBeTruthy();
    expect(Number(match[1].replace(/,/g, '')), 'directory SSR total should equal /api/stats').toBe(
      stats.resources
    );
  });

  test('security headers are present and the analytics origin is allowlisted', async ({ page }) => {
    // '/' is a prerendered page served from public/_headers; '/directory/' is
    // SSR and gets its CSP from src/middleware.ts. Both must carry the fix.
    for (const route of ['/', '/directory/']) {
      const res = await page.goto(route);
      expect(res?.status(), route).toBe(200);
      const headers = res.headers();

      expect(headers['strict-transport-security'], route).toContain('max-age=31536000');
      expect(headers['x-frame-options'], route).toBe('DENY');
      expect(headers['x-content-type-options'], route).toBe('nosniff');
      expect(headers['referrer-policy'], route).toBe('strict-origin-when-cross-origin');

      const csp = headers['content-security-policy-report-only'] ?? '';
      expect(csp, route).toContain("frame-ancestors 'none'");
      expect(csp, route).toContain("object-src 'none'");
      // The Cloudflare Web Analytics beacon talks to cloudflareinsights.com/cdn-cgi/rum.
      // If this origin is missing, the console logs a CORS error and page views drop.
      expect(csp, route).toContain('https://cloudflareinsights.com');
      expect(csp, route).toContain('https://static.cloudflareinsights.com');
    }
  });

  test('directory shell is served from the Worker cache after the first render', async ({
    page,
  }) => {
    test.skip(!PROD, 'Worker cache headers are only present on the deployed Worker');
    // The directory SSR renders every card and can exceed the Worker CPU limit.
    // The middleware caches the HTML for 60s; a warm request must be a HIT and
    // a cold request must still render rather than 503.
    let sawSuccess = false;
    let sawHit = false;
    for (let i = 0; i < 8; i++) {
      const res = await page.goto('/directory/');
      const cache = res?.headers()['x-directory-cache'];
      if (res?.status() === 200) {
        sawSuccess = true;
        if (cache === 'HIT') sawHit = true;
      }
      if (sawHit) break;
    }
    expect(sawSuccess, 'directory should render or serve a cached shell').toBe(true);
    expect(sawHit, 'directory shell should be cached after the first render').toBe(true);
  });

  test('directory filters against live data', async ({ page }) => {
    await page.goto('/directory');
    await page.locator('#search-input').fill('food');
    await expect
      .poll(async () => page.locator('.resource-item:visible').count())
      .toBeGreaterThan(0);
    await expect(page.locator('#empty-state')).toBeHidden();
  });

  test('job pages do not present Lifeline as job help', async ({ page }) => {
    for (const route of ['/jobs', '/jobs/resources']) {
      await page.goto(route);
      const body = await page.locator('body').innerText();
      expect(body.toLowerCase(), route).not.toContain('lifeline');
    }
  });

  test('jobs page renders live Workforce Hub roles with apply destinations', async ({ page }) => {
    // The page SSR-fetches the Workforce Hub; if the feed is down it must show an
    // honest "warming up" fallback, not invented listings. Retry a couple of loads
    // to ride out a transient upstream blip, but fail if the live feed stays down.
    const header = page.getByText(/open roles from partner and employer boards/);
    let reported = 0;
    for (let attempt = 0; attempt < 3 && !reported; attempt += 1) {
      await page.goto('/jobs-training');
      const text = await header
        .first()
        .innerText()
        .catch(() => '');
      const match = text.match(/(\d+)\s*open roles/);
      if (match) reported = Number(match[1]);
      if (!reported) await page.waitForTimeout(1500);
    }
    expect(reported, 'jobs page should report a positive live-role count').toBeGreaterThan(0);

    // Scope to the live-jobs section: .lp-card is also used by other sections.
    const cards = page
      .locator('section')
      .filter({ has: page.locator('#live-jobs-heading') })
      .locator('.lp-card');
    await expect(cards).toHaveCount(Math.min(18, reported));
    if (reported > 18) {
      await expect(page.getByText(/See all live jobs/)).toBeVisible();
    }
    for (let i = 0; i < Math.min(18, reported); i += 1) {
      const card = cards.nth(i);
      const hasLink = (await card.locator('a[href]').count()) > 0;
      const hasFallback = (await card.getByText(/Apply through the network/).count()) > 0;
      expect(hasLink || hasFallback, `job card ${i} should offer an apply action`).toBeTruthy();
    }

    // The page SSR-fetches the same hub feed. Guard against a stale page whose
    // count has drifted; the hub is itself cached ~5 min, so allow for jobs
    // being added/removed between the page render and this fetch.
    const hubRes = await fetch('https://baseimpact.ai.studio/api/live-jobs');
    expect(hubRes.ok, 'Workforce Hub live-jobs feed should respond').toBe(true);
    const hub = await hubRes.json();
    const hubCount = Array.isArray(hub.jobs) ? hub.jobs.length : 0;
    expect(hubCount, 'hub should return jobs').toBeGreaterThan(0);
    expect(
      Math.abs(reported - hubCount),
      `page reports ${reported} roles but the hub has ${hubCount}`
    ).toBeLessThanOrEqual(10);

    // The live feed carries transit and SNAP flags; verify the page surfaces them
    // rather than dropping the data. (The feed is live, so this also guards the
    // render path against silently ignoring new job fields.)
    const liveSection = page.locator('section').filter({ has: page.locator('#live-jobs-heading') });
    await expect(liveSection.getByText(/Transit:/).first()).toBeVisible();
    await expect(liveSection.getByText(/SNAP-eligible/).first()).toBeVisible();
  });

  test('find-work gig board renders live rows, clearly-labelled samples, or an explicit empty state', async ({
    page,
  }) => {
    // The gig board reads D1 and falls back to bundled examples only when the
    // table is missing/unreachable. An open-but-empty table must show an explicit
    // empty state, not samples.
    await page.goto('/find-work/');
    const board = page.locator('section').filter({ has: page.locator('#wb-heading') });
    await expect(board.getByRole('heading', { name: 'Job gig board' })).toBeVisible();

    const liveCount = board.getByText(/\d+ open gigs?$/);
    const hasLive = (await liveCount.count()) > 0;
    const hasSampleLabel = await board
      .getByText(/Showing sample listings until live postings are loaded\./)
      .isVisible()
      .catch(() => false);
    const hasEmptyState = (await board.getByText(/No open listings yet/).count()) > 0;

    expect(
      hasLive || hasSampleLabel || hasEmptyState,
      'board must be labelled live, as samples, or explicitly empty'
    ).toBe(true);

    if (hasLive) {
      expect(hasSampleLabel, 'live rows must not be presented as samples').toBe(false);
      expect(
        await board.locator('article').count(),
        'live board should not be blank'
      ).toBeGreaterThan(0);
    } else if (hasSampleLabel) {
      // Samples are placeholders: they must not carry stale "Posted" dates that
      // look like real listings, and each card must be marked Sample.
      expect(
        await board.getByText(/Posted \d{4}-\d{2}-\d{2}/).count(),
        'sample listings must not show posted dates'
      ).toBe(0);
      await expect(
        board.getByText('Sample', { exact: true }).first(),
        'sample listings must be marked Sample'
      ).toBeVisible();
    } else {
      expect(await board.locator('article').count(), 'empty board should show no cards').toBe(0);
    }
  });

  test('lifeline page is a phone-program page, not a job page', async ({ page }) => {
    await page.goto('/lifeline');
    const body = (await page.locator('body').innerText()).toLowerCase();
    expect(body).toContain('lifeline');
    expect(body).toContain('phone');
    expect(body).not.toContain('job search');
  });

  test('apply and register pages expose the help and review paths', async ({ page }) => {
    await page.goto('/apply');
    await expect(page.getByRole('button', { name: /send request/i })).toBeVisible();
    await expect(page.locator('form[action="/api/help-request"]')).toBeVisible();

    await page.goto('/register');
    await expect(page.getByRole('button', { name: /submit for review/i })).toBeVisible();
    await expect(page.locator('form[action="/api/resource-registration"]')).toBeVisible();
    await expect(page.getByText(/reviews every/i).first()).toBeVisible();
  });

  test('directory uses a valid landing region for its pagination', async ({ page }) => {
    await page.goto('/directory');
    await expect(page.locator('[role="region"][aria-label="Resources"]').first()).toBeVisible();
    await expect(page.locator('[role="feed"]')).toHaveCount(0);
  });

  test('get-help emergency label meets contrast', async ({ page }) => {
    await page.goto('/get-help');
    const label = page.locator('span', { hasText: 'Immediate danger' }).first();
    await expect(label).toBeVisible();
    const color = await label.evaluate((el) => getComputedStyle(el).color);
    expect(color).not.toBe('rgb(220, 53, 69)');
  });

  test('donate email link is underlined', async ({ page }) => {
    await page.goto('/donate');
    const link = page.locator('a[href="mailto:donations@baseimpact.org"]');
    await expect(link).toBeVisible();
    const textDecoration = await link.evaluate((el) => getComputedStyle(el).textDecorationLine);
    expect(textDecoration).toContain('underline');
  });
});

test('every internal link on the homepage resolves', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('a[href]', (as) =>
    as
      .map((a) => a.getAttribute('href'))
      .filter((h) => Boolean(h) && h.startsWith('/') && !h.startsWith('//'))
  );
  const paths = [...new Set(hrefs.map((h) => h.split('#')[0].split('?')[0]))];
  expect(paths.length).toBeGreaterThan(10);

  for (const path of paths) {
    const res = await page.request.get(path, { maxRedirects: 0 });
    expect(res.status() < 400, `${path} returned ${res.status()}`).toBe(true);
  }
});

test('sitemap URLs all resolve', async ({ request }) => {
  test.skip(!PROD, 'Sitemap is generated in the build artifact, not the dev server');
  test.setTimeout(60_000);
  const res = await request.get('/sitemap-0.xml');
  expect(res.status()).toBe(200);
  const urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.length).toBeGreaterThan(50);

  const statuses = new Array(urls.length);
  let next = 0;
  const workers = Array.from({ length: 8 }, async () => {
    while (next < urls.length) {
      const i = next++;
      // No redirects: a sitemap should list canonical URLs only. A 3xx here
      // means a retired/duplicate post is still published.
      statuses[i] = (await request.get(urls[i], { maxRedirects: 0 })).status();
    }
  });
  await Promise.all(workers);

  const bad = urls.filter((_, i) => statuses[i] !== 200);
  expect(bad, `non-200 or redirecting sitemap URLs: ${bad.join(', ')}`).toEqual([]);
});

test('/jobs and /lifeline redirect to their current pages', async ({ request }) => {
  // The recurring production check covers these retired roots; the links suite
  // only walks the sitemap, which intentionally excludes them. Cover both the
  // slash and no-slash forms so a missing _redirects entry fails the build's
  // smoke run instead of shipping a 404.
  test.skip(!PROD, 'Retired-root redirects are edge/_redirects behavior on the deployed site');
  for (const [from, to] of [
    ['/jobs', '/jobs-training/'],
    ['/jobs/', '/jobs-training/'],
    ['/lifeline', '/id-and-phone/'],
    ['/lifeline/', '/id-and-phone/'],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect([301, 308], `${from} should permanently redirect`).toContain(res.status());
    expect(res.headers().location, `${from} target`).toContain(to);
  }
});

test('/sitemap.xml redirects to the sitemap index', async ({ request }) => {
  const res = await request.get('/sitemap.xml', { maxRedirects: 0 });
  expect(res.status(), '/sitemap.xml should 301 to the index').toBe(301);
  const headers = res.headers();
  expect(headers.location, 'redirect location').toContain('/sitemap-index.xml');
  expect(headers['strict-transport-security'], 'HSTS on redirect').toContain('max-age=');
  // The sitemap files are build artifacts, so the target only exists when
  // serving a build (production or `npm run test:links`).
  if (!PROD) return;
  const idx = await request.get('/sitemap-index.xml');
  expect(idx.status(), 'sitemap index should return 200').toBe(200);
});

test('workforce hub is linked with its canonical trailing slash', async ({ page, request }) => {
  const res = await page.goto('/jobs-training/');
  expect(res?.status()).toBe(200);
  const hrefs = await page
    .locator('a[href]')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs, 'nav Workforce Hub link').toContain('/workforce/');
  expect(
    hrefs.filter((h) => h === '/workforce'),
    'non-canonical workforce link'
  ).toEqual([]);

  const canonical = await request.get('/workforce/');
  expect(canonical.status(), '/workforce/ should return 200').toBe(200);
});

test('jobs page renders the Workforce Hub feed with real cards or an honest fallback', async ({
  page,
}) => {
  // Regression guard for the CRM/hub wiring: /jobs-training/ must show the
  // Workforce Hub's live roles (title + Apply action) or, if both sources are
  // unavailable, the explicit "Live feed warming up" fallback. It must never
  // render an empty grid or an unfilled value.
  const res = await page.goto('/jobs-training/');
  expect(res?.status()).toBe(200);

  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/\bundefined\b|\bNaN\b/);

  const liveSection = page.locator('section').filter({
    has: page.getByRole('heading', { name: 'Live jobs from the Workforce Hub' }),
  });

  if ((await liveSection.count()) === 0) {
    expect(text).toContain('Live feed warming up');
    return;
  }

  const intro = await liveSection.locator('p').first().innerText();
  const match = intro.match(/(\d+)\s+open roles/);
  expect(match, 'live intro should state the role count').not.toBeNull();

  const total = Number(match[1]);
  const cards = liveSection.locator('.lp-card');
  expect(await cards.count()).toBe(Math.min(total, 18));

  for (const i of [0, (await cards.count()) - 1]) {
    const card = cards.nth(i);
    await expect(card.getByRole('heading', { level: 3 })).not.toHaveText('');
    await expect(card.getByRole('link', { name: 'Apply' })).toBeVisible();
  }
});

test('jobs feed formatter converts Hub UTC timestamps to Eastern Time', () => {
  // The Worker SSRs in UTC. Without a pinned zone the Hub's 14:05Z fetch time
  // would render as 2:05 PM instead of 9:05 AM EST; summer must be EDT.
  expect(formatUpdated('2026-12-26T14:05:48.642Z')).toBe('12/26/2026, 9:05:48 AM EST');
  expect(formatUpdated('2026-07-26T14:05:48.642Z')).toBe('07/26/2026, 10:05:48 AM EDT');
  expect(formatUpdated('')).toBe('');
  expect(formatUpdated('not-a-date')).toBe('');
});

test('jobs page timestamps the Hub update in Eastern Time, not UTC', async ({ page }) => {
  // Regression guard for the UTC-by-default Worker timezone: visitors in
  // Brevard County must see the update time with an EST/EDT label.
  const res = await page.goto('/jobs-training/');
  expect(res?.status()).toBe(200);

  const text = await page.locator('body').innerText();
  if (text.includes('Live feed warming up')) test.skip();

  const match = text.match(/updated\s+(.+?)\.\s+Applying goes/);
  expect(match, 'live intro should include an update time').not.toBeNull();
  expect(match[1]).toMatch(/\b(EST|EDT)$/);
  expect(match[1]).not.toMatch(/\b(UTC|GMT)\b/);
});

test('wishlist reports stock as not reported when counts are unavailable', async ({ page }) => {
  // Wishlist inventory is staff-entered. When no count exists the page must
  // say "Not reported"/"Staff update pending" rather than implying the item
  // is in stock. Force the API to an empty inventory so the assertion does
  // not depend on whatever staff have entered today.
  await page.route('**/api/wishlist-status', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ inventory: [], giveaways: [] }),
    })
  );

  await page.goto('/wishlist/');
  const statusBody = page.locator('[data-wishlist-status-body]');
  await expect(statusBody).toContainText('Not reported');
  await expect(statusBody).toContainText('Staff update pending');
  await expect(page.locator('body')).not.toContainText('In stock');
  await expect(page.locator('body')).not.toContainText('Out of stock');
});

test('wishlist shows Not reported when inventory rows exist but counts are NULL', async ({
  page,
}) => {
  // This is the production shape: 19 inventory rows, every available count
  // NULL because staff have not entered stock yet. The empty-inventory test
  // above does not cover it — a null in a real row must still say
  // "Not reported"/"Staff update pending", never "0" or a stock claim.
  const inventory = Array.from({ length: 19 }, (_, i) => ({
    item_id: i + 1,
    needed: 1,
    available: null,
    reserved: 0,
    given_out: 0,
    updated_at: '2026-12-21 15:26:48',
    note: null,
  }));
  await page.route('**/api/wishlist-status', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ inventory, giveaways: [] }),
    })
  );

  await page.goto('/wishlist/');
  const body = page.locator('body');
  await expect(body).toContainText('Not reported');
  await expect(body).toContainText('Staff update pending');
  await expect(body).not.toContainText('In stock');
  await expect(body).not.toContainText('Out of stock');
});

test('wishlist shows In stock when a count is present', async ({ page }) => {
  // Companion to the NULL test: the positive path must render the real count
  // and the stock label so the page does not flatten everything to
  // "Not reported" once counts start arriving.
  const inventory = [
    {
      item_id: 1,
      needed: 1,
      available: 5,
      reserved: 0,
      given_out: 0,
      updated_at: null,
      note: null,
    },
    {
      item_id: 2,
      needed: 1,
      available: 0,
      reserved: 0,
      given_out: 0,
      updated_at: null,
      note: null,
    },
  ];
  await page.route('**/api/wishlist-status', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ inventory, giveaways: [] }),
    })
  );

  await page.goto('/wishlist/');
  const body = page.locator('body');
  await expect(body).toContainText('In stock');
  await expect(body).toContainText('Out of stock');
});

test('public report API never exposes reporter contact details', async ({ request }) => {
  // Reporter emails are personal data held for the review team. The public
  // /api/report GET must not return the email column and must redact any
  // address inside free-text details. Local dev has no D1 binding, so a 500
  // means "not applicable" rather than a regression.
  const res = await request.get('/api/report');
  if (res.status() === 500) test.skip(true, 'local dev has no D1 binding');

  expect(res.status(), '/api/report should return 200').toBe(200);
  const body = await res.json();
  const reports = body.reports ?? [];
  expect(Array.isArray(reports)).toBe(true);

  for (const r of reports) {
    expect('email' in r, `report ${r.id} exposes the email column`).toBe(false);
    expect(JSON.stringify(r), `report ${r.id} exposes an email address`).not.toMatch(
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
    );
  }
});

test('/reports page never renders a raw reporter contact', async ({ page }) => {
  const res = await page.goto('/reports/');
  expect(res?.status()).toBe(200);
  const body = await page.locator('body').innerText();
  expect(body).not.toMatch(/Contact:\s*\S+@\S+/);
  expect(body).toContain('stay with the review team');
});

test('/reports page lists exactly what the API returns', async ({ page, request }) => {
  // The report list is client-rendered, so a failed API call would leave the
  // page showing "No reports found" while rows exist. Compare the rendered
  // cards/counter with the API response instead of hard-coding a count. The
  // API is read-only here and nothing writes reports during the run, so the
  // two reads see the same set.
  const api = await request.get('/api/report?status=all');
  if (api.status() === 500) test.skip(true, 'local dev has no D1 binding');
  expect(api.status(), '/api/report should return 200').toBe(200);
  const { reports } = await api.json();
  expect(Array.isArray(reports)).toBe(true);

  await page.goto('/reports/');
  const count = ((await page.locator('#reports-count').textContent()) ?? '').trim();
  const cards = await page.locator('#reports-list article').count();
  const emptyHidden = await page
    .locator('#reports-empty')
    .evaluate((el) => el.classList.contains('hidden'));

  if (reports.length === 0) {
    expect(cards).toBe(0);
    expect(emptyHidden).toBe(false);
    expect(count).toBe('0 reports');
  } else {
    expect(cards, 'every report from the API should render as a card').toBe(reports.length);
    expect(emptyHidden, 'the empty state should be hidden when reports exist').toBe(true);
    expect(count).toContain(String(reports.length));
  }
});

test('sitemap excludes retired roots', async ({ request }) => {
  test.skip(!PROD, 'Sitemap is generated in the build artifact, not the dev server');
  test.setTimeout(30_000);

  const indexRes = await request.get('/sitemap-index.xml');
  expect(indexRes.status(), '/sitemap-index.xml should return 200').toBe(200);
  const children = [...(await indexRes.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(children.length).toBeGreaterThan(0);

  const paths = new Set();
  for (const child of children) {
    const res = await request.get(child);
    expect(res.status(), `${child} should return 200`).toBe(200);
    const xml = await res.text();
    if (xml.includes('<sitemapindex')) continue;
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) paths.add(new URL(m[1]).pathname);
  }

  // Legacy job/lifeline/search roots redirect; their sub-pages stay public.
  // Assert the retired roots themselves are absent, so a future 200 at /jobs/
  // cannot sneak back into the sitemap.
  const retired = new Set(['/jobs/', '/jobs', '/lifeline/', '/lifeline', '/search/', '/search']);
  const leaked = [...paths].filter((p) => retired.has(p));
  expect(leaked, `retired roots still in sitemap: ${leaked.join(', ')}`).toEqual([]);
});

test('legacy job pages render, load their stylesheet, and have no broken links', async ({
  page,
  request,
}) => {
  // These pre-migration pages are standalone HTML referencing a shared stylesheet.
  // The stylesheet used to 404 (unstyled pages); it now lives at
  // public/assets/css/style.css. Regression: /jobs/matches/ also pointed its
  // "Resources" nav at the dead /resources path (404) instead of /directory/.
  const pages = ['/jobs/matches/', '/jobs/resources/', '/jobs/signup/'];

  for (const path of pages) {
    const res = await page.goto(path);
    expect(res?.status(), `${path} should return 200`).toBe(200);
  }

  const css = await request.get('/assets/css/style.css');
  expect(css.status(), '/assets/css/style.css should return 200').toBe(200);

  for (const path of pages) {
    const html = await (await request.get(path)).text();
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g), ...html.matchAll(/src="(\/[^"#?]*)"/g)]
      .map((m) => m[1])
      .filter((h) => !h.startsWith('//'));
    const paths = [...new Set(hrefs.map((h) => h.split('#')[0].split('?')[0]))];
    expect(paths.length, `${path} should contain internal links`).toBeGreaterThan(3);

    for (const link of paths) {
      const res = await request.get(link); // follows redirects
      expect(res.status() < 400, `${path} link ${link} returned ${res.status()}`).toBe(true);
    }
  }
});
test('jobs page does not double-encode ampersands (Astro escapes expressions)', async ({
  request,
}) => {
  // Regression: an HTML-escape helper was applied on top of Astro's own
  // interpolation escaping, producing `&amp;amp;` in skill tags and, worse,
  // `&amp;amp;company=...` inside apply URLs (which break the query string).
  // Astro already escapes expressions, so `esc` must stay a pass-through.
  const html = await (await request.get('/jobs-training/')).text();

  expect(html, 'no double-encoded ampersands').not.toContain('&amp;amp;');
  expect(html, 'no double-encoded angle brackets').not.toContain('&amp;lt;');
  expect(html, 'no double-encoded quotes').not.toContain('&quot;amp;');

  const urls = [...html.matchAll(/href="(https?:\/[^"]*)"/g)].map((m) => m[1]);
  const withAmp = urls.filter((u) => u.includes('&amp;'));
  expect(withAmp.length, 'expected at least one apply URL with query params').toBeGreaterThan(0);
  for (const url of withAmp) expect(url, `double-encoded URL: ${url}`).not.toContain('&amp;amp;');
});

test('picture band keeps its reserved height while the image loads', async ({ page }) => {
  // Regression: the band used to size itself from the lazy image, so the page
  // jumped up ~20-80px when the photo decoded (/wishlist/ measured CLS 0.056).
  // The band now reserves a 3:2 box (capped at 40vh) with the image absolutely
  // positioned inside it, so the height must not change when the photo loads.
  for (const path of ['/wishlist/', '/technology-access/']) {
    // Mobile viewport: the shift was ~77px of a ~844px viewport there.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/assets/*.webp', (route) => route.abort());
    const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(res?.status(), `${path} should return 200`).toBe(200);

    const readBand = () =>
      page.locator('.picture-band').evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { width: r.width, height: r.height };
      });
    // The band reserves a 3:2 box capped at 40vh, independent of the photo.
    const before = await readBand();
    const expected = Math.min(before.width / 1.5, 0.4 * 844);
    expect(
      Math.abs(before.height - expected),
      `${path} band should reserve 3:2 (${expected}px) before the image loads, got ${before.height}px at ${before.width}px wide`
    ).toBeLessThanOrEqual(1);

    await page.unroute('**/assets/*.webp');
    await page.waitForTimeout(2500);
    const after = await readBand();
    expect(
      Math.abs(after.height - before.height),
      `${path} band height changed ${before.height} -> ${after.height}`
    ).toBeLessThanOrEqual(1);
    expect(
      Math.abs(after.height - expected),
      `${path} band height changed after load (${after.height} != ${expected})`
    ).toBeLessThanOrEqual(1);
  }
});

test('grants, guide, and impact use the band-optimized Dorothy Day image', async ({ page }) => {
  // The three pages share a 1920x1200 (358KB) photo in a 3:2 band. The
  // band-optimized 1600x1067 center-cropped WebP (177KB) replaces it for the
  // band; the original remains for the two story-post thumbnails.
  for (const path of ['/grants/', '/guide/', '/impact/']) {
    const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(res?.status(), `${path} should return 200`).toBe(200);
    const html = await page.content();
    expect(html, `${path} band image`).toContain('/assets/dorothy-day-band.webp');
    expect(html, `${path} should not use the unoptimized band image`).not.toContain(
      'dorothy-day-shelter-homeless-shelter-campus-st.webp'
    );
  }
  const asset = await page.request.get('/assets/dorothy-day-band.webp');
  expect(asset.status()).toBe(200);
  expect(asset.headers()['content-type']).toContain('image/webp');
});

test('talent signup submits a profile summary to /api/contact and confirms inline', async ({
  page,
}) => {
  // Regression: the form called an undefined handleSubmit, so clicking
  // Register threw and discarded the profile. Intercept the endpoint so this
  // test never writes to production; it verifies the client contract.
  const posts = [];
  await page.route('**/api/contact', async (route) => {
    posts.push(route.request().postData() ?? '');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await page.goto('/jobs/signup/');
  await page.fill('#fullName', 'Ada Test');
  await page.fill('#email', 'ada@example.com');
  await page.fill('#location', 'Titusville, FL');
  await page.fill('#talents', 'tutoring, cooking');
  await page.fill('#skills', 'reading, ESL');
  await page.check('#consentPublic');
  await page.getByRole('button', { name: 'Register Talent Profile' }).click();

  const status = page.locator('#form-status');
  await expect(status).toHaveText(/talent profile was received/i, { timeout: 5000 });
  expect(posts, 'exactly one /api/contact request').toHaveLength(1);

  const body = posts[0];
  expect(body, 'profile summary marker').toContain('Talent profile registration');
  expect(body, 'talents included').toContain('tutoring, cooking');
  expect(body, 'email included').toContain('ada@example.com');
  expect(new URL(page.url()).pathname, 'no full-page navigation').toBe('/jobs/signup/');
});

test('legacy job pages expose canonical and Open Graph metadata', async ({ page }) => {
  for (const [path, title] of [
    ['/jobs/matches/', 'Job Matches — Base Impact'],
    ['/jobs/resources/', 'Job Resources — Base Impact'],
    ['/jobs/signup/', 'Talent Registry — Help Neighbors Find Work'],
  ]) {
    const res = await page.goto(path);
    expect(res?.status(), `${path} should return 200`).toBe(200);
    await expect(page).toHaveTitle(new RegExp(title.replace(/[—–]/g, '[—–]')));
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical, `${path} canonical`).toContain(path);
    expect(await page.locator('meta[property="og:title"]').getAttribute('content')).toBe(title);
  }
});

test('matches page does not invent matches and points to live jobs', async ({ request }) => {
  // Regression: /jobs/matches/ promised matches built from a profile but then
  // ran a simulated 1s delay and showed "No matches yet". Automated matching is
  // not switched on, so the page must be honest and point at real listings.
  const html = await (await request.get('/jobs/matches/')).text();

  expect(html, 'no stale "No matches yet" placeholder').not.toContain('No matches yet');
  expect(html, 'no simulated API delay').not.toContain('Simulate API fetch');
  expect(html, 'no claim that matches are already shown').not.toContain(
    'here are job opportunities that match your profile'
  );
  expect(html, 'links to live jobs').toContain('href="/jobs-training/"');
  expect(html, 'links to the signup flow').toContain('href="/jobs/signup/"');
  expect(html, 'links to the Workforce Hub').toContain('baseimpact.ai.studio');
  expect(html, 'has canonical').toContain('https://baseimpact.org/jobs/matches/');
});
