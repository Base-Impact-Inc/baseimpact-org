# Resource directory: research and improvements

This note records what was researched, what changed in the directory, and what
still needs a human or a data partner before the listing can be treated as
complete.

## 1. What the research showed

### 211 and the InformUSA taxonomy

211 uses the **Taxonomy of Human Services** (InformUSA). Public documentation
describes:

- 10 general categories, roughly 1,800 service terms;
- each service can have a primary and a secondary category;
- terms are maintained by curators, so the taxonomy is a living national
  vocabulary rather than a one-off list;
- the taxonomy is designed for browse/search and for comparison across 211
  call centers, not as a rigid single-label classification.

211 Brevard's public resource directory exposes category browse pages
(`/Family`, `/Mental`, `/Veterans`, and others). A plain fetch of `/Family`
returns HTTP 406 in this environment, while `/Mental` and `/Veterans` respond;
that looks like a request/header/format constraint rather than a full block.
A complete bulk export or API access requires the 211/Resolve partnership
process and credentials; none are used in this repository.

### FindHelp

FindHelp is an enterprise referral platform. Its public search is usable for
manual review, but there is no open, unauthenticated bulk export that this
repository can treat as a complete census. The practical path is a partner/
enterprise data agreement or a curated export from the 211/FindHelp side.

### What is actually in the repository

The directory currently has **228 resources**:

- 14 browse groups after the review corrections (food, shelter, health, money,
  gas, basics, crisis, technology, education, work, legal, family, mental,
  veterans);
- 7 source categories in the existing data vocabulary;
- 5 counties including `Statewide` (treated as coverage, not a county);
- **74 third-party listings**: 66 from findhelp.org and 8 from 211brevard.org,
  with the remaining 154 local/partner listings.

The 74 third-party rows are real entries in the build, but the source export
was coarse: several rows carried a generic category (`Charity Free Services`,
`Food Banks`, or `Shelters & Housing`) that did not match their reviewed group,
and most had no explicit service list. The code now normalizes the third-party
category to the group vocabulary and derives service terms at display time from
the reviewed group, so a card never claims services the source did not list.

Two data-quality gaps remain in the source export:

- `services` is empty on 64 of the 74 third-party rows;
- `lastVerified` is missing on 8 of the 40 rows in the expanded service/211
  export.

Those are visible in the audit and should be filled by a human review, not
inferred.

## 2. Improvements shipped

### Better categories and types

- Added the three missing browse groups from the research: **Family &
  Children**, **Mental Health**, and **Veterans**.
- Corrected mis-filed entries through reviewed classification fixes (for
  example, transitional housing out of food, family support out of shelter,
  LIHEAP out of shelter, and veteran support out of money).
- Added an InformUSA-aligned 211 category per group, including the national
  category names used by 211 Brevard's browse pages.
- Normalized third-party rows to the existing category vocabulary after
  classification overrides, so imported rows do not keep a source-specific
  category that contradicts their reviewed group.
- Kept the legacy `category` field for organization type and added a separate
  browse group / 211 category, which is the distinction users actually need:
  "what do I need" vs. "who runs it".

### Better display and use

- Added a **Full details** disclosure to every card showing derived service
  terms, the 211 category, organization services, eligibility, documents,
  languages, accessibility, cost, coverage, provider, contact method, source
  page, and import provenance. It stays collapsed by default so the list does
  not become a wall of text.
- Added a **county filter** on `/directory` while removing the county count
  and county list from the homepage, Impact, and Grants pages, per the
  product direction.
- Added `/stories` with stories, projects, and fundraising/grant/donation CTAs
  so the work can support fundraising, grants, and donations. The navigation
  and homepage CTA point there; `/blog` remains the full story archive.
- Kept the full-featured directory: map, transit planner, saved bookmarks,
  pagination, geolocation, and report dialog. The simplified stash was not
  promoted because it dropped those features.

### Data and tests

- Added `src/lib/resources/stats.ts` and `/api/stats` for live counts without
  counties.
- Added migration `0007_resource_eligibility_fields.sql` for
  `eligibility`, `documents`, `languages`, and `accessibility`.
- Fixed the local seed script so `LOCAL=1` applies pending migrations and
  seeds the full 228-row bundle instead of the 5-row test fixture.
- Added Playwright coverage for county filtering, full details, family/mental
  groups, third-party category/service normalization, the report dialog, the
  stories page, snapshot stats, and the no-JS homepage stats.
- D1 CI applies all migrations, seeds a 5-row fixture for D1 behavior, then
  clears the fixture and leaves local D1 with the full 228 rows.

Current tests: **12 snapshot tests** and **4 D1 tests**, all passing. The
local D1 contains 228 rows after the D1 suite.

## 3. What to do next

1. **Get a real bulk export.** Request the 211/Resolve bulk export or API
   access and a FindHelp partner export. Use the InformUSA primary/secondary
   categories and preserve source URLs, dates, and provenance.
2. **Normalize before import.** Map InformUSA terms to the 14 groups and the
   211 categories; dedupe by source URL + normalized name + address; keep the
   source record rather than overwriting it.
3. **Fill the review gaps.** Add `services` where the source has it, set
   `lastVerified`, and mark entries that need human confirmation. Do not
   infer eligibility, documents, languages, or accessibility from a category
   alone.
4. **Handle the 406.** For 211 Brevard category pages, capture the working
   headers/session or use the official export; do not hard-code a bypass.
5. **Expand the stories/projects layer** with grant and donation CTAs that
   link to the real funders/programs, and add a press/kit page if needed.
6. **Keep the tests honest.** Add a test that fails when a third-party row's
   category disagrees with its reviewed group, and a seed test that asserts
   the full bundle count after the D1 suite.

## 4. Safety/privacy

No API keys, tokens, or credentials are stored in this note or the data. Any
future 211/FindHelp export should follow the partner agreement and the
organization's privacy review, especially for client-facing stories and
photos.