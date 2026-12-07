# Resource feed and sync

This directory contains the portable resource feed and the sync tools used by
Base Impact's directory and by the Douglas PC community-resources page.

The feed is a snapshot, not a live API. Rebuild it when the reviewed directory
changes, run the checker, and deploy the result. The snapshot is intentional:
it keeps the public page fast, stable, and independent of a third-party outage.

## What is in the feed

`public/resources/feed.json` is generated from the reviewed TypeScript data in
`src/lib/resources/data/`. It contains:

```jsonc
{
  "schemaVersion": 1,
  "generatedAt": "2026-12-04T22:09:27.519Z",
  "count": 230,
  "checksum": { "algorithm": "sha256", "value": "..." },
  "sources": {
    "findhelp.org": 66,
    "our-org": 152,
    "211brevard.org": 12
  },
  "items": [
    {
      "id": "res-1",
      "sourceId": "res-1",
      "sourceIds": ["res-1"],
      "name": "Example Resource",
      "category": "Food Banks",
      "group": "food",
      "address": "100 Main St, Melbourne, FL 32935",
      "lat": 28.08,
      "lng": -80.61,
      "phone": "(321) 555-0100",
      "website": "https://example.org",
      "sourceUrl": "https://example.org/source",
      "description": "...",
      "hoursText": "Call for hours",
      "schedule": {},
      "tags": ["food"],
      "partnerType": "Nonprofit",
      "capacityStatus": "Open & Ready",
      "services": ["Food"],
      "county": "Brevard",
      "city": "Melbourne",
      "state": "FL",
      "lastVerified": "2026-12-01",
      "mobileOnly": false,
      "eligibility": "...",
      "documents": "...",
      "languages": ["English"],
      "accessibility": "...",
      "cost": "...",
      "coverage": "...",
      "provider": "...",
      "sourceType": "third-party",
      "contactMethod": "Call",
      "importedSource": "BaseImpact.org",
      "importDate": "2026-12-04"
    }
  ]
}
```

`count` is the number of published records. `checksum` is the SHA-256 of the
canonical item objects (the display-only `sourceLabel` is excluded). Consumers
can verify it, though the primary integrity control is `scripts/check-feed.mjs`.

## 211 Brevard: what is actually available

The public pages at `211brevard.org` and `search.211brevard.org` are no longer
an open data feed. The search site now returns a Connect211 notice to
automated clients and says programmatic access runs through Connect211's API
gateway. The 155 WordPress posts on the main site are news articles, not a
usable resource index, so this project does not treat them as the source of
truth.

The supported path is a licensed Connect211 HSDA (Human Services Data API)
replication feed. HSDA packages `Organization`, `Service`, and `Location`
records; the adapter maps each service to a resource and resolves its
organization and location. If you have a different export (CSV/JSON), use the
`file:` source and keep the same normalized fields.

Request access at <https://connect211.com>. Directory operators decide what
they share; 211 Brevard is the relevant operator for Brevard County records.
Do not scrape or bypass the public site.

## Environment and commands

Set these only in the operator's environment or secret store, never in the repo:

```bash
export CONNECT211_HSDA_BASE_URL='https://.../hsda'
export CONNECT211_HSDA_ENDPOINT='/resources'   # or the exact path the operator gives
export CONNECT211_API_KEY='...'                # only if the directory uses a bearer token
export CONNECT211_DIRECTORY='...'              # only if the feed is directory-scoped
```

Run the 211 source:

```bash
node scripts/sync-resources.mjs \
  --source 211 \
  --out build/211-resource-feed.json \
  --report build/211-sync-report.json
```

Test the mapper without credentials using a local HSDA-shaped JSON file:

```bash
node scripts/sync-resources.mjs \
  --source hsda-file:fixtures/211-sample.json \
  --out build/211-sample-feed.json \
  --report build/211-sample-report.json
```

The fixture in `fixtures/211-sample.json` is a tiny Organization/Location/Service
package used by the adapter test. Replace it with the operator's schema if the
field names differ; the adapter accepts the common OpenHSDS/Package shape and
the direct `resources` array shape.

Sync the BaseImpact feed into another collection:

```bash
node scripts/sync-resources.mjs \
  --source baseimpact \
  --out build/merged-feed.json \
  --report build/merged-report.json
```

