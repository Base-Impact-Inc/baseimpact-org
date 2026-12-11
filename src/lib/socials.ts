/**
 * The social accounts Base Impact actually owns.
 *
 * One entry per live account. Adding a platform later is a one-line change here --
 * the /socials page, the footer link, and the Organization schema all read this list,
 * so there is no second place to update.
 *
 * THE RULE FOR THIS FILE: only accounts that exist and are controlled by Base Impact.
 * A handle that is planned, reserved, or squatted by someone else does not belong
 * here. The site's whole promise to a reader is that what it points at is real, and a
 * dead social link breaks that promise the same way a wrong pantry address does. If a
 * platform is being set up but is not live yet, it stays out of this array and goes in
 * PENDING below, which renders as plain text with no link.
 *
 * Handle standard: baseimpactorg (no underscore). Verified 2026-10-01:
 *   - x.com/baseimpactorg        taken by us
 *   - x.com/baseimpact           TAKEN by ImpactBase, a pre-seed incubator
 *   - instagram.com/baseimpact   TAKEN by baseimpact (UK sports science)
 *   - instagram.com/baseimpactorg  FREE (not claimed)
 *   - instagram.com/base_impact_org  CLAIMED by us (with underscore)
 *   - facebook.com/baseimpactorg  CLAIMED by us
 *   - linkedin.com/company/base-impact-org  CLAIMED by us
 * So the standard handle "baseimpactorg" is ours on X and Facebook; Instagram uses
 * the underscore variant because the plain handle was free but not claimed.
 */

export type Social = {
  /** Platform name as a person would say it. */
  name: string;
  /** The handle, written the way the platform writes it. */
  handle: string;
  /** Full profile URL. */
  url: string;
  /** One short line on what gets posted there. */
  blurb: string;
  /** Icon key resolved by the page. "x" is an inline logo; others are lucide icons. */
  icon: 'x' | 'facebook' | 'instagram' | 'youtube' | 'linkedin' | 'tiktok' | 'github';
};

export const SOCIALS: Social[] = [
  {
    name: 'X',
    handle: '@baseimpactorg',
    url: 'https://x.com/baseimpactorg',
    blurb: 'Day-to-day updates, volunteer calls, and what we are working on.',
    icon: 'x',
  },
  {
    name: 'Facebook',
    // The readable vanity URL, set on the Page 2026-10-02. It resolves to the same
    // page as profile.php?id=61594451750493, which is what the URL used to be before
    // the username existed.
    //
    // Worth knowing: Facebook can reclaim a Page username for inactivity. The
    // profile.php form cannot be taken away. If this link ever stops resolving, that
    // is the likely cause and the numeric URL is the fallback.
    handle: '@baseimpactorg',
    url: 'https://www.facebook.com/baseimpactorg',
    blurb: 'The same updates, and where most of our neighbours already are.',
    icon: 'facebook',
  },
  {
    name: 'Instagram',
    handle: '@base_impact_org',
    url: 'https://www.instagram.com/base_impact_org/',
    blurb: 'Photos from the field, event coverage, and community highlights.',
    icon: 'instagram',
  },
  {
    name: 'LinkedIn',
    handle: '@base-impact',
    url: 'https://www.linkedin.com/company/base-impact-org',
    blurb: 'Organizational updates and partnership announcements.',
    icon: 'linkedin',
  },
];

/**
 * Platforms we are setting up but have not claimed yet.
 *
 * Deliberately has no URLs: there is nothing to link to, and guessing at a profile URL
 * would either 404 or land on a stranger's account. These render as plain text so the
 * page stays honest about what is and is not live yet.
 */
export const PENDING: string[] = [];
