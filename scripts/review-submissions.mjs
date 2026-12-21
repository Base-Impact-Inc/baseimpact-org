#!/usr/bin/env node
/**
 * Review pending help requests and provider resource submissions.
 *
 * Usage:
 *   node scripts/review-submissions.mjs
 *   node scripts/review-submissions.mjs --json
 *   node scripts/review-submissions.mjs --mark help_requests 12
 *   node scripts/review-submissions.mjs --mark resource_submissions 7 --by "Douglas PC"
 *
 * This script only reads the review queue and updates review status. It does NOT
 * insert anything into the public `resources` table. A reviewed provider submission
 * still needs to be added to the directory through the normal data-entry process.
 *
 * Requires wrangler login and remote access to the `baseimpact-verify` D1 database.
 */

import { execFileSync } from 'node:child_process';

const DB = 'baseimpact-verify';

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

const args = process.argv.slice(2);
const wantJson = args.includes('--json');
const markIndex = args.indexOf('--mark');

if (markIndex !== -1) {
  const table = args[markIndex + 1];
  const id = args[markIndex + 2];
  const byIndex = args.indexOf('--by');
  const by = byIndex !== -1 ? args[byIndex + 1] : 'staff';

  if (!['help_requests', 'resource_submissions'].includes(table) || !id) {
    console.error('Usage: --mark <help_requests|resource_submissions> <id> [--by "name"]');
    process.exit(2);
  }

  const escapedBy = by.replace(/'/g, "''");
  sql(
    `UPDATE ${table} SET status = 'reviewed', reviewed_at = datetime('now'), reviewed_by = '${escapedBy}' WHERE id = ${Number(id)};`
  );
  console.log(`Marked ${table} id=${id} as reviewed.`);
  process.exit(0);
}

const help = rows(
  `SELECT id, name, contact, need_type, situation, created_at, status
   FROM help_requests
   WHERE status = 'new'
   ORDER BY created_at ASC, id ASC;`
);

const submissions = rows(
  `SELECT id, organization, contact_name, email, service_type, program_name, description,
          hours_text, address, city, state, zip, status, created_at
   FROM resource_submissions
   WHERE status = 'pending'
   ORDER BY created_at ASC, id ASC;`
);

if (wantJson) {
  console.log(JSON.stringify({ help_requests: help, resource_submissions: submissions }, null, 2));
  process.exit(0);
}

console.log(`Pending help requests: ${help.length}`);
for (const row of help) {
  console.log(`  #${row.id} [${row.need_type}] ${row.name} <${row.contact}> — ${row.created_at}`);
  if (row.situation) console.log(`    ${String(row.situation).replace(/\n/g, ' ')}`);
}

console.log(`\nPending provider submissions: ${submissions.length}`);
for (const row of submissions) {
  console.log(
    `  #${row.id} [${row.service_type}] ${row.organization}${row.program_name ? ` — ${row.program_name}` : ''}`
  );
  console.log(
    `    ${row.address ? `${row.address}, ${row.city || ''} ${row.state || ''} ${row.zip || ''}` : 'Mobile / address TBD'} · ${row.email}`
  );
}

console.log(
  '\nReview with: node scripts/review-submissions.mjs --mark <table> <id> [--by "name"]'
);
console.log('Then add the approved listing to the directory through the normal data-entry process.');