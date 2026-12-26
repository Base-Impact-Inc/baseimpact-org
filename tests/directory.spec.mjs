import { test, expect } from '@playwright/test';

const ORIGIN = { lat: 28.0836, lng: -80.6081, label: 'Test Origin' };

async function cardStats(page) {
  return page.evaluate(() => {
    const cards = [...document.querySelectorAll('.resource-item')];
    const visible = cards.filter((el) => !el.classList.contains('hidden'));
    return {
      total: cards.length,
      visible: visible.length,
      hidden: cards.length - visible.length,
      groups: [...new Set(visible.map((el) => el.dataset.group))],
      names: visible.map((el) => el.dataset.name),
    };
  });
}

const crisisChip = (page) =>
  page.locator('button[data-group="crisis"]:not(.chip-group-title)').first();

test.describe('directory filtering', () => {
  // The site service worker answers /api/geocode from the network itself, which
  // bypasses Playwright route mocks. Block it so the mocked origin below is
  // actually used, and use a zip matching that origin (Melbourne) rather than
  // 32960 (Vero Beach, outside the dense coverage area).
  test.use({ serviceWorkers: 'block' });

  test('category filter hides non-matching cards', async ({ page }) => {
    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();

    const before = await cardStats(page);
    expect(before.total).toBeGreaterThan(20);

    await crisisChip(page).click();

    await expect.poll(async () => (await cardStats(page)).visible).toBeLessThan(before.total);
    const after = await cardStats(page);
    expect(after.visible).toBeGreaterThan(0);
    expect(after.groups).toEqual(['crisis']);
  });

  test('search is case-insensitive and trims whitespace', async ({ page }) => {
    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();

    const firstName = await page.locator('.resource-item').first().getAttribute('data-name');
    await page.locator('#search-input').fill(`${firstName.toUpperCase()}   `);

    await expect
      .poll(async () => {
        const stats = await cardStats(page);
        return (
          stats.visible > 0 && stats.names.every((name) => name.includes(firstName.toLowerCase()))
        );
      })
      .toBe(true);
  });

  test('radius excludes resources beyond the selected distance', async ({ page }) => {
    await page.route('**/api/geocode**', (route) => route.fulfill({ json: ORIGIN }));
    // Keep the assertion on straight-line distance; don't let road routing
    // replace the numbers the filter is testing.
    await page.route('**/table/v1/**', (route) => route.abort());

    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();

    await page.locator('#zip-input').fill('32940');
    await page.locator('#zip-input').press('Enter');
    await page.waitForFunction(() => {
      try {
        const loc = JSON.parse(sessionStorage.getItem('baseimpact-location') || 'null');
        return loc && Number.isFinite(loc.lat) && Number.isFinite(loc.lng);
      } catch {
        return false;
      }
    });
    const location = await page.evaluate(() =>
      JSON.parse(sessionStorage.getItem('baseimpact-location'))
    );
    expect(location.lat, 'mocked geocode latitude').toBeCloseTo(ORIGIN.lat, 2);
    expect(location.lng, 'mocked geocode longitude').toBeCloseTo(ORIGIN.lng, 2);
    await expect(page.locator('#location-status')).toContainText('Showing results near');
    await expect.poll(async () => (await cardStats(page)).total).toBeGreaterThan(0);

    await page.locator('#radius-select').selectOption('5');
    await expect
      .poll(async () => (await cardStats(page)).visible)
      .toBeLessThan((await cardStats(page)).total);

    const stats = await cardStats(page);
    expect(stats.visible).toBeGreaterThan(0);

    const farVisible = await page.evaluate((origin) => {
      const R = 3958.8;
      const distance = (lat1, lon1, lat2, lon2) => {
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) ** 2 +
          Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      };
      return [...document.querySelectorAll('.resource-item')]
        .filter((el) => !el.classList.contains('hidden'))
        .map((el) =>
          distance(origin.lat, origin.lng, Number(el.dataset.lat), Number(el.dataset.lng))
        )
        .filter((miles) => miles > 5.05);
    }, location);

    expect(farVisible).toEqual([]);
  });

  test('results count updates after filtering', async ({ page }) => {
    await page.goto('/directory');
    const before = (await page.locator('#results-count').textContent())?.trim() ?? '';

    await crisisChip(page).click();

    await expect
      .poll(async () => (await page.locator('#results-count').textContent())?.trim())
      .not.toBe(before);
    expect(await page.locator('#results-count').textContent()).toMatch(/\d/);
  });
});

