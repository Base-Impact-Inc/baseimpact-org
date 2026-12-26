import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * /operations is a device-local MVP: every record lives in this browser's
 * localStorage and is only as safe as the device. The runbook tells staff to
 * export before closing a device and to restore with "Import data (JSON)".
 *
 * This test exercises the documented round trip on a clean context: create a
 * session, check people in, record items, export JSON, wipe the device, import
 * the export, and confirm the records came back intact. It also checks the
 * attendance CSV the runbook tells staff to reconcile against paper sign-in.
 */
const tmp = (prefix, ext) => path.join(os.tmpdir(), `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`);

async function unlock(page, pin) {
  await page.goto('/operations');
  await page.locator('#pin1').fill(pin);
  await page.locator('#pin2').fill(pin);
  await page.getByRole('button', { name: /Set PIN & start/ }).click();
  await expect(page.locator('#checkin-form')).toBeVisible();
}

async function newSession(page, name) {
  await page.getByRole('button', { name: 'New session', exact: true }).click();
  await page.fill('#ns-name', name);
  await page.fill('#ns-date', new Date().toISOString().slice(0, 10));
  await page.getByRole('button', { name: 'Create', exact: true }).click();
  await expect
    .poll(() => page.locator('#session-select option').filter({ hasText: name }).count())
    .toBe(1);
}

async function checkIn(page, name) {
  await page.fill('#checkin-name', name);
  await page.locator('#checkin-form').press('Enter');
}

test.describe('/operations export/import round trip', () => {
  test('exported JSON restores sessions, people, and items after a wipe', async ({ page }) => {
    await unlock(page, '1234');

    await newSession(page, 'Round Trip Test');
    await checkIn(page, 'Alice');
    await checkIn(page, 'Bob');
    await expect(page.locator('.ops-person')).toHaveCount(2);

    // Give two Food items to Alice (select her row, then tap the item twice).
    await page.locator('.ops-person', { hasText: 'Alice' }).click();
    const food = page.locator('button[data-action="give-item"][data-id="i_food"]');
    await food.click();
    await food.click();
    await expect(page.locator('.ops-person', { hasText: 'Alice' })).toContainText('2');

    // Export controls live on the Report tab, which needs a session.
    await page.getByRole('button', { name: 'Report', exact: true }).click();
    const jsonButton = page.locator('button[data-action="export-json"]');
    await expect(jsonButton).toBeVisible();
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      jsonButton.click(),
    ]);
    const exportedPath = tmp('ops-backup', '.json');
    await download.saveAs(exportedPath);
    const exported = JSON.parse(fs.readFileSync(exportedPath, 'utf8'));
    expect(exported.sessions).toHaveLength(1);
    expect(exported.sessions[0].name).toBe('Round Trip Test');
    expect(exported.sessions[0].people).toHaveLength(2);
    // The backup is self-describing: schema version + generation stamp, and no
    // PIN material. Import ignores the metadata and restores the records.
    expect(exported.schema_version).toBe(1);
    expect(Number.isNaN(Date.parse(exported.generated_at))).toBe(false);
    const alice = exported.sessions[0].people.find((p) => p.name === 'Alice');
    expect(alice.items).toEqual([{ itemId: 'i_food', qty: 2 }]);
    // The backup must never carry PIN material.
    expect(exported.pinSalt).toBeUndefined();
    expect(exported.pinHash).toBeUndefined();

    // Attendance CSV is the reconciliation source against paper sign-in.
    const csvButton = page.locator('button[data-action="csv-attendance"]');
    await expect(csvButton).toBeVisible();
    const [csv] = await Promise.all([page.waitForEvent('download'), csvButton.click()]);
    const csvPath = tmp('ops-attendance', '.csv');
    await csv.saveAs(csvPath);
    const csvText = fs.readFileSync(csvPath, 'utf8');
    const lines = csvText.trim().split('\n');
    expect(lines[0]).toBe('Session,Date,Type,Name,CheckedIn');
    expect(lines).toHaveLength(3); // header + Alice + Bob
    expect(csvText).toContain('Alice,Yes');

    // Wipe the device the way the UI intends: lock, then "Forgot PIN / clear
    // all data" from the lock screen (the control only exists there).
    await page.locator('button[data-action="lock"]').click();
    await expect(page.locator('#unlock-form')).toBeVisible();
    page.once('dialog', (d) => d.accept());
    await page.locator('button[data-action="clear-all"]').click();
    await expect(page.locator('#pin1')).toBeVisible();

    // Export/import live in a persistent Backup / restore card, so a restore
    // works straight after a wipe with no session open.
    await unlock(page, '4321');
    await expect(page.locator('#import-json')).toBeAttached();

    await page.locator('#import-json').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(exported), 'utf8'),
    });

    // Import strips PIN material, so a new PIN is required before records show.
    await expect(page.locator('#pin1')).toBeVisible();
    await unlock(page, '1111');

    // The restored session replaced the placeholder, with its check-ins and gifts.
    await expect(page.locator('.ops-person')).toHaveCount(2);
    await expect(page.locator('.ops-person', { hasText: 'Alice' })).toContainText('2');
    await expect(page.locator('.ops-person', { hasText: 'Bob' })).toBeVisible();
    const sessionOption = page.locator('#session-select option').filter({ hasText: 'Round Trip Test' });
    await expect.poll(() => sessionOption.count()).toBe(1);
  });
});