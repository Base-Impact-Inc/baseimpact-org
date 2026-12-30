import type { Tier } from './types';

export const TIER_LABELS: Record<Tier, string> = {
  critical: 'Critical',
  high: 'High',
  'nice-to-have': 'Nice to have',
};

export const TIER_TINT: Record<Tier, string> = {
  critical: 'rgba(220, 53, 69, 0.16)',
  high: 'rgba(243, 112, 33, 0.14)',
};

export const TIER_TEXT: Record<Tier, string> = {
  critical: 'var(--color-on-critical)',
  high: 'var(--color-on-high)',
  'nice-to-have': 'var(--color-on-nice)',
};

export const TIERS: Tier[] = ['critical', 'high', 'nice-to-have'];

export interface WishlistItem {
  id: number;
  category: string;
  item: string;
  asin: string;
  amazonUrl: string;
  why: string;
  qty: number;
  tier: Tier;
  unitCost: number;
  ctaKind: string;
  qtyLabel?: string;
  costLabel?: string;
  valueLabel?: string;
}

export interface SourcingItem {
  id: number;
  item: string;
  why: string;
  qty: number;
  tier: Tier;
}

export { WISHLIST_ITEMS as ITEMS };
export const WISHLIST_ITEMS: WishlistItem[] = [
  {
    id: 17,
    category: 'Air & Breathing',
    item: '3M 8210 N95 particulate mask, 20-pack',
    asin: 'B008MCUZZS',
    amazonUrl: 'https://www.amazon.com/dp/B008MCUZZS',
    why: 'A 20-pack of NIOSH-approved N95 masks and respirators helps people breathe safer in smoke, dust, pollen, and emergency cleanup.',
    qty: 1,
    tier: 'critical',
    unitCost: 19.37,
    ctaKind: 'amazon',
  },
  {
    id: 1,
    category: 'Water & Hydration',
    item: 'Nestlé Pure Life Purified Water, 16.9 oz, 24-pack',
    asin: 'B00LLKWVL4',
    amazonUrl: 'https://www.amazon.com/dp/B00LLKWVL4',
    why: 'A 24-pack of purified bottled water gives neighbors and outreach teams a reliable, no-prep supply for the next day.',
    qty: 1,
    tier: 'critical',
    unitCost: 14.99,
    ctaKind: 'amazon',
  },
  {
    id: 2,
    category: 'Food & Nutrition',
    item: "Backpacker's Pantry Shepherd's Potato Stew with Beef (1-pack)",
    asin: 'B00AAH6P66',
    amazonUrl: 'https://www.amazon.com/dp/B00AAH6P66',
    why: 'A complete freeze-dried food stew with 27g protein and 430 calories; just add hot water for a shelf-stable meal.',
    qty: 1,
    tier: 'critical',
    unitCost: 12.99,
    ctaKind: 'amazon',
  },
  {
    id: 3,
    category: 'Shelter & Sleep',
    item: 'Coleman Sundome 2-Person Dome Tent with Rainfly',
    asin: 'B0D6FVR2BX',
    amazonUrl: 'https://www.amazon.com/dp/B0D6FVR2BX',
    why: 'A 2-person dome tent is ideal for weekend trips and small families; offers quick setup and decent weather protection for its size.',
    qty: 1,
    tier: 'high',
    unitCost: 50,
    ctaKind: 'amazon',
  },
  {
    id: 4,
    category: 'Shelter & Sleep',
    item: 'Bearhard 10x10 ft Waterproof Camping Tarp / Rain Fly',
    asin: 'B07RW9CK59',
    amazonUrl: 'https://www.amazon.com/dp/B07RW9CK59',
    why: 'A 10x10 ft waterproof tarp is essential for ground cover, protecting gear from rain, or creating a shaded area at camp.',
    qty: 1,
    tier: 'high',
    unitCost: 30,
    ctaKind: 'amazon',
  },
  {
    id: 5,
    category: 'Shelter & Sleep',
    item: 'ENO DoubleNest Camping Hammock (Navy)',
    asin: 'B09KNX51D2',
    amazonUrl: 'https://www.amazon.com/dp/B09KNX51D2',
    why: 'A doublenest hammock is perfect for solo or lightweight two-person camping; easy to set up between trees for a comfortable off-ground sleep.',
    qty: 1,
    tier: 'high',
    unitCost: 80,
    ctaKind: 'amazon',
  },
  {
    id: 6,
    category: 'Shelter & Sleep',
    item: 'Sleepingo Double Sleeping Bag (Queen, converts to two singles)',
    asin: 'B0BJFD4MRQ',
    amazonUrl: 'https://www.amazon.com/dp/B0BJFD4MRQ',
    why: 'A double bag keeps one or two people warm overnight; it converts into two singles, so it works for a couple or two neighbors.',
    qty: 1,
    tier: 'high',
    unitCost: 76.97,
    ctaKind: 'amazon',
  },
  {
    id: 7,
    category: 'Shelter & Sleep',
    item: 'MalloMe Heavy-Duty Hammock Straps with Carabiners',
    asin: 'B01AK6PREM',
    amazonUrl: 'https://www.amazon.com/dp/B01AK6PREM',
    why: 'Tree-friendly straps and locking carabiners hang a hammock safely between trees or use as swings, and help protect bark.',
    qty: 1,
    tier: 'high',
    unitCost: 17.99,
    ctaKind: 'amazon',
  },
  {
    id: 8,
    category: 'Camp Kitchen',
    item: 'SOTO Amicus Backpacking Stove with Igniter',
    asin: 'B073YC1DWZ',
    amazonUrl: 'https://www.amazon.com/dp/B073YC1DWZ',
    why: 'A reliable backpacking stove with built-in igniter; great for quick, wind-resistant cooking at camp.',
    qty: 1,
    tier: 'high',
    unitCost: 40,
    ctaKind: 'amazon',
  },
  {
    id: 9,
    category: 'Camp Kitchen',
    item: 'BIC Mini Pocket Lighters, 50-Count Tray',
    asin: 'B00711YQN8',
    amazonUrl: 'https://www.amazon.com/dp/B00711YQN8',
    why: 'A pack of 50 mini lighters is a compact, reliable fire-starting essential for any outdoor trip.',
    qty: 1,
    tier: 'high',
    unitCost: 10,
    ctaKind: 'amazon',
  },
  {
    id: 10,
    category: 'Camp Kitchen',
    item: "Best Glide ASE's U.S. Shelby P-38 & P-51 Military Can Openers",
    asin: 'B09L36FVCT',
    amazonUrl: 'https://www.amazon.com/dp/B09L36FVCT',
    why: 'A P-38/P-51 combo opens cans without a kitchen; small, steel, and key-ring friendly for camps and outage kits.',
    qty: 1,
    tier: 'high',
    unitCost: 5.15,
    ctaKind: 'amazon',
  },
  {
    id: 11,
    category: 'Camp Kitchen',
    item: 'UCO 6-Piece Camping Mess Kit',
    asin: 'B083YYS862',
    amazonUrl: 'https://www.amazon.com/dp/B083YYS862',
    why: 'A plate, bowl, cup, spork, and tether make camp meals easy to serve and clean; compact enough for a bin.',
    qty: 1,
    tier: 'high',
    unitCost: 27.99,
    ctaKind: 'amazon',
  },
  {
    id: 12,
    category: 'Water & Hydration',
    item: 'Aquatabs Water Purification Tablets, 100-Pack',
    asin: 'B09FFQN924',
    amazonUrl: 'https://www.amazon.com/dp/B09FFQN924',
    why: 'Tablets make questionable water safer to drink; a 100-pack is useful for outreach, travel, and emergency kits.',
    qty: 1,
    tier: 'high',
    unitCost: 39.99,
    ctaKind: 'amazon',
  },
  {
    id: 13,
    category: 'Outdoor Gear',
    item: 'Osprey Daylite Plus Commuter Backpack (Black)',
    asin: 'B08LP1WWPT',
    amazonUrl: 'https://www.amazon.com/dp/B08LP1WWPT',
    why: 'A versatile daypack with laptop sleeve and water bottle holder; comfortable for daily commutes or light hiking.',
    qty: 1,
    tier: 'nice-to-have',
    unitCost: 80,
    ctaKind: 'amazon',
  },
  {
    id: 14,
    category: 'Light & Power',
    item: 'ThruNite Archer 2A V3 AA Flashlight',
    asin: 'B08H1NTK82',
    amazonUrl: 'https://www.amazon.com/dp/B08H1NTK82',
    why: 'A bright, rechargeable AA flashlight with multiple modes; essential for nighttime visibility around camp.',
    qty: 1,
    tier: 'nice-to-have',
    unitCost: 30,
    ctaKind: 'amazon',
  },
  {
    id: 15,
    category: 'Tools & Land Care',
    item: 'Round-point shovel (12-in blade)',
    asin: 'B00004R98U',
    amazonUrl: 'https://www.amazon.com/dp/B00004R98U',
    why: 'A low-priority tool for digging, lifting debris, and small clearing; keep a small reserve for requests instead of a bulk buy.',
    qty: 2,
    tier: 'nice-to-have',
    unitCost: 25,
    ctaKind: 'amazon',
  },
  {
    id: 16,
    category: 'Tools & Land Care',
    item: 'Round-point shovel (12-in blade)',
    asin: 'B0HN1LNB41',
    amazonUrl: 'https://www.amazon.com/dp/B0HN1LNB41',
    why: 'A second low-priority shovel option for the same small reserve; useful when a neighbor needs a tool for a one-off job.',
    qty: 2,
    tier: 'nice-to-have',
    unitCost: 25,
    ctaKind: 'amazon',
  },
  {
    id: 18,
    category: 'Mobility & Access',
    item: 'Used adult bike (serviced)',
    asin: 'USED-BIKE-01',
    amazonUrl: '/contact',
    why: 'A donated, safety-checked bike gets a neighbor to work, appointments, resources, and training without a bus fare or repair cost.',
    qty: 1,
    tier: 'high',
    unitCost: 250,
    ctaKind: 'bike',
    qtyLabel: '1 bike',
    costLabel: 'Donated / safety-checked',
    valueLabel: 'Estimated value: $250',
  },
  {
    id: 19,
    category: 'Mobility & Access',
    item: 'Kryptonite Bike Lock Bundle — U-Lock, Security Cable & Combo Lock',
    asin: 'B0CB9TKG1Z',
    amazonUrl: 'https://www.amazon.com/dp/B0CB9TKG1Z',
    why: 'A U-lock, 7-foot cable, and combination lock help secure a bike at work, a bus stop, or a resource site; the cable can also anchor other gear.',
    qty: 1,
    tier: 'high',
    unitCost: 49.38,
    ctaKind: 'amazon',
  },
  {
    id: 20,
    category: 'Safety & Communication',
    item: 'NOAA Weather Radio AM/FM (AA battery) — PRUNUS J161',
    asin: 'B0CMQKGVF2',
    amazonUrl: 'https://www.amazon.com/dp/B0CMQKGVF2',
    why: 'A cheap AM/FM/NOAA weather radio keeps neighbors informed of alerts and weather when cell/internet service is down; AA batteries are easy to stock and replace.',
    qty: 1,
    tier: 'high',
    unitCost: 23.99,
    ctaKind: 'amazon',
  },
];

