import test from 'node:test';
import assert from 'node:assert/strict';
import { payloadToResources, fetchConnect211Hsda } from './connect211-hsda.mjs';
import { fetchBaseImpactFeed } from './baseimpact-feed.mjs';

const fixture = {
  Organization: [
    {
      id: 'org-1',
      name: 'Example Community Pantry',
      description: 'A food pantry in Melbourne.',
      website: 'https://example.org',
      phone: '(321) 555-0100',
      address: '100 Main St, Melbourne, FL 32935',
      latitude: 28.08,
      longitude: -80.61,
      primaryTopic: 'Food',
    },
  ],
  Location: [
    {
      id: 'loc-1',
      organizationId: 'org-1',
      name: 'Example Community Pantry',
      addressLine1: '100 Main St',
      city: 'Melbourne',
      state: 'FL',
      postalCode: '32935',
      county: 'Brevard',
      latitude: 28.08,
      longitude: -80.61,
      phone: '(321) 555-0100',
    },
  ],
  Service: [
    {
      id: 'svc-1',
      organizationId: 'org-1',
      locationId: 'loc-1',
      name: 'Weekly Food Pantry',
      description: 'Free groceries for families in need.',
      primaryTopic: 'Food Pantry',
      hours: 'Tuesday 9:00 AM - 12:00 PM',
      eligibility: 'Open to individuals and families',
      languages: ['English'],
      url: 'https://example.org/pantry',
      lastVerified: '2026-12-04',
    },
  ],
};

test('HSDA package maps a service to a normalized resource', () => {
  const { resources, skipped } = payloadToResources(fixture);

  assert.equal(skipped.length, 0);
  assert.equal(resources.length, 1);
  assert.equal(resources[0].name, 'Weekly Food Pantry');
  assert.equal(resources[0].group, 'food');
  assert.equal(resources[0].county, 'Brevard');
  assert.equal(resources[0].phone, '(321) 555-0100');
  assert.equal(resources[0].sourceId, 'svc-1');
  assert.equal(resources[0].lastVerified, '2026-12-04');
});

test('HSDA fetch requires a configured base URL', async () => {
  await assert.rejects(
    () => fetchConnect211Hsda({ baseUrl: '', fetchImpl: async () => { throw new Error('should not fetch'); } }),
    /Connect211 access is required/
  );
});

test('BaseImpact feed adapter reads a JSON array', async () => {
  const resources = await fetchBaseImpactFeed({
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => [
        {
          id: 'res-1',
          name: 'Example Pantry',
          category: 'Food Banks',
          address: '100 Main St, Melbourne, FL 32935',
          lat: 28.08,
          lng: -80.61,
          phone: '(321) 555-0100',
          description: 'Food',
          hoursText: 'Call for hours',
          schedule: {},
          tags: ['food'],
          partnerType: 'Nonprofit',
          capacityStatus: 'Open & Ready',
          group: 'food',
          services: ['Food'],
          county: 'Brevard',
          city: 'Melbourne',
          lastVerified: '2026-12-04',
          sourceUrl: 'https://example.org/source',
        },
      ],
    }),
  });

  assert.equal(resources.length, 1);
  assert.equal(resources[0].name, 'Example Pantry');
  assert.equal(resources[0].sourceId, 'res-1');
});