import { test, expect } from '@playwright/test';

// Mobile layout regressions found in the 390px scan: the legacy stylesheet
// leaked a 3-column grid rule and lacked border-box sizing, so full-width
// inputs and single-column grids overflowed the viewport.
const MOBILE = { width: 390, height: 844 };

test.describe('mobile layout', () => {
  test.use({ viewport: MOBILE });

  test('/jobs/resources/ is a single column and does not overflow', async ({ page }) => {
    await page.goto('/jobs/resources/');
    const grid = page.locator('main .grid').first();
    await expect(grid).toBeVisible();
    const tracks = (await grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns))
      .trim()
      .split(/\s+/);
    expect(tracks).toHaveLength(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('/jobs/signup/ form controls fit the 390px viewport', async ({ page }) => {
    await page.goto('/jobs/signup/');
    const controls = page.locator('form input, form select, form textarea').filter({ visible: true });
    expect(await controls.count()).toBeGreaterThan(0);

    for (let i = 0; i < (await controls.count()); i++) {
      const box = await controls.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box.x).toBeGreaterThanOrEqual(-1);
      expect(box.x + box.width).toBeLessThanOrEqual(390 + 1);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('responsive grid utilities do not apply below their breakpoint', async ({ page }) => {
    await page.goto('/jobs/resources/');
    const wide = await page.evaluate(() =>
      [...document.querySelectorAll('[class*="md:grid-cols-2"], [class*="lg:grid-cols-3"]')].map(
        (el) => ({
          cls: el.className,
          tracks: getComputedStyle(el).gridTemplateColumns.split(/\s+/).length,
        })
      )
    );
    expect(wide.length).toBeGreaterThan(0);
    expect(wide.every((el) => el.tracks === 1)).toBe(true);
  });
});