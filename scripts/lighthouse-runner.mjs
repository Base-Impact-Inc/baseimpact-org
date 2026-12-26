/**
 * Mobile Lighthouse runner that works with modern Chrome for Testing.
 *
 * Chrome 139+ no longer opens a debugging port with `--remote-debugging-port=0`
 * (the old chrome-launcher behaviour), so `lighthouse` cannot start Chrome itself
 * on Chrome 159/160 and fails with "waiting for dynamic debugging port".
 * This script starts Chrome on a fixed localhost port and points Lighthouse at
 * it with `--port`, which is supported and keeps the runner reproducible.
 *
 * Usage:
 *   node scripts/lighthouse-runner.mjs [url ...]
 *   CHROME_PATH=/path/to/chrome node scripts/lighthouse-runner.mjs <url>
 *
 * Defaults to the production homepage, directory, /operations/ and /jobs-training/
 * (mobile, simulated throttling, performance category only, 3 runs, median). Exits non-zero when a budget fails.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const require = createRequire(import.meta.url);

const DEFAULT_URLS = [
  'https://baseimpact.org/',
  'https://baseimpact.org/directory/',
  'https://baseimpact.org/operations/',
  'https://baseimpact.org/jobs-training/',
];
const RUNS = 3;
const PORT = Number(process.env.LH_PORT || 9333);
const BUDGET = { performance: 0.85, lcpMs: 3500, tbtMs: 900, cls: 0.05 };

function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  try {
    return require('playwright').chromium.executablePath();
  } catch {
    return null;
  }
}

async function waitForChrome(port, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch {
      /* not up yet */
    }
    await delay(250);
  }
  throw new Error(`Chrome did not open a debugging port on ${port}`);
}

async function lighthouse(url, outFile) {
  const args = [
    '--yes',
    'lighthouse@13.9.1',
    url,
    '--port',
    String(PORT),
    '--only-categories=performance',
    '--output=json',
    `--output-path=${outFile}`,
    '--quiet',
    `--runs=${RUNS}`,
  ];
  const { stderr } = await execFileP('npx', args, { maxBuffer: 64 * 1024 * 1024 });
  const raw = await readFile(outFile, 'utf8').catch(() => null);
  if (!raw) throw new Error(`No Lighthouse output for ${url}`);
  return JSON.parse(raw);
}

function execFileP(file, args, opts) {
  return new Promise((resolve, reject) => {
    const child = spawn(file, args, { ...opts, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`${file} exited ${code}\n${stderr.slice(-2000)}`));
    });
  });
}

function audit(lh, key) {
  const a = lh.audits[key];
  return a ? { score: a.score, display: a.displayValue } : null;
}

function durationMs(display) {
  if (!display) return 0;
  const value = Number(String(display).replace(/[^\d.]/g, ''));
  if (!Number.isFinite(value)) return 0;
  return /ms/i.test(String(display)) ? value : value * 1000;
}

function checkBudget(lh) {
  const perf = lh.categories.performance?.score;
  const lcp = durationMs(audit(lh, 'largest-contentful-paint')?.display);
  const tbt = durationMs(audit(lh, 'total-blocking-time')?.display);
  const cls = Number(audit(lh, 'cumulative-layout-shift')?.display || '0');
  const failures = [];
  if (perf == null || perf < BUDGET.performance) failures.push(`performance ${perf} < ${BUDGET.performance}`);
  if (lcp > BUDGET.lcpMs) failures.push(`LCP ${lcp}ms > ${BUDGET.lcpMs}ms`);
  if (tbt > BUDGET.tbtMs) failures.push(`TBT ${tbt}ms > ${BUDGET.tbtMs}ms`);
  if (cls > BUDGET.cls) failures.push(`CLS ${cls} > ${BUDGET.cls}`);
  return { perf, lcp, tbt, cls, failures };
}

const urls = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_URLS;
const chrome = chromePath();
if (!chrome) {
  console.error('No Chrome found. Set CHROME_PATH or install playwright.');
  process.exit(2);
}

const profile = await mkdtemp(path.join(tmpdir(), 'lh-runner-'));
const chromeProc = spawn(
  chrome,
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);
let chromeErr = '';
chromeProc.stderr.on('data', (d) => (chromeErr += d));

let failed = false;
try {
  await waitForChrome(PORT);
  for (const url of urls) {
    const out = path.join(profile, `${Buffer.from(url).toString('base64url').slice(0, 40)}.json`);
    process.stdout.write(`\n▶ ${url}\n`);
    try {
      const lh = await lighthouse(url, out);
      const m = checkBudget(lh);
      console.log(
        `  performance ${m.perf} | LCP ${m.lcp}ms | TBT ${m.tbt}ms | CLS ${m.cls}`,
      );
      if (m.failures.length) {
        failed = true;
        console.log(`  BUDGET FAIL: ${m.failures.join('; ')}`);
      } else {
        console.log('  within budget');
      }
    } catch (err) {
      failed = true;
      console.error(`  ERROR: ${err.message}`);
    }
  }
} finally {
  chromeProc.kill('SIGTERM');
  await delay(500);
  chromeProc.kill('SIGKILL');
  await rm(profile, { recursive: true, force: true });
  if (chromeErr) process.stderr.write(chromeErr.slice(-1000));
}

process.exit(failed ? 1 : 0);