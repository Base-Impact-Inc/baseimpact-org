/**
 * Single source of truth for per-route metadata.
 *
 * Every route the app can render is declared here with the title and description
 * that belong to it. Two consumers read this list:
 *
 *   1. `PageMeta` — sets document.title and the social tags on the client.
 *   2. `scripts/prerender.mjs` — writes a real HTML file per route at build time,
 *      so crawlers and social scrapers (which do not run JavaScript) see the
 *      correct title, description, and Open Graph tags, and so the first paint
 *      has real content instead of an empty <div id="root">.
 *
 * Keep this in sync with the PATHS list in `src/lib/nav.tsx` and the app routes in
 * `public/_redirects`. `scripts/prerender.mjs` fails the build if the three drift
 * apart, so a mismatch surfaces at build time rather than in search results.
 */

export type RouteMeta = {
  /** The route path, exactly as it appears in the address bar. */
  path: string;
  /** Page title, without the "| Base Impact" suffix. */
  title: string;
  /** Meta description. Aim for 120-160 characters. */
  description: string;
  /** Excluded from the sitemap and served with `noindex` when true. */
  noindex?: boolean;
};

export const SITE_NAME = 'Base Impact';
export const SITE_URL = 'https://baseimpact.org';

export const ROUTE_META: RouteMeta[] = [
  {
    path: '/',
    title: 'Base Impact — neighborhood help',
    description: 'Tech help, food, shelter, and community support. Built for phones.',
  },
  {
    path: '/directory',
    title: 'Find food, shelter, and help near you',
    description:
      'Search food pantries, shelters, showers, and local assistance across Brevard, Volusia, and Orange Counties by zip code, sorted by distance from you.',
  },
  {
    path: '/guide',
    title: 'Resource guide',
    description:
      "Pick your situation and we'll point you to food, shelter, and help across Central Florida.",
  },
  {
    path: '/partners',
    title: 'Partner with Base Impact',
    description:
      'Register your church, pantry, shelter, or small nonprofit in the Brevard referral network.',
  },
  {
    path: '/volunteer',
    title: 'Volunteer with Base Impact',
    description:
      'Give a few hours at a care-package day, at a community garden, or helping a small church with tech.',
  },
  {
    // NOT "Ways to give". Before FDACS approval under Ch. 496, F.S. this organisation
    // must not solicit contributions, so neither the page nor its address asks for
    // anything. The old /give path 301s here so existing links still land somewhere
    // sensible.
    path: '/how-to-help',
    title: 'How to help',
    description:
      'Ways to help Base Impact that do not involve giving money — volunteering, partnering, and keeping the directory accurate.',
  },
  {
    path: '/impact',
    title: 'Impact stories',
    description:
      'Real stories from Base Impact: travelers, veterans, new residents, and church partnerships.',
  },
  {
    // Indexable on purpose. This is the clause the IRS, FDACS, and any funder will want
    // to read, and a purpose statement that cannot be found by searching for it is not
    // doing its job.
    path: '/purpose',
    title: 'Corporate purpose',
    description:
      'The full purpose clause from the Articles of Incorporation of Base Impact Inc., a Florida nonprofit corporation.',
  },
  {
    path: '/about',
    title: 'About Base Impact',
    description:
      "Founder Eric Douglas's story, board duties, partner list, and current nonprofit status.",
  },
  {
    path: '/join',
    title: 'Join Base Impact',
    description: 'Volunteer, partner, give, or join the board. Pick what fits you.',
  },
  {
    path: '/contact',
    title: 'Contact Base Impact',
    description:
      'Phone, email, and contact details for Base Impact, a Florida nonprofit serving communities.',
  },
  {
    path: '/feedback',
    title: 'Send feedback',
    description: "Tell Base Impact what's missing, share a story, or suggest a new resource.",
  },
  {
    path: '/privacy',
    title: 'Privacy Policy',
    description: 'What Base Impact collects, how we use it, and how to request deletion.',
  },
  {
    // Reached only by a link handed to someone who was referred. Unlisted on purpose:
    // not in the nav, not in the footer, not in the sitemap, and noindex here. The code
    // is the credential, so this page should stay out of search results and out of
    // casual traffic rather than being treated as a normal site page.
    path: '/connect',
    title: 'How did it go?',
    description: 'Tell us whether the referral worked.',
    noindex: true,
  },
  {
    // Internal, password gated, and deliberately NOT in public/sitemap.xml.
    // `noindex` also makes the prerenderer emit "noindex, nofollow" for this route.
    path: '/log',
    title: 'Referral log',
    description: 'Internal referral log.',
    noindex: true,
  },
  {
    path: '/socials',
    title: 'Follow Base Impact',
    description: 'Where to find Base Impact online. Our handle is baseimpactorg on every platform.',
  },
  {
    path: '/wishlist',
    title: 'Donate Items',
    description:
      "What Base Impact needs right now — buy it on Amazon, donate a used bike, or give funds so we'll buy exactly what's needed.",
  },
  {
    path: '/donate',
    title: 'Donate to Base Impact',
    description: "Support Base Impact's technology access, digital skills, and community programs.",
  },
  {
    path: '/events',
    title: 'Events & Community Impact',
    description:
      'Upcoming events, supply drives, shelter nights, and community impact stories from Base Impact.',
  },
  {
    path: '/grants',
    title: 'Grants & Funding',
    description:
      'Funding opportunities, grant-readiness checklist, impact metrics, and budget transparency for Base Impact Inc. — a Florida nonprofit corporation serving communities.',
  },
  {
    path: '/financials',
    title: 'Financials',
    description:
      'Budget, financial status, and 501(c)(3) application progress for Base Impact Inc. — a Florida nonprofit corporation.',
  },
  {
    path: '/workforce',
    title: 'Workforce Hub',
    description:
      'Day work, temp labor, temp agencies, job-search help, and a directory of job sources for Brevard and Central Florida.',
  },
  {
    path: '/work-sources',
    title: 'Job Sources',
    description:
      '39 job sources for day work, temp labor, temp agencies, and career help, with filters and local Brevard guidance.',
  },
  {
    path: '/programs/ai-business-incubator',
    title: 'AI Business Incubator',
    description:
      'A six-week small-business pilot teaching practical AI use for marketing, operations, and customer service, with a nonprofit participation path.',
  },
  {
    path: '/programs',
    title: 'Programs',
    description:
      "Base Impact's programs: technology access, digital skills, laptop training, AI infrastructure, cell phone partnerships, an AI business incubator, and a local resource guide.",
  },
  {
    path: '/technology-access',
    title: 'Technology Access',
    description:
      'Request a device, internet service, or digital skills help from Base Impact. Phones, tablets, laptops, and hotspots for neighbors in need.',
  },
];

/** Look up metadata for a path. Falls back to the home entry for unknown paths. */
export function metaForPath(path: string): RouteMeta {
  const normalized = path.replace(/\/+$/, '') || '/';
  return ROUTE_META.find((r) => r.path === normalized) ?? ROUTE_META.find((r) => r.path === '/')!;
}
