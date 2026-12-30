import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:4321',
    viewport: { width: 1280, height: 900 },
    trace: 'on-first-retry',
  },
  // The sitemap is a build artifact. `npm run test:links` builds and serves the
  // production preview; other suites can keep using the dev server.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: process.env.BUILD_PREVIEW
          ? 'npm run preview -- --port 4321 --strictPort'
          : 'npm run dev -- --port 4321 --strictPort',
        url: 'http://localhost:4321',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
