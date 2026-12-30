/**
 * Format a Workforce Hub feed timestamp for site visitors.
 *
 * Astro SSR runs on Cloudflare Workers in UTC, so `new Date(...).toLocaleString()`
 * renders the Hub's UTC `fetchedAt` as 2:05 PM for a 9:05 AM EST update.
 * Pin the display zone to the county's timezone and include the abbreviation
 * so the offset is obvious.
 */
const TIME_ZONE = 'America/New_York';

const FORMAT = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
  timeZoneName: 'short',
  timeZone: TIME_ZONE,
});

/**
 * @param {string | null | undefined} iso ISO 8601 timestamp from the Hub feed.
 * @returns {string} e.g. "12/26/2026, 9:05:48 AM EST", or '' when missing/invalid.
 */
export function formatUpdated(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return FORMAT.format(date);
}