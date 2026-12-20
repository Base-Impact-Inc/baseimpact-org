import { test, expect } from '@playwright/test';

test.describe('D1-backed directory', () => {
  test('stats endpoint reports the seeded D1 counts', async ({ page }) => {
    const response = await page.request.get('/api/stats');
    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toEqual({
      resources: 5,
      serviceTypes: 4,
      helpAvailable: '24/7',
      source: 'database',
    });
  });

  test('homepage stats refresh from D1 instead of the snapshot', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-stat="resources"]')).toHaveText('5+');
    await expect(page.locator('[data-stat="serviceTypes"]')).toHaveText('4');
    await expect(page.locator('[data-stat="counties"]')).toHaveCount(0);
  });

  test('impact and grants stats refresh from D1', async ({ page }) => {
    await page.goto('/impact');
    await expect(page.locator('[data-stat="resources"]')).toHaveText('5+');
    await expect(page.locator('[data-stat="counties"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Brevard, Orange, Seminole, Volusia');

    await page.goto('/grants');
    await expect(page.locator('[data-stat="resources"]')).toHaveText('5+');
    await expect(page.locator('[data-stat="counties"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Counties with resource data');
  });

  test('directory serves D1 rows and the unique D1-only listing', async ({ page }) => {
    await page.goto('/directory');
    await expect(page.locator('.resource-item').first()).toBeVisible();
    await expect(
      page.locator('.resource-item').filter({ hasText: 'CI D1 Only Pantry' }).first()
    ).toBeVisible();
    await expect(page.locator('#results-count')).toContainText('of 5');
  });
});
