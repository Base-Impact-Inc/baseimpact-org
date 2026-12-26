// The sitemap integration emits an index at /sitemap-index.xml. /sitemap.xml
// is the conventional path many crawlers and SEO tools request, so serve it
// with a permanent redirect rather than the 404 page.
// SSR (not prerendered) so the redirect works in dev, `astro preview`, and
// the deployed Worker; the index itself remains a build artifact.
export const prerender = false;

export function GET() {
  return new Response(null, {
    status: 301,
    headers: {
      Location: '/sitemap-index.xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}