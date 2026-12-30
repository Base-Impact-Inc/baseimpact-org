import type { APIContext } from '@astrojs/api';

export const prerender = false;

export async function GET(context: APIContext) {
  const { searchParams } = new URL(context.request.url, context.request.origin);
  const url = searchParams.get('url');

  if (!url) {
    return new Response('Missing url parameter', { status: 400 });
  }

  try {
    const targetUrl = new URL(decodeURIComponent(url));

    // Return a 307 redirect with referrer-policy that masks the true destination
    return new Response(null, {
      status: 307,
      headers: {
        Location: targetUrl.toString(),
        'x-powered-by': 'baseimpact.org',
        'referrer-policy': 'no-referrer-when-downgrade',
        // Cache control so this doesn't get indexed as the real destination
        'cache-control': 'no-store, max-age=0, must-revalidate',
      },
    });
  } catch (err) {
    return new Response('Invalid URL', { status: 400 });
  }
}
