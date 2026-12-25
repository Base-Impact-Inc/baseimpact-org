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
});