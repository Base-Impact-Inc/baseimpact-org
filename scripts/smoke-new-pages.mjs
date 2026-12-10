import { chromium } from 'playwright';

const BASE = process.env.BASE || 'http://127.0.0.1:4322';
const results = [];
const errors = [];

function check(name, cond, detail = '') {
  results.push({ name, ok: !!cond, detail });
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

const browser = await chromium.launch({ headless: true });

async function pageFor(width, height, label) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (e) => errors.push(`${label}: ${e}`));
  return page;
}

// ---------- /work-sources/ ----------
{
  const page = await pageFor(1280, 900, 'work-sources');
  const res = await page.goto(`${BASE}/work-sources/`, { waitUntil: 'networkidle' });
  check('work-sources status 200', res.status() === 200, String(res.status()));
  check('work-sources h1', (await page.locator('h1').first().innerText()).trim() === 'Job Sources');
  const visibleCards = () => page.locator('[data-job-source]:visible');
  const waitVisible = (sel, count) => page.waitForFunction(
    ({ sel, count }) => [...document.querySelectorAll(sel)].filter((el) => el.offsetParent !== null).length === count,
    { sel, count }, { timeout: 5000 }
  );
  check('work-sources 39 visible cards', (await visibleCards().count()) === 39, String(await visibleCards().count()));

  await page.locator('button[data-job-filter="temp"]').click();
  await waitVisible('[data-job-source="temp"]', 12);
  check('temp agencies filter shows 12', (await visibleCards().count()) === 12);
  check('temp results all temp', (await page.locator('[data-job-source]:visible:not([data-job-source="temp"])').count()) === 0);

  await page.locator('#job-search').fill('PeopleReady');
  await waitVisible('[data-job-source]', 1);
  check('search PeopleReady shows 1', (await visibleCards().count()) === 1);

  await page.locator('button', { hasText: 'Reset' }).click();
  await waitVisible('[data-job-source]', 39);
  check('reset returns 39', (await visibleCards().count()) === 39);
  await page.close();
}

// ---------- /workforce/ ----------
{
  const page = await pageFor(1280, 900, 'workforce');
  const res = await page.goto(`${BASE}/workforce/`, { waitUntil: 'networkidle' });
  check('workforce status 200', res.status() === 200, String(res.status()));
  check('workforce h1', (await page.locator('h1').first().innerText()).trim() === 'Find Work. Build Skills. Get Hired.');
  check('workforce 9 partners', (await page.locator('.partner-card').count()) === 9, String(await page.locator('.partner-card').count()));
  check('workforce links to work-sources', await page.locator('a[href="/work-sources"]').count() > 0);
  await page.locator('#partner-filter').selectOption('high-fit');
  await page.waitForFunction(() => [...document.querySelectorAll('.partner-card')].filter((c) => c.offsetParent !== null).length === 7, null, { timeout: 5000 });
  check('partner filter high-fit shows 7', (await page.locator('.partner-card:visible').count()) === 7, String(await page.locator('.partner-card:visible').count()));
  await page.close();
}

// ---------- /programs/ and new program ----------
{
  const page = await pageFor(1280, 900, 'programs');
  const res = await page.goto(`${BASE}/programs/`, { waitUntil: 'networkidle' });
  check('programs status 200', res.status() === 200, String(res.status()));
  const programsText = await page.locator('main').innerText();
  check('programs page names AI Business Incubator', /AI Business Incubator/.test(programsText));
  check('programs page names nine core programs', /nine core programs/i.test(programsText));
  check('programs page has 9 program cards', (await page.locator('main article, main [class*="program"]').count()) >= 9, String(await page.locator('main article, main [class*="program"]').count()));
  await page.close();
}
{
  const page = await pageFor(1280, 900, 'incubator');
  const res = await page.goto(`${BASE}/programs/ai-business-incubator/`, { waitUntil: 'networkidle' });
  check('incubator status 200', res.status() === 200, String(res.status()));
  const body = await page.locator('main').innerText();
  for (const heading of ['What the pilot is', 'Who it\'s for', 'What we are not promising', 'How the six weeks run', 'How to apply']) {
    check(`incubator section: ${heading}`, body.includes(heading));
  }
  await page.close();
}

// ---------- /grants/ ----------
{
  const page = await pageFor(1280, 900, 'grants');
  const res = await page.goto(`${BASE}/grants/`, { waitUntil: 'networkidle' });
  check('grants status 200', res.status() === 200, String(res.status()));
  const body = await page.locator('main').innerText();
  check('grants has Grant search starters', body.includes('Grant search starters'));
  check('grants has Four pillars', /Four pillars/.test(body));
  check('grants has 9 programs stat', /9\s+Core programs/i.test(body));
  check('grants has workforce/small-business pillar', /workforce|small business/i.test(body));
  await page.close();
}

// ---------- mobile ----------
for (const [path, label] of [
  ['/work-sources/', 'work-sources'],
  ['/workforce/', 'workforce'],
  ['/programs/', 'programs'],
  ['/programs/ai-business-incubator/', 'incubator'],
  ['/grants/', 'grants'],
]) {
  const page = await pageFor(390, 844, `mobile-${label}`);
  const res = await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    h1: !!document.querySelector('h1'),
    bodyText: document.body.innerText.length,
  }));
  check(`${label} mobile 200`, res.status() === 200, String(res.status()));
  check(`${label} mobile h1 visible`, metrics.h1);
  check(`${label} mobile no horizontal overflow`, metrics.scrollWidth <= 391, `scrollWidth=${metrics.scrollWidth} clientWidth=${metrics.clientWidth}`);
  check(`${label} mobile has content`, metrics.bodyText > 500, String(metrics.bodyText));
  await page.close();
}

// ---------- navigation / sitemap ----------
{
  const page = await pageFor(1280, 900, 'home');
  const res = await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  check('home status 200', res.status() === 200, String(res.status()));
  const links = await page.locator('a[href]').evaluateAll((as) => as.map(a => a.getAttribute('href')));
  for (const href of ['/work-sources', '/workforce/', '/programs/', '/programs/ai-business-incubator/', '/grants/']) {
    check(`home/nav references ${href}`, links.includes(href) || links.includes(href.replace(/\/$/, '')));
  }
  await page.close();
}

check('no page errors', errors.length === 0, errors.slice(0, 5).join(' | '));

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.log('FAILURES:');
  for (const f of failed) console.log(`- ${f.name}: ${f.detail}`);
  process.exitCode = 1;
}
await browser.close();
