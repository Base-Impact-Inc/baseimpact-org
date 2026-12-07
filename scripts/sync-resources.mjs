#!/usr/bin/env node
/**
 * Resource feed sync.
 *
 * Usage:
 *   node scripts/sync-resources.mjs --source file:fixtures/211-sample.json
 *   node scripts/sync-resources.mjs --source baseimpact
 *   CONNECT211_HSDA_BASE_URL=... CONNECT211_HSDA_ENDPOINT=... \
 *     node scripts/sync-resources.mjs --source 211
 *
 * The tool merges every source into the existing feed, deduplicates by stable
 * source ID, normalized phone + address, or name + city, and writes a portable
 * JSON feed plus a reconciliation report. It does not delete records; a source
 * that stops listing an organization is reported as missing, not silently
 * removed from the directory.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dedupeCollection, mergeResources } from './sync/dedupe.mjs';
import { fetchBaseImpactFeed } from './sources/baseimpact-feed.mjs';
import { fetchConnect211Hsda, payloadToResources } from './sources/connect211-hsda.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function usage() {
  return `Usage: node scripts/sync-resources.mjs --source <name> [--source <name> ...]

Sources:
  file:<path>            Read a JSON array, {resources:[...]}, or a BaseImpact feed.
  hsda-file:<path>       Read an HSDA Package JSON and map it to resources.
  baseimpact             Fetch https://baseimpact.org/resources/feed.json
  211 | connect211       Fetch a Connect211 HSDA replication feed.
                         Requires CONNECT211_HSDA_BASE_URL and
                         CONNECT211_HSDA_ENDPOINT (plus CONNECT211_API_KEY if
                         the operator uses a bearer token).

Options:
  --existing <path>      Existing feed to merge into (default: public/resources/feed.json)
  --out <path>           Merged feed output (default: build/resource-sync.json)
  --report <path>        Report output (default: build/resource-sync-report.json)
  --label <text>         Source label for the final summary (default: source path)
  --today <YYYY-MM-DD>   Override the verification date (default: today)
  --check                Exit 1 when the sync reports conflicts or errors
  --help                 Show this help
`;
}

function parseArgs(argv) {
  const args = { sources: [], existing: 'public/resources/feed.json', out: 'build/resource-sync.json', report: 'build/resource-sync-report.json', today: new Date().toISOString().slice(0, 10), check: false, help: false };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => {
      const value = argv[++i];
      if (!value) throw new Error(`Missing value for ${arg}`);
      return value;
    };

    switch (arg) {
      case '--source':
        args.sources.push(next());
        break;
      case '--existing':
        args.existing = next();
        break;
      case '--out':
        args.out = next();
        break;
      case '--report':
        args.report = next();
        break;
      case '--label':
        args.label = next();
        break;
      case '--today':
        args.today = next();
        break;
      case '--check':
        args.check = true;
        break;
      case '--help':
      case '-h':
        args.help = true;
        break;
      default:
        throw new Error(`Unknown argument: ${arg}\n\n${usage()}`);
    }
  }

  if (!args.sources.length) throw new Error(`At least one --source is required.\n\n${usage()}`);
  return args;
}

async function readJsonFile(file) {
  const full = path.resolve(root, file);
  return JSON.parse(await fs.promises.readFile(full, 'utf8'));
}

function rowsFromPayload(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.resources)) return payload.resources;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.data)) return payload.data;
  throw new Error('JSON must be an array or contain resources/items/data arrays');
}

async function loadSource(source, args) {
  if (source === 'baseimpact') {
    return fetchBaseImpactFeed();
  }

  if (source === '211' || source === 'connect211') {
    const result = await fetchConnect211Hsda();
    return result.resources;
  }

  if (source.startsWith('hsda-file:')) {
    const file = source.slice('hsda-file:'.length);
    const payload = await readJsonFile(file);
    return payloadToResources(payload).resources;
  }

  const file = source.startsWith('file:') ? source.slice(5) : source;
  const payload = await readJsonFile(file);
  return rowsFromPayload(payload);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    process.stdout.write(usage());
    return;
  }

  const existingPayload = await readJsonFile(args.existing);
  const existing = rowsFromPayload(existingPayload);

  const existingDedupe = dedupeCollection(existing, {
    sourceLabel: 'existing',
    today: args.today,
  });
  let resources = existingDedupe.resources;
  const sourceReports = [];
  const errors = [];

  for (const source of args.sources) {
    const label = args.label || (source.startsWith('file:') ? path.basename(source.slice(5)) : source);
    try {
      const incoming = await loadSource(source, args);
      const result = mergeResources(resources, incoming, {
        sourceLabel: label,
        today: args.today,
      });
      resources = result.resources;
      sourceReports.push({ source, label, ...result.report });
      errors.push(...result.report.errors.map((error) => ({ source, ...error })));
    } catch (error) {
      sourceReports.push({ source, label, error: error.message });
      errors.push({ source, reason: 'source-failed', message: error.message });
    }
  }

  const added = sourceReports.reduce((sum, report) => sum + (report.added || 0), 0);
  const updated = sourceReports.reduce((sum, report) => sum + (report.updated || 0), 0);
  const duplicates = sourceReports.reduce((sum, report) => sum + (report.duplicates || 0), 0);
  const conflicts = sourceReports.reduce((sum, report) => sum + (report.conflicts || 0), 0);
  const totalErrors = errors.length;

  const feed = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    count: resources.length,
    checksum: {
      algorithm: 'sha256',
      value: createHash('sha256')
        .update(
          JSON.stringify(
            resources.map(({ sourceLabel, ...item }) => item)
          )
        )
        .digest('hex'),
    },
    source: args.sources.map((source) => (source.startsWith('file:') ? path.basename(source.slice(5)) : source)),
    items: resources,
  };

  const report = {
    generatedAt: feed.generatedAt,
    existingCount: existing.length,
    finalCount: resources.length,
    existingDedupe,
    added,
    updated,
    duplicates,
    conflicts,
    errors: totalErrors,
    sources: sourceReports,
    errorDetails: errors,
  };

  const write = async (file, value) => {
    const full = path.resolve(root, file);
    await fs.promises.mkdir(path.dirname(full), { recursive: true });
    await fs.promises.writeFile(full, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  };

  await write(args.out, feed);
  await write(args.report, report);

  process.stdout.write(
    `Synced ${added} added, ${updated} updated, ${duplicates} duplicate(s), ${conflicts} conflict(s), ${totalErrors} error(s).\n` +
      (existingDedupe.report.duplicates
        ? `Existing feed: removed ${existingDedupe.report.duplicates} duplicate row(s).\n`
        : '') +
      `Feed: ${args.out} (${resources.length} records)\n` +
      `Report: ${args.report}\n`
  );

  if (args.check && (conflicts || totalErrors)) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});