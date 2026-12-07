/**
 * Deterministic resource identity and merge rules.
 *
 * The directory gets records from several places (reviewed listings, the 211
 * database via Connect211, findhelp.org, and the BaseImpact feed). The same
 * organization can arrive with different IDs, different capitalization, a suite
 * number added, or a different phone format. This module decides when two
 * records are the same resource and how to merge them without silently
 * overwriting one source with another.
 *
 * The rules deliberately fail closed: if two records look similar but could be
 * different programs (two food pantries at the same address, for example), the
 * merge report flags a conflict for a human instead of guessing.
 */

export const STOPWORDS = new Set([
  'the',
  'and',
  'of',
  'for',
  'inc',
  'llc',
  'corp',
  'corporation',
  'company',
  'co',
  'nonprofit',
  'organization',
  'association',
]);

export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function normalizeAddress(value) {
  return normalizeText(value);
}

export function addressCore(value) {
  return normalizeText(value)
    .replace(
      /\b(suite|ste|unit|apt|apartment|floor|fl|building|bldg|#)\.?\s*[a-z0-9-]+/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizePhone(value) {
  const digits = String(value ?? '').replace(/[^\d]/g, '');
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1);
  if (digits.length === 10) return digits;
  return digits;
}

export function validPhone(value) {
  const digits = normalizePhone(value);
  return digits.length === 10;
}

export function tokenize(value) {
  return new Set(
    normalizeText(value)
      .split(' ')
      .filter((token) => token.length > 2 && !STOPWORDS.has(token))
  );
}

export function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const token of a) if (b.has(token)) intersection += 1;
  const union = new Set([...a, ...b]).size;
  return union ? intersection / union : 0;
}

export function nameSimilarity(a, b) {
  const left = normalizeText(a);
  const right = normalizeText(b);
  if (!left || !right) return 0;
  if (left === right) return 1;
  if (left.includes(right) || right.includes(left)) {
    const shorter = Math.min(left.length, right.length);
    return shorter > 12 ? 0.88 : 0.95;
  }
  return jaccard(tokenize(left), tokenize(right));
}

export function addressSimilarity(a, b) {
  const left = addressCore(a);
  const right = addressCore(b);
  if (!left || !right) return 0;
  if (left === right) return 1;
  if (left.includes(right) || right.includes(left)) return 0.92;
  return jaccard(tokenize(left), tokenize(right));
}

export function sameCity(a, b) {
  const left = normalizeText(a);
  const right = normalizeText(b);
  return Boolean(left && right && left === right);
}

/**
 * Conservative "same resource" test. Source IDs win. Then phone + street.
 * Names alone are not enough: two different pantries can share a city and a
 * similar name. Address is the tie-breaker.
 */
export function sameRecord(a, b) {
  if (!a || !b) return false;

  if (a.sourceId && b.sourceId && a.sourceId === b.sourceId) return true;

  const phoneA = validPhone(a.phone) ? normalizePhone(a.phone) : '';
  const phoneB = validPhone(b.phone) ? normalizePhone(b.phone) : '';
  const addressA = addressCore(a.address);
  const addressB = addressCore(b.address);
  const cityA = a.city || '';
  const cityB = b.city || '';

  const sameAddress = addressA && addressB && addressA === addressB;
  const nameScore = nameSimilarity(a.name, b.name);

  // A shared address/phone can host several distinct programs (a church and
  // its food pantry, for example). Only treat rows as duplicates when they
  // describe the same program intent; co-located programs stay separate.
  if (sameGroup(a, b) && phoneA && phoneB && phoneA === phoneB && sameAddress && nameScore >= 0.75) return true;
  if (sameGroup(a, b) && phoneA && phoneB && phoneA === phoneB && sameCity(cityA, cityB) && nameScore >= 0.8) {
    return true;
  }
  if (
    sameGroup(a, b) &&
    sameAddress &&
    !isGenericAddress(a.address) &&
    !isGenericAddress(b.address) &&
    sameCity(cityA, cityB) &&
    nameScore >= 0.86
  ) {
    return true;
  }
  if (
    sameGroup(a, b) &&
    sameAddress &&
    !isGenericAddress(a.address) &&
    !isGenericAddress(b.address) &&
    nameScore >= 0.93
  ) {
    return true;
  }
  if (
    sameGroup(a, b) &&
    nameScore >= 0.96 &&
    sameCity(cityA, cityB) &&
    !isGenericAddress(a.address) &&
    !isGenericAddress(b.address) &&
    addressSimilarity(a.address, b.address) >= 0.6
  ) {
    return true;
  }

  return false;
}

