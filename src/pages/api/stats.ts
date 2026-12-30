import type { APIRoute } from 'astro';

import { getSiteStats } from '../../lib/resources/stats';

export const prerender = false;

export const GET: APIRoute = async () => {
  const stats = await getSiteStats();
  return new Response(JSON.stringify(stats), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
};
