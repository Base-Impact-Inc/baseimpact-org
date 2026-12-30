// /api/resources — directory resources from D1.
//
// Astro API route rather than a Pages Function, because this site deploys as a
// Cloudflare Worker via `wrangler deploy`; `functions/` is not routed there.
// The old functions/api/resources.ts returned 404 in production and preview.

import type { APIRoute } from 'astro';

import { env } from 'cloudflare:workers';

type CfEnv = {
  baseimpact_verify?: D1Database;
};

interface ApiResource {
  id: string;
  name: string;
  category: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  website?: string;
  serviceUrl?: string;
  sourceUrl?: string;
  description: string;
  hoursText: string;
  schedule: unknown;
  tags: string[];
  partnerType: string;
  capacityStatus: string;
  group: string;
  services: string[];
  county: string;
  lastVerified?: string;
  mobileOnly: boolean;
  eligibility?: string;
  documents?: string;
  languages: string[];
  accessibility?: string;
  distanceMiles?: number;
}

function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return Math.round((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10) / 10;
}

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const cf = env as unknown as CfEnv;
  const url = new URL(request.url);
  const county = url.searchParams.get('county');
  const group = url.searchParams.get('group');
  const q = (url.searchParams.get('q') || '').trim().toLowerCase();
  const lat = parseFloat(url.searchParams.get('lat') || '');
  const lng = parseFloat(url.searchParams.get('lng') || '');
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);
  const radius = parseFloat(url.searchParams.get('radius') || '') || 0;
  const limit = Math.min(parseInt(url.searchParams.get('limit') || '500', 10) || 500, 1000);

  let sql = 'SELECT * FROM resources';
  const binds: string[] = [];
  const conditions: string[] = [];
  if (county) {
    conditions.push('county = ?');
    binds.push(county);
  }
  if (group && group !== 'all') {
    conditions.push('help_group = ?');
    binds.push(group);
  }
  if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');

  try {
    const stmt = cf.baseimpact_verify!.prepare(sql);
    const result = binds.length ? await stmt.bind(...binds).all() : await stmt.all();

    let resources: ApiResource[] = (result.results || []).map((row: any) => {
      const item: ApiResource = {
        id: row.id,
        name: row.name,
        category: row.category,
        address: row.address,
        lat: row.lat,
        lng: row.lng,
        phone: row.phone,
        website: row.website || undefined,
        serviceUrl: row.service_url || undefined,
        sourceUrl: row.source_url || undefined,
        description: row.description,
        hoursText: row.hours_text,
        schedule: JSON.parse(row.schedule || '{}'),
        tags: JSON.parse(row.tags || '[]'),
        partnerType: row.partner_type,
        capacityStatus: row.capacity_status,
        group: row.help_group,
        services: JSON.parse(row.services || '[]'),
        county: row.county,
        lastVerified: row.last_verified || undefined,
        mobileOnly: row.mobile_only === 1,
        eligibility: row.eligibility || undefined,
        documents: row.documents || undefined,
        languages: JSON.parse(row.languages || '[]'),
        accessibility: row.accessibility || undefined,
      };
      if (hasCoords) item.distanceMiles = haversineMiles(lat, lng, item.lat, item.lng);
      return item;
    });

    if (hasCoords) {
      resources = resources
        .filter((r) => r.mobileOnly || radius <= 0 || (r.distanceMiles ?? Infinity) <= radius)
        .sort((a, b) => (a.distanceMiles ?? 0) - (b.distanceMiles ?? 0));
    }

    if (q) {
      resources = resources.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.address.toLowerCase().includes(q) ||
          (r.tags || []).some((t: string) => t.toLowerCase().includes(q))
      );
    }

    const total = resources.length;
    resources = resources.slice(0, limit);

    return new Response(JSON.stringify({ resources, total, returned: resources.length }), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Server error', resources: [] }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};