#!/usr/bin/env node
/**
 * Self-contained wrapper for the full-site accessibility sweep.
 *
 * `npm run test:a11y:all` used to require a server already listening on
 * localhost:4321 (often a leftover `astro dev`); with none running it exited 2
 * with ECONNREFUSED instead of sweeping anything. This wrapper builds the site,
 * serves the production preview on a private port (4322 by default, so it never
 * collides with a dev server), runs the sweep against that origin, and always
 * shuts the server down.
 *
 * Usage:
 *   npm run test:a11y:all
 *   A11Y_PREVIEW_PORT=4400 npm run test:a11y:all
 *
 * Read-only with respect to the site and D1: it only builds and serves dist/.
 */

import { spawn, execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const PORT = Number(process.env.A11Y_PREVIEW_PORT || 4322);
const ORIGIN = `http://localhost:${PORT}`;
const SWEEP = 'scripts/a11y-sweep.mjs';

async function ready() {
  try {
    const res = await fetch(`${ORIGIN}/sitemap-index.xml`, {
      signal: AbortSignal.timeout(2000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

process.stdout.write('Building for the accessibility sweep...\n');
execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });

const server = spawn(
  'npm',
  ['run', 'preview', '--', '--port', String(PORT), '--strictPort'],
  // Detached so the whole process group (npm -> astro preview) can be killed;
  // otherwise a surviving grandchild can hold the parent's stdout pipe open and
  // make a caller like `npm run test:a11y:all | tail` hang after the sweep ends.
  { stdio: 'inherit', env: process.env, detached: process.platform !== 'win32' },
);

let exited = false;
let shuttingDown = false;
server.on('exit', (code) => {
  exited = true;
  if (!shuttingDown) console.error(`Preview server exited early (${code}).`);
});

function stopServer() {
  if (exited) return;
  shuttingDown = true;
  if (server.pid && process.platform !== 'win32') {
    try {
      process.kill(-server.pid, 'SIGTERM');
    } catch {
      server.kill('SIGTERM');
    }
  } else {
    server.kill('SIGTERM');
  }
}

let failed = false;
try {
  let ok = false;
  for (let i = 0; i < 120; i += 1) {
    if (exited) break;
    if (await ready()) {
      ok = true;
      break;
    }
    await delay(500);
  }
  if (!ok) {
    console.error(`Preview did not become ready at ${ORIGIN}/sitemap-index.xml.`);
    failed = true;
  } else {
    process.stdout.write(`Sweeping ${ORIGIN} (every sitemap page)...\n`);
    try {
      execFileSync('node', [SWEEP], {
        stdio: 'inherit',
        env: { ...process.env, BASE_URL: ORIGIN },
      });
    } catch (error) {
      console.error(`A11y sweep failed: ${error.message ?? error}`);
      failed = true;
    }
  }
} finally {
  stopServer();
  await delay(500);
  if (!exited) {
    if (server.pid && process.platform !== 'win32') {
      try {
        process.kill(-server.pid, 'SIGKILL');
      } catch {
        server.kill('SIGKILL');
      }
    } else {
      server.kill('SIGKILL');
    }
  }
}

process.exit(failed ? 1 : 0);