test.describe('full directory', () => {
  test('full directory exposes map, saved, pagination, and geolocation controls', async ({
    page,
  }) => {
    await page.goto('/directory');
    await expect(page.locator('#resource-grid .resource-item').first()).toBeVisible();
    await expect(page.locator('#map-container')).toBeAttached();
    await expect(page.locator('#save-all-btn')).toBeAttached();
    await expect(page.locator('#load-more')).toBeAttached();
    await expect(page.locator('#use-location-btn')).toBeAttached();
  });

  test('directory filters by county and exposes full details', async ({ page }) => {
    await page.goto('/directory');
    const first = page.locator('.resource-item').first();
    await first.locator('[data-full-details] summary').click();
    await expect(first.locator('[data-full-details]')).toBeVisible();
    await expect(first.locator('.resource-card-details')).toContainText('Service type');
    await expect(first.locator('.resource-card-details')).toContainText('211 category');

    await page.selectOption('#county-filter', 'Brevard');
    const visible = page.locator('.resource-item:not(.hidden)');
    await expect(visible.first()).toBeVisible();
    const counties = await visible.evaluateAll((items) =>
      items.map((item) => item.getAttribute('data-county'))
    );
    expect(new Set(counties)).toEqual(new Set(['Brevard']));
  });

  test('family and mental groups are filterable', async ({ page }) => {
    await page.goto('/directory');
    await page.getByRole('button', { name: 'Family & Children', exact: true }).click();
    await expect(page.locator('.resource-item:not(.hidden)').first()).toBeVisible();

    await page.getByRole('button', { name: 'All', exact: true }).first().click();
    await page.getByRole('button', { name: 'Mental Health', exact: true }).click();
    await expect(page.locator('.resource-item:not(.hidden)').first()).toBeVisible();
  });

  test('third-party categories and service types follow the review group', async ({ page }) => {
    await page.goto('/directory');
    await page.locator('#search-input').fill('Support Network and Veteran Advocates');
    const card = page
      .locator('.resource-item')
      .filter({ hasText: 'Support Network and Veteran Advocates' })
      .first();
    await expect(card).toBeVisible();
    await card.locator('[data-full-details] summary').click();
    await expect(card.locator('.resource-card-details')).toContainText('Veterans Services');
    await expect(card.locator('.resource-card-details')).toContainText('Veteran benefits');
  });
});

test.describe('render performance', () => {
  test('initial render does not re-append existing cards', async ({ page }) => {
    await page.addInitScript(() => {
      window.__gridAppends = 0;
      const original = Element.prototype.appendChild;
      Element.prototype.appendChild = function (node) {
        if (this.id === 'resource-grid') window.__gridAppends += 1;
        return original.call(this, node);
      };
    });

    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();
    // Give any deferred init/render a chance to run before counting.
    await page.waitForTimeout(750);

    const appends = await page.evaluate(() => window.__gridAppends);
    // The server renders cards in resource order; a fresh unfiltered load
    // must not move all ~229 nodes just to "re-sort" them.
    expect(appends).toBe(0);
  });
});

test.describe('report dialog', () => {
  test('keeps the resource id and renders the Turnstile widget', async ({ page }) => {
    await page.goto('/directory');
    const card = page.locator('.resource-item').first();
    const resourceId = await card.getAttribute('data-resource-id');

    await card.locator('button.report-issue-btn').click();

    const dialog = page.locator('#report-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveJSProperty('open', true);
    await expect(page.locator('#report-resource-id')).toHaveValue(resourceId);
    await expect(page.locator('#report-resource-name')).not.toBeEmpty();
    await expect(page.locator('.cf-turnstile')).toHaveCount(1);
  });
});

test.describe('stories', () => {
  test('surfaces projects and fundraising CTAs', async ({ page }) => {
    await page.goto('/stories');
    await expect(page.locator('h1')).toContainText('Stories, projects');
    await expect(page.getByRole('link', { name: /Support the work/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Grant & funding/ })).toBeVisible();
    await expect(page.locator('body')).toContainText('What we are building');
  });
});

test.describe('data-derived stats', () => {
  test('impact and grants use the same snapshot counts', async ({ page }) => {
    await page.goto('/impact');
    await expect(page.locator('body')).toContainText('229+');
    await expect(page.locator('body')).not.toContainText('Counties covered');
    await expect(page.locator('body')).not.toContainText('Brevard, Orange, Seminole, Volusia');

    await page.goto('/grants');
    await expect(page.locator('body')).toContainText('229+');
    await expect(page.locator('body')).not.toContainText('Counties with resource data');
  });
});

test.describe('no-JS', () => {
  test('homepage stats show final values without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');

    const values = await page.locator('.stat-big .count-up').allTextContents();
    expect(values.map((value) => value.trim())).toEqual(['229+', '14', '24/7']);

    await context.close();
  });
});

