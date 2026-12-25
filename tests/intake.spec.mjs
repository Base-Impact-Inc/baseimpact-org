import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';

const BASE = process.env.BASE_URL ?? 'https://baseimpact.org';
const DB = 'baseimpact-verify';

function d1(sql) {
  const parsed = JSON.parse(
    execFileSync('npx', ['wrangler', 'd1', 'execute', DB, '--remote', '--json', '--command', sql], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  );
  return parsed?.[0]?.results ?? [];
}

test('help request without Turnstile secret is accepted, pending, not published, and reviewable', async ({
  request,
}) => {
  const name = `TDD Help ${Date.now()}`;
  try {
    const res = await request.post(`${BASE}/api/help-request`, {
      data: {
        name,
        contact: 'tdd-help@example.com',
        need_type: 'food',
        situation: 'TDD fallback test',
      },
      headers: { accept: 'application/json' },
    });

    expect(res.status()).toBe(200);
    expect((await res.json()).ok).toBe(true);

    const rows = d1(`SELECT id, status FROM help_requests WHERE name = '${name}';`);
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe('new');

    // Help requests never publish to the public directory.
    const directory = await request.get(`${BASE}/directory`);
    expect((await directory.text()).toLowerCase()).not.toContain(name.toLowerCase());

    // The review script must surface the pending row.
    const review = execFileSync('node', ['scripts/review-submissions.mjs'], {
      cwd: process.cwd(),
      encoding: 'utf8',
    });
    expect(review).toContain(name);
  } finally {
    d1(`DELETE FROM help_requests WHERE name = '${name}';`);
  }
});

test('resource registration without Turnstile secret is pending, not published, and reviewable', async ({
  request,
}) => {
  const organization = `TDD Provider ${Date.now()}`;
  try {
    const res = await request.post(`${BASE}/api/resource-registration`, {
      data: {
        organization,
        contact_name: 'TDD Contact',
        email: 'tdd-provider@example.com',
        phone: '321-555-0100',
        website: 'https://example.com',
        service_type: 'food',
        program_name: 'TDD Test Program',
        description: 'TDD fallback test listing.',
        eligibility: 'None',
        documents: 'None',
        hours_text: 'Always',
        address: '1 Test St',
        city: 'Palm Bay',
        state: 'FL',
        zip: '32960',
        county: 'Brevard',
        services: '["food"]',
        languages: '["English"]',
        accessibility: 'None',
        notes: 'TDD test submission',
      },
      headers: { accept: 'application/json' },
    });

    expect(res.status()).toBe(201);
    expect((await res.json()).status).toBe('pending');

    const rows = d1(
      `SELECT id, status FROM resource_submissions WHERE organization = '${organization}';`
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe('pending');

    // Pending submissions are not inserted into the public resources table.
    const directory = await request.get(`${BASE}/directory`);
    expect((await directory.text()).toLowerCase()).not.toContain(organization.toLowerCase());

    const review = execFileSync('node', ['scripts/review-submissions.mjs'], {
      cwd: process.cwd(),
      encoding: 'utf8',
    });
    expect(review).toContain(organization);
  } finally {
    d1(`DELETE FROM resource_submissions WHERE organization = '${organization}';`);
  }
});