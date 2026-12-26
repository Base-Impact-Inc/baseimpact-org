#!/usr/bin/env node
/**
 * Read-only duplicate finder for the public resources table.
 *
 * The strongest duplicate signal is the same normalized name on the same
 * domain (a re-imported row). Different names sharing a domain are usually
 * legitimate — branch offices, program pages, or a parent and a program —
 * so they are not flagged.
 *
 * Usage:
 *   node scripts/check-duplicates.mjs            # report only, exit 0
 *   node scripts/check-duplicates.mjs --strict    # exit 1 if a duplicate exists
 *   node scripts/check-duplicates.mjs --json
 *
 * This script never writes to D1. Use it before merging an import or
 * retiring a row; a human still decides which row is canonical.
 *
 * Requires wrangler authentication and remote access to baseimpact-verify.
 */

import { execFileSync } from 'node:child_process';

const DB = 'baseimpact-verify';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const wantJson = args.includes('--json');

function sql(command) {
  return execFileSync(
    'npx',
    ['wrangler', 'd1', 'execute', DB, '--remote', '--json', '--command', command],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
  );
}

function rows(sqlCommand) {
  const parsed = JSON.parse(sql(sqlCommand));
  return parsed?.[0]?.results ?? [];
}

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

function domain(value) {
  try {
    return new URL(String(value)).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

const resources = rows(
  'SELECT id, name, website, category, last_verified FROM resources ORDER BY id;'
);

const groups = new Map();
for (const row of resources) {
  const name = normalize(row.name);
  const host = domain(row.website);
  if (!name || !host) continue; // need both to be confident
  const key = `${name}\u0000${host}`;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(row);
}

const duplicates = [...groups.values()].filter((group) => group.length > 1);

if (wantJson) {
  console.log(
    JSON.stringify(
      {
        checked: resources.length,
        duplicateGroups: duplicates.map((group) =>
          group.map((row) => ({
            id: row.id,
            name: row.name,
            website: row.website,
            category: row.category,
            lastVerified: row.last_verified,
          }))
        ),
      },
      null,
      2
    )
  );
  process.exit(strict && duplicates.length > 0 ? 1 : 0);
}

console.log(`Checked ${resources.length} resources for duplicate name + domain pairs.`);
if (duplicates.length === 0) {
  console.log('No exact duplicates found.');
  process.exit(0);
}

console.log(`\n${duplicates.length} duplicate group(s):`);
for (const group of duplicates) {
  const host = domain(group[0].website);
  console.log(`\n  ${group[0].name} — ${host}`);
  for (const row of group) {
    console.log(
      `    ${row.id} — last_verified ${row.last_verified || 'never'} — ${row.category || 'no category'}`
    );
  }
  console.log('    Review: keep one canonical row; retire or merge the other after human confirmation.');
}
if (strict) process.exit(1);
process.exit(0);