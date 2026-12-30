import test from 'node:test';
import assert from 'node:assert/strict';
import { dedupeCollection, mergeResources, sameRecord } from './dedupe.mjs';

const base = {
  id: 'res-1',
  name: 'Sunrise Food Pantry',
  category: 'Food Banks',
  address: '100 Main St, Melbourne, FL 32935',
  lat: 28.08,
  lng: -80.61,
  phone: '(321) 555-0100',
  website: 'https://example.org',
  serviceUrl: 'https://example.org/pantry',
  sourceUrl: 'https://example.org/source',
  description: 'Old description',
  hoursText: 'Call for hours',
  schedule: {},
  tags: ['food'],
  partnerType: 'Nonprofit',
  capacityStatus: 'Open & Ready',
  group: 'food',
  services: ['Food'],
  county: 'Brevard',
  city: 'Melbourne',
  state: 'FL',
  lastVerified: '2026-01-01',
  mobileOnly: false,
  sourceType: 'our-org',
  importedSource: 'manual',
  importDate: '2026-01-01',
};

test('sameRecord recognizes a phone/address match with a different ID', () => {
  assert.equal(
    sameRecord(
      base,
      { ...base, id: 'other-id', phone: '321-555-0100', address: '100 Main Street, Melbourne, FL 32935' }
    ),
    true
  );
});

test('sameRecord does not merge different organizations with a similar name', () => {
  assert.equal(
    sameRecord(base, {
      ...base,
      id: 'other-id',
      name: 'Sunrise Food Pantry II',
      address: '200 Main St, Melbourne, FL 32935',
      phone: '(321) 555-0199',
    }),
    false
  );
});

test('merge updates an existing duplicate instead of adding a second row', () => {
  const { resources, report } = mergeResources([base], [
    {
      ...base,
      id: '211:abc',
      sourceId: '211:abc',
      sourceName: 'Sunrise Food Pantry',
      description: 'Updated description',
      lastVerified: '2026-12-04',
      phone: '(321) 555-0100',
      address: '100 Main Street, Melbourne, FL 32935',
    },
  ]);

  assert.equal(report.added, 0);
  assert.equal(report.updated, 1);
  assert.equal(resources.length, 1);
  assert.equal(resources[0].id, 'res-1');
  assert.equal(resources[0].description, 'Updated description');
  assert.equal(resources[0].lastVerified, '2026-12-04');
  assert.deepEqual(resources[0].sourceIds, ['211:abc']);
});

test('merge flags duplicate incoming rows and adds each new resource once', () => {
  const incoming = [
    { ...base, id: 'new-1', sourceId: 'one', description: 'First' },
    { ...base, id: 'new-2', sourceId: 'two', description: 'Second', phone: '(321) 555-0100', address: '100 Main St, Melbourne, FL 32935' },
    { ...base, id: 'new-3', sourceId: 'one', description: 'Third' },
  ];

  const { resources, report } = mergeResources([], incoming);

  assert.equal(report.added, 1);
  assert.equal(report.duplicates, 2);
  assert.equal(resources.length, 1);
  assert.equal(resources[0].description, 'First');
});

test('merge reports a conflict instead of merging two programs in one building', () => {
  const existing = [
    { ...base, id: 'a', address: '100 Main St, Melbourne, FL 32935' },
    { ...base, id: 'b', address: '100 Main St, Melbourne, FL 32935' },
  ];

  const { report, resources } = mergeResources(existing, [
    { ...base, id: 'new', sourceId: 'new', phone: '(321) 555-0100', description: 'New program' },
  ]);

  assert.equal(report.conflicts, 1);
  assert.equal(report.updated, 0);
  assert.equal(resources.length, 2);
});

test('merge does not mutate the input collection', () => {
  const existing = structuredClone(base);
  const before = JSON.stringify(existing);

  mergeResources([existing], [
    { ...base, id: 'new', sourceId: 'new', phone: '(321) 555-0100', description: 'New' },
  ]);

  assert.equal(JSON.stringify(existing), before);
});

