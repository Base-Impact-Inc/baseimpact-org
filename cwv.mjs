import { chromium } from 'playwright';
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox'],
});

const pages = ['/', '/directory', '/about', '/donate'];
for (const path of pages) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  const metrics = await page.evaluate(() => {
    return new Promise((resolve) => {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const data = {};
        for (const entry of entries) {
          if (entry.entryType === 'largest-contentful-paint') data.lcp = entry.startTime;
          if (entry.entryType === 'first-input') data.fid = entry.processingStart - entry.startTime;
          if (entry.entryType === 'layout-shift' && !entry.hadRecentInput)
            data.cls = (data.cls || 0) + entry.value;
          if (entry.entryType === 'navigation') {
            data.ttfb = entry.responseStart - entry.requestStart;
            data.domContentLoaded = entry.domContentLoadedEventEnd - entry.startTime;
            data.load = entry.loadEventEnd - entry.startTime;
          }
        }
        if (data.lcp) resolve(data);
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'first-input') data.fid = entry.processingStart - entry.startTime;
        }
      }).observe({ type: 'first-input', buffered: true });
      new PerformanceObserver((list) => {
        let cls = 0;
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) cls += entry.value;
        }
        if (cls > 0) data.cls = cls;
      }).observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => resolve(data), 5000);
    });
  });

  await page.goto(`http://localhost:4321${path}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  console.log(`${path}:`, JSON.stringify(metrics));
  await page.close();
}
await browser.close();
