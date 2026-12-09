import { chromium } from 'playwright';
const base = 'https://baseimpact.org';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const state = () =>
  p.evaluate(() => ({
    count: Number(
      (document.querySelector('#results-count')?.textContent || '').match(/\d+/)?.[0] || 0
    ),
    groups: [
      ...new Set(
        [...document.querySelectorAll('.resource-item:not(.hidden)')].map((e) => e.dataset.group)
      ),
    ],
  }));
for (const g of ['food', 'shelter', 'health', 'money', 'technology', 'crisis', 'housing', 'all']) {
  await p.goto(`${base}/directory/?filter=${g}&v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(700);
  const s = await state();
  console.log(`deep ${g}: count=${s.count} groups=${JSON.stringify(s.groups)}`);
}
await p.goto(`${base}/directory/?v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(700);
const before = (await state()).count;
await p.locator('.chip-groups button[data-group="shelter"]').first().click();
await p.waitForTimeout(250);
const after = await state();
await p.locator('.chip-groups button[data-group="all"]').first().click();
await p.waitForTimeout(250);
const reset = await state();
console.log(
  `click shelter: before=${before} after=${after.count} groups=${JSON.stringify(after.groups)}; reset=${reset.count} groups=${JSON.stringify(reset.groups)}`
);
await b.close();
