import { classify } from '../sync/classify.mjs';
import { normalizeResource } from '../sync/dedupe.mjs';

const TODAY = () => new Date().toISOString().slice(0, 10);

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function first(value, fallback = '') {
  if (value === undefined || value === null || value === '') return fallback;
  if (Array.isArray(value)) return first(value[0], fallback);
  if (typeof value === 'object') return value.name || value.id || fallback;
  return String(value);
}

function unique(values) {
  return Array.from(new Set(values.filter((value) => typeof value === 'string' && value.trim())));
}

function locationText(location) {
  if (!location || typeof location !== 'object') return '';
  const lines = [
    location.addressLine1,
    location.addressLine2,
    location.addressLine3,
  ]
    .filter(Boolean)
    .join(', ');
  const cityState = [location.city, location.state].filter(Boolean).join(' ');
  return [lines, cityState, location.postalCode].filter(Boolean).join(', ');
}

function coordinates(location, organization) {
  const lat = Number(location?.latitude ?? organization?.latitude);
  const lng = Number(location?.longitude ?? organization?.longitude);
  if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng };
  // Phone-only/online records are kept at the Brevard centre point and marked
  // mobileOnly so they are never presented as walk-in destinations.
  return { lat: 28.68711, lng: -80.91919 };
}

function serviceResource(service, organization, location) {
  const name = first(service?.name || organization?.name, '211 Brevard resource');
  const description =
    first(service?.description) ||
    first(organization?.description) ||
    'Listed in the 211 Brevard Community Resource Database.';
  const topic = [
    first(service?.primaryTopic),
    first(service?.topics, ''),
    first(organization?.primaryTopic),
    first(organization?.topics, ''),
  ]
    .filter(Boolean)
    .join(' ');
  const { group, category } = classify(topic, description);

  const phone =
    first(service?.phone) ||
    first(location?.phone) ||
    first(organization?.phone);
  const website =
    first(service?.website) ||
    first(organization?.website) ||
    first(location?.website);
  const sourceUrl =
    first(service?.url) ||
    first(service?.website) ||
    first(organization?.url) ||
    first(organization?.website) ||
    first(location?.url) ||
    first(location?.website);
  const address = locationText(location) || first(organization?.address);
  const { lat, lng } = coordinates(location, organization);
  const county =
    first(location?.county) ||
    first(organization?.county) ||
    (locationText(address) ? 'Statewide' : '');
  const city = first(location?.city) || first(organization?.city);
  const state = first(location?.state) || first(organization?.state) || 'FL';
  const mobileOnly = !address && Boolean(phone);
  const lastVerified =
    first(service?.lastVerified) ||
    first(organization?.lastVerified) ||
    first(location?.lastVerified) ||
    TODAY();

  return {
    id: first(service?.id || location?.id || organization?.id),
    sourceId: first(service?.id || location?.id || organization?.id),
    sourceName: first(organization?.name, name),
    sourceUrl,
    sourceUpdatedAt: lastVerified,
    name,
    category,
    address,
    lat,
    lng,
    phone,
    website,
    serviceUrl: sourceUrl,
    description,
    hoursText: first(service?.hours) || 'Call for hours',
    schedule: {},
    tags: unique([
      topic,
      first(service?.keywords, ''),
      ...(Array.isArray(service?.keywords) ? service.keywords : []),
      ...(Array.isArray(organization?.topics) ? organization.topics.map((topicItem) => first(topicItem?.name || topicItem)) : []),
    ]),
    partnerType: '211 Brevard',
    capacityStatus: 'Call for availability',
    group,
    services: [],
    county: county || 'Statewide',
    city,
    state,
    lastVerified,
    mobileOnly,
    eligibility: first(service?.eligibility) || first(organization?.eligibility),
    documents: first(service?.requiredDocuments) || first(organization?.requiredDocuments),
    languages: Array.isArray(service?.languages)
      ? service.languages
      : Array.isArray(organization?.languages)
        ? organization.languages
        : [],
    accessibility: first(service?.accessibility) || first(location?.accessibility),
    cost: first(service?.cost) || first(organization?.cost),
    coverage: first(service?.audience) || first(organization?.audience),
    provider: first(organization?.name, name),
    sourceType: 'hsda',
    contactMethod: first(service?.contactUrl) ? 'Online' : 'Call',
    notes: '',
    importedSource: 'Connect211 HSDA',
    importDate: TODAY(),
  };
}

