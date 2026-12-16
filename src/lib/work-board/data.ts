import type { Gig, MarketplaceItem } from './types';

// Clearly-labelled examples used when the database is unreachable or empty so
// the pages never render blank. They are replaced by live rows as soon as any
// exist (the loader shows the database when it has data).
export const SAMPLE_GIGS: Gig[] = [
  {
    id: 1,
    title: 'Warehouse & production helper (temp shift)',
    category: 'Day labor / temp',
    workType: 'Temporary',
    location: 'Titusville / North Brevard',
    payText: '$18+/hr, weekly pay',
    summary:
      'Weekday production and warehouse support. Second-chance friendly; walk-in intake available.',
    details: 'Through a staffing partner. Bring ID if you have it; ID help is available.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-15 09:00:00',
  },
  {
    id: 2,
    title: 'Day labor — general labor (daily pay)',
    category: 'Day labor / temp',
    workType: 'Per-job / gig',
    location: 'Cocoa / Rockledge',
    payText: 'Daily rate',
    summary: 'Same-day general labor assignments. Show up ready to work; safety gear provided.',
    details: 'Assignments vary; check the staffing line for tomorrow’s shift.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-14 09:00:00',
  },
  {
    id: 3,
    title: 'Freelance / gig: bookkeeping or admin help',
    category: 'Freelance / gig',
    workType: 'Per-job / gig',
    location: 'Remote / Brevard',
    payText: 'Per project',
    summary: 'Part-time bookkeeping, data entry, or admin support for local small businesses.',
    details: 'If you have these skills and want freelance work, reach out.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-12 09:00:00',
  },
];

export const SAMPLE_ITEMS: MarketplaceItem[] = [
  {
    id: 1,
    title: 'Moving boxes + packing materials',
    category: 'Household',
    exchange: 'give',
    condition: 'New / used mix',
    location: 'Rockledge',
    description:
      'Several dozen sturdy boxes, tape, and bubble wrap. Free to anyone moving who can pick up.',
    details: 'First come, first served; contact to coordinate a time.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-15 09:00:00',
  },
  {
    id: 2,
    title: 'Used tools: drill, saws, storage',
    category: 'Tools',
    exchange: 'trade',
    condition: 'Good',
    location: 'Titusville',
    description:
      'Power drill, a couple of hand tools, and a storage tote. Trade or no-questions give.',
    details: 'Good working condition; inspect when you pick up.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-14 09:00:00',
  },
  {
    id: 3,
    title: 'Kids’ bikes (two) + helmets',
    category: 'Kids / baby',
    exchange: 'give',
    condition: 'Good',
    location: 'Cocoa',
    description: 'Two working kids’ bikes with helmets. Free to families who need them.',
    details: 'Pick up in Cocoa; bring help carrying.',
    contact: '',
    status: 'open',
    createdAt: '2026-01-12 09:00:00',
  },
];
