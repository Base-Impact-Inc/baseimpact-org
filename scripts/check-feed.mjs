#!/usr/bin/env node
/**
 * Validate the published resource feed before it is used by a consumer.
 *
 * Checks:
 *   - schemaVersion, count, and a finite, non-empty item list
 *   - required identity/location/contact fields
 *   - unique record IDs and source IDs
 *   - the generated SHA-256 checksum (when present)
 *   - no duplicates under the shared sync rules
 *
 *   node scripts/check-feed.mjs [path]
 *
 * Exit code 1 on any problem. This is intentionally strict: a consumer should
 * never publish a feed with duplicates just because the producer forgot.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dedupeCollection } from './sync/dedupe.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const target = path.resolve(root, process.argv[2] || 'public/resources/feed.json');

function fail(errors) {
  console.error(`Feed check failed: ${target}`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

let feed;
try {
  feed = JSON.parse(fs.readFileSync(target, 'utf8'));
} catch (error) {
  fail([`Could not read/parse feed: ${error.message}`]);
}

const errors = [];
const warnings = [];

if (feed.schemaVersion !== 1) errors.push(`schemaVersion must be 1 (got ${feed.schemaVersion})`);
if (!Array.isArray(feed.items)) errors.push('items must be an array');
if (!Number.isInteger(feed.count) || feed.count !== feed.items?.length) {
  errors.push(`count must equal items.length (got ${feed.count}, ${feed.items?.length})`);
}
if (!feed.generatedAt) errors.push('generatedAt is required');
if (feed.checksum?.algorithm !== 'sha256' || !feed.checksum?.value) {
  errors.push('checksum.algorithm must be "sha256" and checksum.value is required');
}

const items = Array.isArray(feed.items) ? feed.items : [];
const ids = new Set();
const sourceIds = new Map();

for (const [index, item] of items.entries()) {
  const where = `items[${index}]${item?.id ? ` (${item.id})` : ''}`;
  for (const field of ['id', 'name', 'address', 'lat', 'lng']) {
    if (item[field] === undefined || item[field] === null || item[field] === '') {
      errors.push(`${where} is missing ${field}`);
    }
  }
  if (typeof item.lat === 'number' && typeof item.lng === 'number') {
    if (!Number.isFinite(item.lat) || !Number.isFinite(item.lng)) {
      errors.push(`${where} has non-finite coordinates`);
    }
  }
  if (!item.id) {
    errors.push(`${where} has no id`);
    continue;
  }
  if (ids.has(item.id)) errors.push(`duplicate id: ${item.id}`);
  ids.add(item.id);

  const sourceId = item.sourceId || item.id;
  if (!sourceId) errors.push(`${where} has no sourceId`);
  else if (sourceIds.has(sourceId)) {
    errors.push(`duplicate sourceId: ${sourceId} (${sourceIds.get(sourceId)} and ${item.id})`);
  } else {
    sourceIds.set(sourceId, item.id);
  }
}

// Verify sourceIds point at records that exist in the feed (or are the record's
// own id). This catches IDs that were copied from a removed duplicate without
// being repointed.
const idSet = new Set(items.map((item) => item.id));
for (const item of items) {
  if (item.sourceId && !idSet.has(item.sourceId)) {
    errors.push(`${item.id}: sourceId ${item.sourceId} is not present in the feed`);
  }
  for (const id of item.sourceIds || []) {
    if (id && !idSet.has(id)) {
      warnings.push(`${item.id}: sourceIds includes historical id ${id}`);
    }
  }
}

// Verify the checksum over items minus the display-only sourceLabel.
if (feed.checksum?.value) {
  const canonical = items.map(({ sourceLabel, ...item }) => item);
  const actual = createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
  if (actual !== feed.checksum.value) errors.push('checksum does not match items');
}

// Run the shared dedupe rules and treat any duplicate as an error.
const dedupe = dedupeCollection(items, {
  sourceLabel: 'feed-check',
  today: new Date().toISOString().slice(0, 10),
});
if (dedupe.report.duplicates > 0) {
  errors.push(`feed contains ${dedupe.report.duplicates} duplicate row(s): ${dedupe.report.removedIds.join(', ')}`);
}

if (feed.sources && typeof feed.sources === 'object') {
  const counted = Object.values(feed.sources).reduce((sum, count) => sum + count, 0);
  if (counted !== items.length) {
    warnings.push(`sources counts sum to ${counted}, but items has ${items.length}`);
  }
}

if (errors.length) fail(errors);
for (const warning of warnings) console.warn(`warning: ${warning}`);
console.log(
  `Feed OK: ${items.length} records, generated ${feed.generatedAt}, ${feed.sources ? JSON.stringify(feed.sources) : 'no source counts'}.`
);