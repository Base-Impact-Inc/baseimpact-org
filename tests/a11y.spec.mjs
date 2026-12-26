import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  '/',
  '/directory',
  '/get-help',
  '/donate',
  '/privacy',
  '/terms',
  '/apply',
  '/register',
  '/jobs-training',
  '/jobs/resources',
  '/operations',
  '/workforce',
  '/find-work',
  '/wishlist',
  '/community',
  '/stories',
  '/share-your-story',
];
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

  test('job resources heading order is sequential (h1 then h2s)', async ({ page }) => {
    await page.goto('/jobs/resources/');

    const levels = await page
      .locator('main h1, main h2, main h3, main h4, main h5, main h6')
      .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));

    expect(levels.length).toBeGreaterThan(0);
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i += 1) {
      expect(levels[i], `heading ${i} level`).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });

  test('operations creates a session and exposes the distribution export controls', async ({
    page,
  }) => {
    await page.goto('/operations');

    // The device-local privacy notice is part of the page before any interaction.
    const body = (await page.locator('body').innerText()).toLowerCase();
    expect(body).toContain('saved in this browser');
    expect(body).toContain('not sent to a server');

    // First run on a fresh context shows the PIN setup screen (client-side lock).
    await page.locator('#pin1').fill('1234');
    await page.locator('#pin2').fill('1234');
    await page.getByRole('button', { name: /Set PIN & start/ }).click();

    // Create a session so the Report tab renders the export controls (they are
    // session-dependent, not always present).
    await page.getByRole('button', { name: 'New session', exact: true }).click();
    await page.fill('#ns-name', 'TDD Distribution Test');
    await page.fill('#ns-date', new Date().toISOString().slice(0, 10));
    await page.getByRole('button', { name: 'Create', exact: true }).click();

    await page.getByRole('button', { name: 'Report', exact: true }).click();

    const controls = [
      ['csv-attendance', /Attendance CSV/i],
      ['csv-distribution', /Distribution CSV/i],
      ['export-json', /Export all data/i],
      ['clear-session', /Clear session/i],
    ];
    for (const [action, name] of controls) {
      const btn = page.locator(`button[data-action="${action}"]`);
      await expect(btn).toBeVisible();
      await expect(btn).toHaveAccessibleName(name);
    }
    await expect(page.locator('button[data-action="lock"]')).toHaveAccessibleName('Lock');
  });
});