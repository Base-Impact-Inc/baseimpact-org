import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/', '/directory', '/get-help', '/donate', '/privacy', '/terms', '/apply', '/register', '/jobs-training', '/operations', '/workforce', '/find-work'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

test.describe('WCAG 2.1 AA smoke', () => {
  for (const route of PAGES) {
    test(`${route} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(route);
      if (route === '/directory') {
        await page.waitForSelector('.resource-item');
      }

      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(
        results.violations,
        `${route} violations: ${JSON.stringify(
          results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
          null,
          2
        )}`
      ).toEqual([]);
    });
  }

  test('filter toggle accessible name contains its visible text (WCAG 2.5.3)', async ({ page }) => {
    // The toggle is display:none on desktop (filters shown inline) and visible
    // on mobile, so assert at a mobile viewport where it is exposed.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/directory');
    await page.waitForSelector('.resource-item');

    const toggle = page.locator('#filter-toggle');
    const count = ((await page.locator('#filter-summary-count').textContent()) ?? '').trim();
    expect(count).toBeTruthy();

    // aria-label used to override the content and drop the visible result count
    // from the accessible name, failing Label in Name. The name must contain
    // the visible text (anchored because toHaveAccessibleName matches fully).
    expect(await toggle.getAttribute('aria-label')).toBeNull();
    await expect(toggle).toHaveAccessibleName(
      new RegExp(`^.*${count.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*$`, 'i')
    );
    await expect(toggle).toHaveAttribute('aria-expanded', /^(true|false)$/);
  });
});