// Keep the public list focused and honest: a small shovel reserve, no duplicate
// product links, and the daily-needs items the page is built around.
const shovelItems = WISHLIST_ITEMS.filter((item) => item.item.toLowerCase().includes('shovel'));
const shovelUnits = shovelItems.reduce((sum, item) => sum + item.qty, 0);
if (shovelItems.length < 2 || shovelUnits > 5) {
  throw new Error('Wish list must keep 2-5 shovel units; check src/lib/wishlist-items.ts.');
}
const asins = new Set(WISHLIST_ITEMS.map((item) => item.asin));
if (asins.size !== WISHLIST_ITEMS.length) {
  throw new Error('Wish list contains duplicate ASINs; check src/lib/wishlist-items.ts.');
}
const searchable = WISHLIST_ITEMS.map((item) => `${item.item} ${item.why}`)
  .join(' ')
  .toLowerCase();
for (const term of [
  'water',
  'food',
  'sleeping bag',
  'tarp',
  'hammock',
  'can opener',
  'mess kit',
  'mask',
  'bike',
]) {
  if (!searchable.includes(term)) {
    throw new Error(`Wish list is missing the daily-need term "${term}".`);
  }
}

export const SOURCING_ITEMS: SourcingItem[] = [
  {
    id: 1,
    item: 'Solar panels',
    why: 'Solar panels allow you to harness renewable energy to power devices and reduce grid dependence; ideal for off-grid setups or reducing electricity costs.',
    qty: 1,
    tier: 'critical',
  },
  {
    id: 2,
    item: 'Battery banks',
    why: 'Battery banks store electrical energy to recharge devices when away from power sources; essential for extended trips or emergency backup power.',
    qty: 1,
    tier: 'critical',
  },
  {
    id: 3,
    item: 'Portable showers',
    why: 'Portable showers provide on-demand warm water for hygiene when camping or in off-grid situations; useful for extended stays or maintaining cleanliness.',
    qty: 1,
    tier: 'high',
  },
  {
    id: 4,
    item: 'Propane tanks',
    why: 'Propane tanks fuel camping stoves, lanterns, and heaters; a reliable fuel source for cooking and warmth in outdoor environments.',
    qty: 1,
    tier: 'high',
  },
  {
    id: 5,
    item: 'Propane showers',
    why: 'Propane-powered showers heat water on demand using propane fuel; convenient for extended camping trips or off-grid living where hot water is needed.',
    qty: 1,
    tier: 'high',
  },
  {
    id: 6,
    item: 'Regular adult bikes (plain, 7-speed or similar)',
    why: 'A standard adult bicycle with 7-speed drivetrain is a versatile transportation option for commuting, errands, or recreational riding; fits most riders and terrain.',
    qty: 1,
    tier: 'nice-to-have',
  },
  {
    id: 7,
    item: 'Free phones (refurbished smartphone + data plan)',
    why: 'A refurbished smartphone with a data plan provides communication and internet access without the cost of a new device; good for emergencies or staying connected on a budget.',
    qty: 1,
    tier: 'nice-to-have',
  },
  {
    id: 8,
    item: 'Tricycles (extra units, low step-through)',
    why: 'A tricycle with low step-through frame offers stable, easy mounting and dismountling; great for seniors, kids, or anyone prioritizing comfort and balance.',
    qty: 1,
    tier: 'nice-to-have',
  },
  {
    id: 9,
    item: 'Bike trailers (child or cargo)',
    why: 'A bike trailer attaches to a bicycle and provides cargo space for children, groceries, or gear; extends the utility of a bike for transport or family outings.',
    qty: 1,
    tier: 'nice-to-have',
  },
  {
    id: 10,
    item: 'Loppers (bypass, 18-in handles)',
    why: 'Bypass loppers with 18-inch handles are designed for cutting live branches and brush; the bypass action makes cleaner cuts on green wood than anvil loppers.',
    qty: 1,
    tier: 'nice-to-have',
  },
  {
    id: 11,
    item: 'Round-point shovels (12-in blade)',
    why: 'A round-point shovel is the basic tool for digging, lifting debris, and small clearing jobs; a flat spade is a better edging tool if a straight edge is needed.',
    qty: 2,
    tier: 'nice-to-have',
  },
];
