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

  test('/api/resources serves the D1 rows with the documented shape', async ({ request }) => {
    const response = await request.get('/api/resources');
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('application/json');
    const body = await response.json();
    expect(body.total).toBe(5);
    expect(body.returned).toBe(5);
    expect(body.resources).toHaveLength(5);
    const first = body.resources[0];
    expect(first.id).toMatch(/^ci-[1-5]$/);
    expect(first).toHaveProperty('group');
    expect(first).toHaveProperty('partnerType');
    expect(first).toHaveProperty('mobileOnly');
    expect(first).toHaveProperty('hoursText');
  });

  test('/api/resources filters by group, county, and query', async ({ request }) => {
    const group = await (await request.get('/api/resources?group=food')).json();
    expect(group.total).toBe(2);
    expect(group.resources.every((r) => r.group === 'food')).toBeTruthy();

    const county = await (await request.get('/api/resources?county=Brevard')).json();
    expect(county.total).toBe(3);
    expect(county.resources.every((r) => r.county === 'Brevard')).toBeTruthy();

    const q = await (await request.get('/api/resources?q=pantry')).json();
    expect(q.total).toBe(2);
    expect(q.resources.every((r) => /pantry/i.test(r.name))).toBeTruthy();
  });

  test('/api/resources sorts by distance when coordinates are given', async ({ request }) => {
    const body = await (await request.get('/api/resources?lat=28.61&lng=-80.81&limit=3')).json();
    expect(body.returned).toBe(3);
    expect(body.resources[0].id).toBe('ci-3');
    expect(body.resources[0].distanceMiles).toBe(0);
    const distances = body.resources.map((r) => r.distanceMiles);
    for (let i = 1; i < distances.length; i += 1) {
      expect(distances[i]).toBeGreaterThanOrEqual(distances[i - 1]);
    }
  });

  test('report API strips reporter email and redacts addresses in details', async ({ request }) => {
    // End-to-end proof of the public redaction: post a report that carries a
    // contact email (in both the structured field and the free text), then read
    // it back the way the /reports/ page does. Local D1 only; the harness
    // rebuilds the database from the fixture on every run.
    const marker = 'redaction check';
    const posted = await request.post('/api/report', {
      data: {
        resource_id: 'ci-1',
        resource_name: 'CI D1 Food Pantry',
        issue_type: 'wrong-phone',
        details: `Contact ${marker} at reporter@example.org`,
        email: 'reporter@example.org',
      },
    });
    expect(posted.ok(), 'report should be accepted').toBeTruthy();

    const list = await (await request.get('/api/report')).json();
    const created = list.reports.find((r) => r.details?.includes(marker));
    expect(created, 'the new report should appear in the list').toBeTruthy();
    expect('email' in created, 'email column must not be returned').toBe(false);
    expect(created.details).not.toContain('reporter@example.org');
    expect(created.details).toContain('[contact redacted]');
  });

  test('report API accepts a closed-or-moved report for a listing removed from the directory', async ({
    request,
  }) => {
    // The directory can drop a listing (merged, retired, or removed after the
    // reporter last saw it). "Closed or moved" is exactly that case, so the
    // report must be accepted and stay visible to the review team instead of
    // failing with a 404.
    const marker = 'closed listing check';
    const posted = await request.post('/api/report', {
      data: {
        resource_id: 'res-removed-from-directory',
        resource_name: 'Closed Pantry (removed)',
        issue_type: 'closed-or-moved',
        details: marker,
        email: '',
      },
    });
    expect(
      posted.ok(),
      'closed-or-moved should be accepted for a removed listing'
    ).toBeTruthy();

    const list = await (await request.get('/api/report')).json();
    const created = list.reports.find((r) => r.details === marker);
    expect(created, 'the report should appear in the public list').toBeTruthy();
    expect(created.resource_id).toBe('res-removed-from-directory');
    expect(created.resource_name).toBe('Closed Pantry (removed)');
  });

  test('report API still rejects a missing listing for fixed-data issues', async ({ request }) => {
    // Wrong phone/address/hours are claims about a row that should exist, so a
    // missing listing is still a 404 and must not create a report row.
    const marker = 'must not be stored';
    const res = await request.post('/api/report', {
      data: {
        resource_id: 'res-removed-from-directory-2',
        issue_type: 'wrong-phone',
        details: marker,
      },
    });
    expect(res.status()).toBe(404);
    expect((await res.json()).error).toBe('Resource not found');

    const list = await (await request.get('/api/report')).json();
    expect(list.reports.some((r) => r.details === marker)).toBe(false);
  });
});