function sameGroup(a, b) {
  const groupA = normalizeText(a.group || a.category);
  const groupB = normalizeText(b.group || b.category);
  if (!groupA || !groupB) return true;
  return groupA === groupB || groupA.includes(groupB) || groupB.includes(groupA);
}

function isGenericAddress(value) {
  const core = normalizeText(addressCore(value));
  if (!core) return true;
  if (
    core === 'address unavailable' ||
    core === 'get directions' ||
    core === 'statewide' ||
    core === 'national' ||
    core === 'online' ||
    core === 'mobile'
  ) {
    return true;
  }
  return core.startsWith('statewide') && core.length < 40;
}

export function makeId(source, externalId, name, address) {
  const seed = externalId
    ? `${source}:${externalId}`
    : `${source}:${normalizeText(name)}:${normalizeAddress(address)}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `sync-${normalizeText(source).replace(/\s+/g, '-').slice(0, 24)}-${(
    hash >>> 0
  ).toString(36)}`;
}

function cleanString(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim();
}

function normalizeIncoming(value) {
  if (!value || typeof value !== 'object') return null;

  const name = cleanString(value.name);
  const address = cleanString(value.address);
  if (!name || !address) return null;

  const lat = Number(value.lat);
  const lng = Number(value.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const group = cleanString(value.group) || 'basics';
  const category = cleanString(value.category) || 'Charity Free Services';

  return {
    id: cleanString(value.id),
    sourceId: cleanString(value.sourceId) || cleanString(value.externalId) || cleanString(value.id),
    sourceIds: Array.isArray(value.sourceIds)
      ? value.sourceIds.map(String)
      : cleanString(value.sourceId) || cleanString(value.externalId) || cleanString(value.id)
        ? [
            cleanString(value.sourceId) ||
              cleanString(value.externalId) ||
              cleanString(value.id),
          ]
        : [],
    sourceName: cleanString(value.sourceName) || cleanString(value.provider) || name,
    sourceUrl: cleanString(value.sourceUrl) || cleanString(value.source_url),
    sourceUpdatedAt: cleanString(value.sourceUpdatedAt) || cleanString(value.updatedAt),
    name,
    category,
    address,
    lat,
    lng,
    phone: cleanString(value.phone),
    website: cleanString(value.website),
    serviceUrl: cleanString(value.serviceUrl) || cleanString(value.service_url),
    description: cleanString(value.description),
    hoursText: cleanString(value.hoursText) || cleanString(value.hours_text) || 'Call for hours',
    schedule:
      value.schedule && typeof value.schedule === 'object'
        ? value.schedule
        : value.schedule_text
          ? JSON.parse(value.schedule_text)
          : {},
    tags: Array.isArray(value.tags) ? value.tags.map(String) : cleanString(value.tags) ? [cleanString(value.tags)] : [],
    partnerType: cleanString(value.partnerType) || cleanString(value.partner_type) || 'Community partner',
    capacityStatus: cleanString(value.capacityStatus) || cleanString(value.capacity_status) || 'Call for availability',
    group,
    services: Array.isArray(value.services) ? value.services.map(String) : [],
    county: cleanString(value.county) || 'Statewide',
    city: cleanString(value.city),
    state: cleanString(value.state) || 'FL',
    lastVerified: cleanString(value.lastVerified) || cleanString(value.last_verified) || '',
    mobileOnly: Boolean(value.mobileOnly ?? value.mobile_only),
    eligibility: cleanString(value.eligibility),
    documents: cleanString(value.documents),
    languages: Array.isArray(value.languages) ? value.languages.map(String) : [],
    accessibility: cleanString(value.accessibility),
    cost: cleanString(value.cost),
    coverage: cleanString(value.coverage) || cleanString(value.coverage_area),
    provider: cleanString(value.provider),
    sourceType: cleanString(value.sourceType) || cleanString(value.source_type) || 'third-party',
    contactMethod: cleanString(value.contactMethod) || cleanString(value.contact_method),
    notes: cleanString(value.notes),
    importedSource: cleanString(value.importedSource) || cleanString(value.imported_source),
    importDate: cleanString(value.importDate) || cleanString(value.import_date),
  };
}

const UPDATABLE_FIELDS = [
  'name',
  'category',
  'address',
  'lat',
  'lng',
  'phone',
  'website',
  'serviceUrl',
  'sourceUrl',
  'description',
  'hoursText',
  'schedule',
  'tags',
  'partnerType',
  'capacityStatus',
  'group',
  'services',
  'county',
  'city',
  'state',
  'eligibility',
  'documents',
  'languages',
  'accessibility',
  'cost',
  'coverage',
  'provider',
  'sourceType',
  'contactMethod',
  'ageGroups',
  'disabilitySupported',
  'incomeEligibility',
  'insuranceAccepted',
  'immigrationStatus',
  'mentalHealthSupport',
  'notes',
  'mobileOnly',
  'importedSource',
  'importDate',
];

function mergeRecord(existing, incoming, today, sourceLabel) {
  const merged = { ...existing };

  for (const field of UPDATABLE_FIELDS) {
    const value = incoming[field];
    if (value === undefined || value === null) continue;
    if (field === 'lastVerified' && existing.lastVerified && incoming.lastVerified) {
      if (String(incoming.lastVerified) < String(existing.lastVerified)) continue;
    }
    if (field === 'importDate') continue;
    merged[field] = value;
  }

  // Keep the canonical row's identity; provenance is additive.
  merged.id = existing.id;
  merged.lastVerified = incoming.lastVerified || existing.lastVerified || today;
  merged.importDate = today;
  merged.importedSource =
    [existing.importedSource, incoming.importedSource, sourceLabel]
      .filter(Boolean)
      .filter((value, index, all) => all.indexOf(value) === index)
      .join('; ');

  // Preserve any source identifiers the existing row already carries.
  const incomingIds = Array.from(
    new Set([...(incoming.sourceIds || []), incoming.sourceId].filter(Boolean))
  );
  if (incomingIds.length) {
    merged.sourceId = merged.sourceId || incomingIds[0];
    merged.sourceIds = Array.from(new Set([...(existing.sourceIds || []), ...incomingIds]));
  }

  return merged;
}

function newRecord(incoming, sourceLabel, today, idPrefix, preserveId = false) {
  const incomingId = cleanString(incoming.id);
  let id;
  if (preserveId && incomingId) {
    id = incomingId;
  } else if (incomingId && !idPrefix) {
    id = incomingId;
  } else {
    id = makeId(sourceLabel, incoming.sourceId, incoming.name, incoming.address);
  }

  return {
    id,
    sourceId: incoming.sourceId || undefined,
    name: incoming.name,
    category: incoming.category,
    address: incoming.address,
    lat: incoming.lat,
    lng: incoming.lng,
    phone: incoming.phone,
    website: incoming.website || undefined,
    serviceUrl: incoming.serviceUrl || undefined,
    sourceUrl: incoming.sourceUrl || undefined,
    description: incoming.description,
    hoursText: incoming.hoursText,
    schedule: incoming.schedule || {},
    tags: incoming.tags || [],
    partnerType: incoming.partnerType,
    capacityStatus: incoming.capacityStatus,
    group: incoming.group,
    services: incoming.services || [],
    county: incoming.county,
    city: incoming.city,
    state: incoming.state,
    lastVerified: incoming.lastVerified || today,
    mobileOnly: Boolean(incoming.mobileOnly),
    eligibility: incoming.eligibility,
    documents: incoming.documents,
    languages: incoming.languages,
    accessibility: incoming.accessibility,
    cost: incoming.cost,
    coverage: incoming.coverage,
    provider: incoming.provider,
    sourceType: incoming.sourceType,
    contactMethod: incoming.contactMethod,
    notes: incoming.notes,
    importedSource: incoming.importedSource || sourceLabel,
    importDate: today,
    sourceIds:
      incoming.sourceIds?.length
        ? incoming.sourceIds
        : incoming.sourceId
          ? [incoming.sourceId]
          : [],
  };
}

function indexRecord(record, maps) {
  if (record.sourceId) maps.byExternalId.set(record.sourceId, record);
  for (const id of record.sourceIds || []) maps.byExternalId.set(id, record);

  const phone = validPhone(record.phone) ? normalizePhone(record.phone) : '';
  if (phone && addressCore(record.address)) {
    pushMap(maps.byPhoneAddress, `${phone}|${addressCore(record.address)}`, record);
  }

  const city = normalizeText(record.city);
  if (normalizeText(record.name) && city) {
    pushMap(maps.byNameCity, `${normalizeText(record.name)}|${city}`, record);
  }
}

function pushMap(map, key, record) {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(record);
}

function rebuildMaps(records, maps) {
  maps.byExternalId.clear();
  maps.byPhoneAddress.clear();
  maps.byNameCity.clear();
  records.forEach((record) => indexRecord(record, maps));
}

function replaceRecord(oldRecord, newRecord, maps) {
  const index = maps.records.indexOf(oldRecord);
  if (index !== -1) maps.records[index] = newRecord;
  rebuildMaps(maps.records, maps);
}

function candidatesFor(incoming, maps) {
  const candidates = new Set();

  if (incoming.sourceId && maps.byExternalId.has(incoming.sourceId)) {
    candidates.add(maps.byExternalId.get(incoming.sourceId));
  }

  const phone = validPhone(incoming.phone) ? normalizePhone(incoming.phone) : '';
  const core = addressCore(incoming.address);
  if (phone && core) {
    for (const record of maps.byPhoneAddress.get(`${phone}|${core}`) || []) candidates.add(record);
  }

  const city = normalizeText(incoming.city);
  if (normalizeText(incoming.name) && city) {
    for (const record of maps.byNameCity.get(`${normalizeText(incoming.name)}|${city}`) || []) {
      candidates.add(record);
    }
  }

  return Array.from(candidates).filter((record) => sameRecord(record, incoming));
}

/**
 * Merge incoming records into the existing collection.
 *
 * @param {Array} existing Current directory records (not mutated).
 * @param {Array} incoming Records from a source.
 * @param {{sourceLabel?: string, today?: string, idPrefix?: string}} options
 * @returns {{resources: Array, report: object}}
 */
export function mergeResources(existing, incoming, options = {}) {
  const sourceLabel = options.sourceLabel || 'import';
  const today = options.today || new Date().toISOString().slice(0, 10);
  const idPrefix = options.idPrefix || '';
  const preserveIds = Boolean(options.preserveIds);

  const records = Array.isArray(existing) ? structuredClone(existing) : [];
  const maps = {
    records,
    byExternalId: new Map(),
    byPhoneAddress: new Map(),
    byNameCity: new Map(),
  };
  records.forEach((record) => indexRecord(record, maps));

  const createdIds = new Set();
  const addedIds = [];
  const updatedIds = [];
  const conflictDetails = [];
  const errors = [];
  let duplicates = 0;

  for (const raw of Array.isArray(incoming) ? incoming : []) {
    const incomingRecord = normalizeIncoming(raw);
    if (!incomingRecord) {
      errors.push({ reason: 'missing-name-or-address-or-coordinates', record: raw });
      continue;
    }

    const matches = candidatesFor(incomingRecord, maps);
    const existingMatches = matches.filter((record) => !createdIds.has(record.id));
    const duplicateMatches = matches.filter((record) => createdIds.has(record.id));

    if (existingMatches.length > 1) {
      conflictDetails.push({
        name: incomingRecord.name,
        sourceId: incomingRecord.sourceId,
        reason: 'multiple-matching-records',
        candidates: matches.map((record) => ({ id: record.id, name: record.name, address: record.address })),
      });
      continue;
    }

    if (existingMatches.length === 1) {
      const target = existingMatches[0];
      const merged = mergeRecord(target, incomingRecord, today, sourceLabel);
      replaceRecord(target, merged, maps);
      duplicates += duplicateMatches.length;
      updatedIds.push(target.id);
      continue;
    }

    if (matches.length > 0) {
      duplicates += matches.length;
      continue;
    }

    const created = newRecord(incomingRecord, sourceLabel, today, idPrefix, preserveIds);
    records.push(created);
    indexRecord(created, maps);
    createdIds.add(created.id);
    addedIds.push(created.id);
  }

  return {
    resources: records,
    report: {
      generatedAt: new Date().toISOString(),
      sourceLabel,
      today,
      input: { existing: Array.isArray(existing) ? existing.length : 0, incoming: Array.isArray(incoming) ? incoming.length : 0 },
      added: addedIds.length,
      updated: updatedIds.length,
      duplicates,
      conflicts: conflictDetails.length,
      conflictDetails,
      errors: errors.length,
      addedIds,
      updatedIds,
      errors,
    },
  };
}

function completeness(record) {
  const weighted = {
    name: 4,
    address: 4,
    phone: 2,
    description: 3,
    eligibility: 2,
    documents: 2,
    languages: 1,
    accessibility: 1,
    cost: 1,
    coverage: 1,
    provider: 1,
    sourceUrl: 3,
    serviceUrl: 2,
    website: 1,
    tags: 1,
    services: 1,
  };
  let score = 0;
  for (const [field, weight] of Object.entries(weighted)) {
    const value = record[field];
    if (Array.isArray(value)) {
      if (value.length) score += weight;
    } else if (value && String(value).trim()) {
      score += weight;
    }
  }
  return score;
}

export function dedupeCollection(records, options = {}) {
  const today = options.today || new Date().toISOString().slice(0, 10);
  const sorted = [...(Array.isArray(records) ? records : [])].sort(
    (a, b) => completeness(b) - completeness(a)
  );

  const result = mergeResources([], sorted, {
    sourceLabel: options.sourceLabel || 'existing-dedupe',
    today,
    idPrefix: '',
    preserveIds: true,
  });

  const keptIds = new Set(result.resources.map((record) => record.id));
  const removedIds = sorted.filter((record) => !keptIds.has(record.id)).map((record) => record.id);
  const label = options.sourceLabel || 'existing-dedupe';
  const resources = result.resources.map((record) => {
    if (!record.importedSource) return record;
    const cleaned = record.importedSource
      .split('; ')
      .filter((part) => part && part !== label)
      .join('; ');
    return cleaned ? { ...record, importedSource: cleaned } : { ...record, importedSource: undefined };
  });

  return {
    resources,
    report: {
      generatedAt: result.report.generatedAt,
      sourceLabel: options.sourceLabel || 'existing-dedupe',
      today,
      input: { existing: sorted.length, incoming: sorted.length },
      added: 0,
      updated: 0,
      duplicates: removedIds.length,
      conflicts: result.report.conflicts,
      conflictDetails: result.report.conflictDetails,
      errors: result.report.errors,
      addedIds: [],
      updatedIds: [],
      removedIds,
    },
  };
}

export function summarize(report) {
  return {
    added: report.added,
    updated: report.updated,
    duplicates: report.duplicates,
    conflicts: report.conflicts,
    errors: report.errors,
    total: (report.input?.existing ?? 0) + report.added,
  };
}

export { normalizeIncoming as normalizeResource };