export function payloadToResources(payload) {
  const skipped = [];
  const push = (resources) => {
    for (const resource of resources) {
      const normalized = normalizeResource(resource);
      if (normalized) resources[resources.indexOf(resource)] = normalized;
      else skipped.push(resource);
    }
    return resources;
  };

  if (Array.isArray(payload)) return { resources: push(payload.map((row) => ({ ...row, sourceType: row.sourceType || 'hsda' }))), skipped };
  if (Array.isArray(payload.resources)) return { resources: push(payload.resources), skipped };
  if (Array.isArray(payload.data)) return { resources: push(payload.data), skipped };

  const package_ = payload.ResourcePackage || payload;
  const organizations = asArray(package_.Organization || package_.organizations);
  const services = asArray(package_.Service || package_.services);
  const locations = asArray(package_.Location || package_.locations);

  if (!organizations.length && !services.length && !locations.length) {
    return { resources: [], skipped: [payload] };
  }

  const organizationById = new Map(organizations.map((org) => [String(org.id), org]));
  const locationById = new Map(locations.map((location) => [String(location.id), location]));

  const locationsForOrganization = (organizationId) =>
    locations.filter((location) => String(location.organizationId || location.organization_id) === String(organizationId));

  const resources = [];

  if (services.length) {
    for (const service of services) {
      const organizationId =
        service.organizationId ||
        service.organization_id ||
        service.organization?.id;
      const organization = organizationById.get(String(organizationId)) || service.organization || {};
      const locationId =
        service.locationId ||
        service.location_id ||
        service.location?.id;
      const location = locationById.get(String(locationId)) || service.location || locationsForOrganization(organizationId)[0];
      const mapped = serviceResource(service, organization, location);
      if (mapped) resources.push(mapped);
    }
  } else {
    for (const organization of organizations) {
      const organizationLocations = locationsForOrganization(organization.id);
      if (!organizationLocations.length) {
        const mapped = serviceResource({}, organization, undefined);
        if (mapped) resources.push(mapped);
      } else {
        for (const location of organizationLocations) {
          const mapped = serviceResource({}, organization, location);
          if (mapped) resources.push(mapped);
        }
      }
    }
  }

  return { resources: push(resources), skipped };
}

/**
 * Fetch a Connect211 HSDA replication feed.
 *
 * Connect211 issues directory-scoped credentials; this adapter intentionally
 * does not guess endpoints or bypass the operator's access rules. Set
 * CONNECT211_HSDA_BASE_URL and CONNECT211_HSDA_ENDPOINT to the URLs in the
 * integration docs, plus CONNECT211_API_KEY and (if required)
 * CONNECT211_DIRECTORY.
 */
export async function fetchConnect211Hsda({
  baseUrl = process.env.CONNECT211_HSDA_BASE_URL || '',
  endpoint = process.env.CONNECT211_HSDA_ENDPOINT || '/hsda/resources',
  apiKey = process.env.CONNECT211_API_KEY || '',
  directory = process.env.CONNECT211_DIRECTORY || '',
  fetchImpl = globalThis.fetch,
} = {}) {
  if (!baseUrl) {
    throw new Error(
      'Connect211 access is required: set CONNECT211_HSDA_BASE_URL and CONNECT211_HSDA_ENDPOINT from the directory operator. See docs/resource-sync.md.'
    );
  }

  const url = new URL(endpoint, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
  if (directory) url.searchParams.set('directory', directory);

  const headers = { accept: 'application/json' };
  if (apiKey) headers.authorization = `Bearer ${apiKey}`;

  const response = await fetchImpl(url, { headers });
  if (!response.ok) {
    throw new Error(
      `Connect211 HSDA request failed: ${response.status} ${response.statusText}. Check the endpoint and directory scope.`
    );
  }

  const payload = await response.json();
  return payloadToResources(payload);
}