The default BaseImpact URL is `https://baseimpact.org/resources/feed.json`.
Override it with `--source file:<path>` for a local snapshot, or edit
`fetchBaseImpactFeed()` / pass a URL if the feed moves.

### Options

```text
--source <name>       Repeatable. baseimpact, 211, connect211, file:<path>
--existing <path>     Existing feed (default: public/resources/feed.json)
--out <path>          Merged feed output (default: build/resource-sync.json)
--report <path>       Reconciliation report (default: build/resource-sync-report.json)
--label <text>        Source label for provenance
--today <YYYY-MM-DD>  Verification/import date override
--check               Exit 1 when the run reports conflicts or errors
```

The sync output is a complete feed: it carries `schemaVersion`, `count`, a
SHA-256 `checksum`, and every merged record. It does not delete records. A
source that stops listing an organization is not removed automatically; review
the report before pruning anything.

## Deduplication rules

The rules are deliberately conservative. They prioritize avoiding a wrong merge
over merging a few true duplicates by hand.

1. **Exact source ID wins.** If two rows carry the same source ID, they are the
   same record. IDs are preserved and merged into the canonical row.
2. **Phone + normalized street address**, with the same program group/category
   and at least 0.75 name similarity, is a duplicate.
3. **Phone + city + high name similarity (0.80+)** is a duplicate when the
   street address is generic.
4. **Normalized address + city + high name similarity (0.86+)** is a duplicate
   when the address is specific.
5. **Generic addresses** — `Address unavailable`, `Get Directions`,
   `Statewide`, `National`, `Online`, `Mobile`, or a bare `Statewide, FL` — are
   never used as the sole basis for a merge. Different providers with generic
   addresses stay separate.
6. **Same program group is required** for address/phone merges. A church and its
   food pantry, or a church and a thrift shop, can share a street address and
   phone but are different programs. They stay separate.
7. **Ambiguous multi-program buildings** are reported as conflicts rather than
   silently merged. The current feed has one such case to watch: the two St.
   Gabriel's entries (food pantry vs. gas/transportation assistance) share an
   address and phone but have different groups and stay separate.

`scripts/sync/dedupe.mjs` is the shared implementation. The Douglas PC proxy
uses the same rules in `functions/lib/community-resources.mjs` as a second
defense in depth.

## Validate the feed

```bash
npm run feed:generate
npm run feed:check
```

The checker verifies schema, count, required fields, unique IDs/source IDs, the
SHA-256 checksum, and that the shared dedupe rules find no duplicate rows. It
exits non-zero on any problem.

Run the tests:

```bash
node --test scripts/sync scripts/sources/adapters.test.mjs
```

## Consuming the feed from another site

Douglas PC serves a same-origin proxy at `/api/community-resources`:

- It fetches the BaseImpact feed, validates the envelope and count, runs the
  dedupe rules again, and returns a compact JSON array with cache headers.
- The public page (`/community-resources`) renders search, county, and topic
  filters client-side, links to phone/website/directions, and shows a
  "last synced" timestamp.
- If the feed is unavailable, the page shows a retry action and a direct link
  to the Base Impact directory rather than a broken empty list.
- Set `BASEIMPACT_FEED_URL` (Pages variable) to point at a mirror or a local
  feed during development. Do not put API keys in the page; the proxy is
  same-origin and the feed is public.

For a different consumer, fetch `feed.json`, verify the checksum/count, and use
`id`/`sourceId` as the stable key. Keep the source URL in the record so a
correction can be traced. If you need writes back to the directory, use the
reviewed data pipeline rather than editing the generated feed directly.

## Operations

- Regenerate after importing a new 211 snapshot, a findhelp update, or any
  reviewed data change: `npm run feed:generate && npm run feed:check`.
- Commit the generated feed so consumers get a reproducible snapshot. The feed
  is a build artifact, but it is also the public contract.
- A scheduled sync should run with the 211 credentials available, write to
  `build/`, run `feed:check`, and only then copy the validated feed into
  `public/resources/feed.json` and deploy.
- Keep the previous feed until the new one passes `feed:check` and a smoke test.
- If Connect211 access is not available, the 12 seeded 211 records remain the
  approved local subset; do not fabricate a full feed from the blocked public
  pages.