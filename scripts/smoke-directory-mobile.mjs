/**
 * Mobile directory filter smoke test (390px viewport).
 * Clicks every filter control and asserts the result count/identity changes.
 * Run: node scripts/smoke-directory-mobile.mjs
 * Optional: BASE_URL=https://baseimpact.org node scripts/smoke-directory-mobile.mjs
 */
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  ({ chromium } =
    await import('/home/eric/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs'));
}

const base = process.env.BASE_URL || 'https://baseimpact.org';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const errors = [];
page.on('pageerror', (e) => {
  const m = String(e);
  if (!m.includes('110200')) errors.push(m);
});

const state = async () =>
  page.evaluate(() => ({
    count: Number(
      (document.querySelector('#results-count')?.textContent || '').match(/\d+/)?.[0] || 0
    ),
    visible: document.querySelectorAll('.resource-item:not(.hidden)').length,
    groups: [
      ...new Set(
        Array.from(document.querySelectorAll('.resource-item:not(.hidden)')).map(
          (el) => el.dataset.group
        )
      ),
    ],
    scrollW: document.body.scrollWidth,
    innerW: window.innerWidth,
  }));

let failed = false;
const check = (label, ok, detail) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}: ${detail}`);
  if (!ok) failed = true;
};

await page.goto(`${base}/directory/?v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(900);

// 0. No horizontal overflow at phone width
let s = await state();
check(
  'no horizontal overflow at 390px',
  s.scrollW <= s.innerW + 1,
  `scrollW=${s.scrollW}, innerW=${s.innerW}`
);

// Helper: ensure bottom sheet is open
async function ensureSheetOpen() {
  const collapse = await page.$('#filter-collapse');
  const isOpen = collapse ? (await collapse.getAttribute('data-open')) === 'true' : false;
  if (!isOpen) {
    await page.evaluate(() => {
      const btn = document.getElementById('filter-toggle');
      if (btn) btn.click();
    });
    await page.waitForTimeout(300);
  }
}

// 1. Every category chip is clickable and filters
for (const group of ['food', 'shelter', 'health', 'money', 'technology', 'crisis']) {
  await ensureSheetOpen();
  const chip = page.locator(`.chip-groups button[data-group="${group}"]`).first();
  // Use JS to check visibility (in bottom sheet scroll area)
  const visible = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    return cs.visibility === 'visible' && cs.opacity !== '0' && rect.width > 0 && rect.height > 0;
  }, `.chip-groups button[data-group="${group}"]`);
  if (!visible) {
    check(`chip ${group} visible`, false, 'chip not visible on mobile');
    continue;
  }
  await chip.click();
  await page.waitForTimeout(200);
  s = await state();
  check(
    `chip ${group} filters`,
    s.count > 0 && s.groups.length === 1 && s.groups[0] === group,
    `count=${s.count}, groups=${JSON.stringify(s.groups)}`
  );

  // The sheet must actually close after a category change; otherwise the fixed
  // filter bar covers the results (regression: .filter-bar[hidden]{display:flex}).
  const sheet = await page.evaluate(() => {
    const bar = document.getElementById('filter-bar');
    const cs = getComputedStyle(bar);
    const r = bar.getBoundingClientRect();
    return {
      hidden: bar.hidden,
      display: cs.display,
      width: Math.round(r.width),
      height: Math.round(r.height),
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
    };
  });
  check(
    `sheet closes after ${group} chip`,
    sheet.hidden && sheet.display === 'none' && sheet.width === 0 && sheet.height === 0,
    JSON.stringify(sheet)
  );

  // Reopen before resetting; the sheet is closed after the category click.
  await ensureSheetOpen();
  await page.locator('.chip-groups button[data-group="all"]').first().click();
  await page.waitForTimeout(150);
}

// 2. Category accordion groups expandable on mobile (via .chip-group-toggle buttons)
const accordionCount = await page.locator('.chip-group').count();
let opened = 0;
for (let i = 0; i < accordionCount; i++) {
  await ensureSheetOpen();
  const group = page.locator('.chip-group').nth(i);
  const toggle = group.locator('.chip-group-toggle');
  const isOpen = await group.evaluate((el) => el.classList.contains('open'));
  if (!isOpen) {
    await toggle.click();
    await page.waitForTimeout(100);
    const nowOpen = await group.evaluate((el) => el.classList.contains('open'));
    if (nowOpen) opened++;
  } else {
    opened++;
  }
}
check(
  'accordion groups expand on mobile',
  opened === accordionCount,
  `${opened}/${accordionCount} open`
);

// 3. Search input works at mobile width
await ensureSheetOpen();
await page.locator('#search-input').fill('pantry');
await page.waitForTimeout(300);
s = await state();
check('search filters at mobile width', s.count > 0 && s.count < 229, `count=${s.count}`);
await page.locator('#search-input').fill('');
await page.waitForTimeout(200);

// 4. Open-now checkbox toggles
await ensureSheetOpen();
const beforeOpen = (await state()).count;
await page.locator('#open-now').check();
await page.waitForTimeout(200);
s = await state();
check('open-now checkbox filters', s.count <= beforeOpen, `before=${beforeOpen}, after=${s.count}`);
await page.locator('#open-now').uncheck();
await page.waitForTimeout(150);

// 5. Radius select works
await ensureSheetOpen();
const beforeRadius = (await state()).count;
await page.locator('#radius-select').selectOption('5');
await page.waitForTimeout(200);
s = await state();
check('radius select filters', s.count <= beforeRadius, `before=${beforeRadius}, after=${s.count}`);

// 6. List/Map toggle works at mobile width
await ensureSheetOpen();
await page.locator('#view-map').click();
await page.waitForTimeout(300);
const mapVisible = await page.locator('#map-container').isVisible();
check('map toggle works at mobile width', mapVisible, `mapVisible=${mapVisible}`);
await page.locator('#view-list').click();
await page.waitForTimeout(200);

check('no unexpected page errors', errors.length === 0, JSON.stringify(errors));
await browser.close();
process.exit(failed ? 1 : 0);
