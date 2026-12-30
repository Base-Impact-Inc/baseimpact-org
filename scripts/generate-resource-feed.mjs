#!/usr/bin/env node
/**
 * Generate the public partner feed at public/resources/feed.json from the
 * reviewed TypeScript data files. The feed is a snapshot, not a live API:
 * rebuild it whenever the directory changes and deploy the result.
 *
 *   node scripts/generate-resource-feed.mjs
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { dedupeCollection } from './sync/dedupe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

const esbuild = path.join(root, 'node_modules', '.bin', 'esbuild');
if (!fs.existsSync(esbuild)) {
  console.error('esbuild not found — run `npm install` first.');
  process.exit(1);
}

const bundle = path.join(root, '.tmp-resource-feed.cjs');
execFileSync(
  esbuild,
  [
    path.join(root, 'scripts', '_dump-entry.ts'),
    '--bundle',
    '--platform=node',
    '--format=cjs',
    `--outfile=${bundle}`,
    '--log-level=error',
  ],
  { stdio: 'inherit' }
);

let ALL_RESOURCES;
try {
  ({ ALL_RESOURCES } = require(bundle));
} finally {
  fs.rmSync(bundle, { force: true });
}

if (!Array.isArray(ALL_RESOURCES)) {
  console.error('The resource bundle did not export ALL_RESOURCES.');
  process.exit(1);
}

const sourceRecords = Array.isArray(ALL_RESOURCES) ? ALL_RESOURCES : [];
const { resources: items, report: dedupeReport } = dedupeCollection(sourceRecords, {
  sourceLabel: 'feed-dedupe',
  today: new Date().toISOString().slice(0, 10),
});

if (dedupeReport.duplicates) {
  console.log(
    `Deduplicated ${dedupeReport.duplicates} duplicate row(s): ${dedupeReport.removedIds.join(', ')}`
  );
}

const feedItems = items.map((resource) => ({
  ...resource,
  sourceLabel: resource.importedSource || 'BaseImpact.org',
}));

const sources = {};
for (const item of items) {
  const source = item.importedSource || 'our-org';
  sources[source] = (sources[source] || 0) + 1;
}

const canonicalItems = feedItems.map(({ sourceLabel, ...item }) => item);
const checksum = createHash('sha256').update(JSON.stringify(canonicalItems)).digest('hex');

const feed = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  count: feedItems.length,
  checksum: { algorithm: 'sha256', value: checksum },
  sources,
  items: feedItems,
};

const output = path.join(root, 'public', 'resources', 'feed.json');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(feed, null, 2)}\n`, 'utf8');

console.log(`Wrote ${path.relative(root, output)} with ${feedItems.length} records.`);
console.log(`Sources: ${Object.entries(sources).map(([name, count]) => `${name} (${count})`).join(', ')}`);