test.describe('map library loading', () => {
  test.use({ serviceWorkers: 'block' });

  test('loads Leaflet only when the map view is opened', async ({ page }) => {
    // Count the library itself (CSS/JS), not the cacheable marker icons:
    // icon images are requested by the map too, and re-fetching them on a
    // second open would look like a library re-download without being one.
    const leafletLibrary = [];
    page.on('request', (req) => {
      if (req.url().includes('unpkg.com/leaflet') && /leaflet\.(css|js)$/.test(req.url())) {
        leafletLibrary.push(req.url());
      }
    });

    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();
    // The deferred directory script has finished its initial work by now.
    await page.waitForTimeout(1500);
    expect(leafletLibrary).toEqual([]);

    await page.locator('#view-map').click();
    await page.waitForSelector('.leaflet-container', { timeout: 15000 });
    await page
      .waitForFunction(
        () => document.querySelectorAll('.leaflet-marker-icon').length > 0,
        null,
        { timeout: 15000 }
      );

    // Toggling views must not re-download the library.
    const afterFirstMap = leafletLibrary.length;
    await page.locator('#view-list').click();
    await page.locator('#view-map').click();
    await page.waitForSelector('.leaflet-container', { timeout: 15000 });
    expect(leafletLibrary.length).toBe(afterFirstMap);
  });
});

test.describe('single-grid contract', () => {
  // The directory renders one grid. The mobile layout is the same #resource-grid
  // under responsive CSS; the retired two-grid IDs must not come back.
  const CORE_IDS = [
    'clear-all-filters',
    'clear-saved',
    'county-filter',
    'distance-mode',
    'empty-state',
    'export-saved',
    'filter-bar',
    'filter-collapse',
    'filter-summary-count',
    'filter-toggle',
    'load-more',
    'load-sentinel',
    'load-spinner',
    'load-status',
    'location-status',
    'map-container',
    'map-legend',
    'open-now',
    'pagination',
    'print-list',
    'radius-select',
    'resource-data',
    'resource-grid',
    'results-count',
    'save-all-btn',
    'saved-bar',
    'saved-count',
    'search-clear',
    'search-input',
    'sort-select',
    'state-filter',
    'use-location-btn',
    'view-list',
    'view-map',
    'viewing-text',
    'zip-input',
  ];
  const RETIRED_IDS = [
    'resource-grid-mobile',
    'mobile-list',
    'mobile-map',
    'map-container-mobile',
    'map-legend-mobile',
    'results-count-mobile',
    'load-more-mobile',
    'pagination-mobile',
    'empty-state-mobile',
  ];

  test('renders every core ID once and no retired mobile-grid IDs', async ({ page }) => {
    await page.goto('/directory');
    const counts = await page.evaluate((ids) => {
      const out = {};
      for (const id of ids) out[id] = document.querySelectorAll(`[id="${id}"]`).length;
      return out;
    }, CORE_IDS);

    for (const [id, count] of Object.entries(counts)) {
      expect(count, `#${id} should render exactly once`).toBe(1);
    }
    for (const id of RETIRED_IDS) {
      expect(await page.locator(`#${id}`).count(), `#${id} should not exist`).toBe(0);
    }
    // The mobile filter sheet reuses the empty-state clear control (hidden
    // until the list is empty, so only attachment is asserted here).
    await expect(page.locator('#clear-all-filters')).toBeAttached();
  });
});
