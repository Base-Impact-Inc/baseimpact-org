import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: /d1\.spec\.mjs/,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: 'http://localhost:8787',
    viewport: { width: 1280, height: 900 },
    trace: 'on-first-retry',
  },
  webServer: {
    // Build first (scripts/test-d1.sh), then start the bundled worker with a
    // wrangler-compatible config; the cf CLI output isn't readable by wrangler dev.
    command: 'node scripts/write-local-worker-config.mjs && npx wrangler dev --config local.dev.json --port 8787 --local',
    url: 'http://localhost:8787',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
