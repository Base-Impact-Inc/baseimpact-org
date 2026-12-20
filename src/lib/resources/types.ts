/**
 * Types for the resource directory.
 *
 * Split out from the data so the shape of an entry can be read, and changed, without
 * scrolling past 1,500 lines of entries.
 */

export type ResourceCategory =
  | 'Food Banks'
  | 'Churches & Faith-Based'
  | 'Charity Free Services'
  | 'Shelters & Housing'
  | 'Showers & Hygiene'
  | 'Gas & Transportation Assistance';

export type ResourceCounty =
  | 'Brevard'
  | 'Volusia'
  | 'Orange'
  | 'Indian River'
  | 'Seminole'
  | 'Osceola'
  | 'St. Lucie'
  | 'Polk'
  | 'Lake'
  | 'Statewide';

/**
 * What kind of help an entry provides - the single browse taxonomy.
 *
 * Deliberately separate from `category` (which files an entry by the kind of
 * organization it is). Someone looking for help is asking "what do I need", not "who
 * runs it", and conflating the two is what put children's health insurance under a
 * jobs heading.
 */
export type HelpGroup =
  | 'food'
  | 'shelter'
  | 'health'
  | 'money'
  | 'gas'
  | 'basics'
  | 'crisis'
  | 'technology'
  | 'education'
  | 'work'
  | 'legal'
  | 'family'
  | 'mental'
  | 'veterans';

export type HelpService = 'Food' | 'Faith' | 'Charity';

export type Resource = {
  id: string;
  name: string;
  category: ResourceCategory;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  /**
   * The organization's MAIN website - its homepage, not a deep link.
   *
   * Separate from `serviceUrl` because the two answer different questions. Somebody who
   * wants to know whether an organization is legitimate, or who needs its hours, wants
   * the homepage. Somebody who wants THIS service wants the page describing it. Merging
   * them meant a food-pantry listing pointed at a church homepage with no pantry details,
   * or at a deep page with no way to reach the rest of the organization.
   */
  website?: string;
  /**
   * The page on that site describing the specific service this entry lists.
   *
   * Omitted when the homepage already serves as that page. Kept even when it lives on a
   * different domain than `website` - a program documented on a county site, for example.
   */
  serviceUrl?: string;
  /**
   * The page this entry's address, hours, and phone were last confirmed from.
   *
   * Provenance, not a link for visitors to follow. Without it there is no way to tell a
   * verified listing from one somebody typed in from memory, and no way to re-check an
   * entry later without starting the research over.
   */
  sourceUrl?: string;
  description: string;
  hoursText: string;
  /**
   * Opening ranges keyed by weekday (Sunday 0 … Saturday 6). A day maps to a LIST of
   * ranges because plenty of organizations close over lunch or run a morning and an
   * evening session; collapsing those into one span would show "open" during hours
   * the doors are actually shut.
   */
  schedule: Partial<Record<number, Array<[number, number]>>>;
  tags: string[];
  partnerType: string;
  capacityStatus: string;
  /** The browse group this entry appears under. Exactly one, and always set. */
  group: HelpGroup;
  /**
   * What kind of service this is - Food, Faith, Charity. May hold more than one.
   *
   * Deliberately not a subset of `group`: a church pantry is Food *and* Faith, and a
   * faith-based thrift is Faith *and* Charity, so collapsing this to a single value
   * would misdescribe most of the directory. Faith is recorded only where the
   * organization is actually faith-based, because spiritual care is a real form of help
   * and a listing that claims it without cause is worse than one that stays quiet.
   *
   * Empty for government programmes and helplines, which are neither.
   */
  services: HelpService[];
  county: ResourceCounty;
  /** City where the resource is located (for USA-wide filtering). */
  city?: string;
  /** US state abbreviation (e.g. "FL", "TX"). */
  state?: string;
  /** ISO date the listing was last checked against the organization's own website. */
  lastVerified?: string;
  /**
   * Who qualifies for this resource — income limits, age, residency, disability, etc.
   * Written in plain language for the person who needs to know "can I use this?"
   */
  eligibility?: string;
  /** What to bring: ID, proof of income, SNAP letter, etc. Plain language. */
  documents?: string;
  /** Languages the organization can serve, beyond English. */
  languages?: string[];
  /** Accessibility notes: wheelchair access, transit proximity, etc. */
  accessibility?: string;
  /** Free / reduced cost / sliding scale, as stated by the source listing. */
  cost?: string;
  /** Who the program actually serves (counties/states or all US), verbatim from source. */
  coverage?: string;
  /** Organization or program that published the source listing. */
  provider?: string;
  /** Visit / Call / Email / Apply online — how a visitor starts. */
  contactMethod?: string;
  ageGroups?: string;
  disabilitySupported?: string;
  incomeEligibility?: string;
  insuranceAccepted?: string;
  immigrationStatus?: string;
  mentalHealthSupport?: string;
  importedSource?: string;
  sourceType?: string;
  importDate?: string;
  /** Long-form research notes: what is included, dollar/frequency limits, documents, and working program links. */
  notes?: string;
  /**
   * True when the organization has no public walk-in location, or is a phone-based
   * service. Distance and street directions are meaningless for these entries, so the
   * UI must not present them as a place to travel to.
   */
  mobileOnly?: boolean;
};

export type TownName =
  | 'Cocoa'
  | 'Cocoa Beach'
  | 'Daytona Beach'
  | 'DeLand'
  | 'Edgewater'
  | 'Melbourne'
  | 'Merritt Island'
  | 'Mims'
  | 'Mobile'
  | 'National'
  | 'New Smyrna Beach'
  | 'Orlando'
  | 'Ormond Beach'
  | 'Rockledge'
  | 'Scottsmoor'
  | 'Statewide'
  | 'Titusville'
  | 'Viera'
  | 'Winter Garden';

export type Coordinates = { lat: number; lng: number };

export type AvailabilityStatus = 'OPEN' | 'SOON' | 'CLOSED' | 'UNKNOWN';

export type Availability = {
  status: AvailabilityStatus;
  label: string;
};

export type ProcessedResource = Resource & {
  distanceMiles: number;
  nextAvail: Availability;
};