test('new records get deterministic, source-scoped IDs', () => {
  const incoming = [
    { ...base, id: '', sourceId: 'abc', name: 'Same Name', address: '100 Main St' },
    { ...base, id: '', sourceId: 'abc', name: 'Same Name', address: '100 Main St' },
  ];

  const first = mergeResources([], [incoming[0]]);
  const second = mergeResources([], [incoming[0]]);

  assert.equal(first.resources[0].id, second.resources[0].id);
  assert.equal(first.resources[0].id.startsWith('sync-'), true);
});

test('new records keep a source-provided ID when no prefix is requested', () => {
  const result = mergeResources([], [
    { ...base, id: 'svc-1', sourceId: 'svc-1' },
  ], { sourceLabel: 'hsda-file:211-sample.json', today: '2026-12-04' });

  assert.equal(result.resources[0].id, 'svc-1');
  assert.deepEqual(result.resources[0].sourceIds, ['svc-1']);
  assert.deepEqual(result.report.addedIds, ['svc-1']);
});

test('dedupeCollection removes true duplicates without merging co-located programs', () => {
  const church = {
    ...base,
    id: 'res-100',
    name: "Lutheran Church of the Resurrection",
    address: '525 Minutemen Causeway, Cocoa Beach, FL 32931',
    county: 'Brevard',
    city: 'Cocoa Beach',
    phone: '321-783-0852',
  };
  const pantry = {
    ...base,
    id: 'cand-findhelp-002',
    name: "Sari's Friends Food Pantry",
    address: church.address,
    county: 'Brevard',
    city: 'Cocoa Beach',
    phone: '321-783-0852',
  };

  const { resources, report } = dedupeCollection([church, pantry], {
    sourceLabel: 'test',
    today: '2026-12-04',
  });

  assert.equal(report.duplicates, 0);
  assert.equal(resources.length, 2);
});

test('dedupeCollection keeps the canonical row and both source IDs for a duplicate', () => {
  const original = {
    ...base,
    id: 'res-4',
    name: "St. Gabriel's Episcopal Church",
    address: '414 Pine St, Titusville, FL 32796',
    county: 'Brevard',
    city: 'Titusville',
    phone: '(321) 267-2545',
    lastVerified: '2026-01-01',
  };
  const duplicate = {
    ...base,
    id: 'res-gas-brev-5',
    name: "St. Gabriel's Episcopal Church — Neighbor to Neighbor",
    address: original.address,
    county: 'Brevard',
    city: 'Titusville',
    phone: original.phone,
    lastVerified: '2026-11-01',
    description: 'Neighbor to Neighbor program',
    eligibility: 'Residents of Brevard County',
    sourceIds: ['res-gas-brev-5', 'res-4'],
  };

  const { resources, report } = dedupeCollection([original, duplicate], {
    sourceLabel: 'test',
    today: '2026-12-04',
  });

  assert.equal(report.duplicates, 1);
  assert.equal(resources.length, 1);
  assert.deepEqual(resources[0].sourceIds, ['res-gas-brev-5', 'res-4']);
  assert.equal(resources[0].description, 'Neighbor to Neighbor program');
});

test('dedupeCollection does not merge different providers with generic addresses', () => {
  const debtOne = {
    ...base,
    id: 'debt-1',
    name: 'Debt Management Plan',
    address: 'Get Directions',
    county: 'Statewide',
    city: '',
    phone: '866-889-9347',
  };
  const debtTwo = {
    ...base,
    id: 'debt-2',
    name: 'Financial Counseling and Debt Management Services',
    address: 'Get Directions',
    county: 'Statewide',
    city: '',
    phone: '866-853-3709',
  };

  const { resources, report } = dedupeCollection([debtOne, debtTwo], {
    sourceLabel: 'test',
    today: '2026-12-04',
  });

  assert.equal(report.duplicates, 0);
  assert.equal(resources.length, 2);
});