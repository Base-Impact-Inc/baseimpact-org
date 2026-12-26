# Run 46 — 2026-12-26 — reports for removed listings + self-describing ops backup; deployed

**What changed:**

- `src/pages/api/report.ts`: a `closed-or-moved` report is now accepted when the
  `resource_id` is no longer in the directory. That was the one case the old
  404 broke: the reporter may be coming from an old link or a printed list, and
  the review team needs the report rather than a "Resource not found".
  Fixed-data issue types (`wrong-phone`, `wrong-address`, `wrong-hours`) still
  require a live row, so a missing listing can no longer be used to file a
  fabricated data correction. The per-IP rate limit and human review are the
  spam controls, unchanged.
- `src/pages/operations.astro`: the JSON backup now carries `schema_version: 1`
  and an ISO `generated_at`. Import ignores both keys, so the restore path is
  unchanged and older backups still import. The CSV exports remain flat
  reconciliation views (no metadata column, by design — a metadata row would
  break the sheet import); the JSON backup is the validated migration artifact.
- `tests/d1.spec.mjs`: two tests — `closed-or-moved` for a removed listing is
  accepted and appears in the public list, and a fixed-data issue for the same
  missing listing still returns 404 and stores nothing.
- `tests/operations.spec.mjs`: the round trip asserts `schema_version` and a
  parseable `generated_at` on the export, and still asserts the backup carries
  no PIN material and restores after a wipe.
- `tests/smoke.spec.mjs`: new production test asserts the `/reports/` page
  renders exactly the cards/counter the API returns (the list is
  client-rendered, so a failed fetch used to leave "No reports found" while
  rows existed).

**Verification:**

- D1 harness `scripts/test-d1.sh`: **10/10 pass**, including the two new
  report tests (accepted for `closed-or-moved`; 404 + no row for
  `wrong-phone`).
- Local `npm run test:all`: **76 passed, 0 failed, 6 skipped** (smoke 32; the
  skips are PROD-only or the no-D1 local dev skip, by design).
- Production suites: smoke **38/38** (incl. the new `/reports/` list test),
  a11y **18/18**, directory **14/14**, intake **2/2**, operations **1/1**,
  links **9/9** (build + preview) — **82 passed, 0 failed, 0 skipped**.
- Build artifact: the worker chunk contains the exact new guard
  (`... && issueType !== "closed-or-moved"` → 404); the operations bundle
  contains `schema_version`/`generated_at`.
- Deploy: `npm run deploy` (build + `cf deploy`) succeeded — Worker
  `77e9b6af-1c77-47d3-897f-a1ed3133bfb5` (previous `0e4f78b7`); only the
  operations bundle + `/operations/index.html` were new static assets, and the
  worker script carried the API change.
- Production probes (real POSTs, then cleanup): `closed-or-moved` for a removed
  listing → **200 `{"ok":true}`** and visible in `/api/report?status=all`;
  `wrong-phone` for the same removed listing → **404
  `{"error":"Resource not found"}`**. The test report row and its rate-limit
  row were deleted; D1 is back to 1 report (`res-1`), 0 pending help, 0 pending
  submissions, 0 test rows, 0 leftover markers.
- Mobile Lighthouse, clean run: `/reports/` **0.99 / LCP 900 / TBT 110 / CLS 0**;
  `/operations/` **0.95 / LCP 900 / TBT 120 / CLS 0.122**.
- Full-site a11y sweep after the deploy: **70/70 pages clean**. `npm audit`: 0.
- `/api/stats` 229/14/24-7/`database`; D1 remote 229 resources, 0 pending, 0
  test rows, 1 open report.

**Known note (not caused by this deploy):** `/operations/` scores CLS 0.122 in
mobile Lighthouse. The app is client-rendered into an empty `#ops-app`, so the
following section shifts when the PIN/setup screen mounts. It is an internal,
PIN-gated staff tool, not a public page, and the export change did not touch
layout. Fixing it properly means server-rendering the PIN/setup shell (one
source of truth, with the client reusing it) — a follow-up, not a regression.

**Git/blocker:** commit `8a06e4d` on
`fix/report-closed-moved-and-ops-backup`, fast-forward merged to local `main`
(**87 ahead, 0 behind** of `origin/main`). `git push origin main` is blocked
by the cron approval gate (no user present; not retried by another route), so
the remote sync and any CI/Dependabot run wait for a human. Production carries
the change and is verified.

**Recommendations:**

1. Human-push `main` (87 commits) and let Actions/Dependabot run (`gh` is not
   installed here).
2. `/operations/` CLS 0.122: server-render the PIN/setup shell so the first
   paint includes it; the internal tool then reaches CLS 0 without a layout
   change. Low risk if the client reuses the same markup.
3. Resolve or document-close report #1 (`res-1`, no reporter contact since
   2026-11-13).
4. Human decision on the two empty gig/marketplace boards (staff post real
   listings, or distinguish "table exists but empty" from "table missing").
5. Staff data entry for the eight never-verified candidates, or hold 033–040
   through review/publish.
6. Human decisions on the two co-location pairs (`res-gas-brev-4`/`039`; whether
   `038` carries the co-location note).
7. Wishlist stock counts (19 `available: null`) or confirm intentional
   unstocked — the page already renders "Not reported" for null.
8. Optional `TURNSTILE_SECRET`; `CRM_OPPORTUNITIES_URL` only if the CRM feed is
   wanted instead of the Workforce Hub.
9. Directory SSR pagination stays on watch only: clean TBT is 290ms, inside the
   290–420ms band.
10. Correction to the run-45 record: `/reports/` **is** in the generated
    sitemap (70 URLs) and has no `noindex`. The run-45 note said it was not.
    The policy question (public-with-redaction vs Cloudflare Access) is
    unchanged; this run only fixes the record.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the
`/reports/` Access-vs-public decision (redaction is done; Access remains a
choice), the empty-boards decision, data entry for the 8 candidates, the
co-location decisions, report #1, Turnstile/CRM options, directory SSR
pagination (watch only), and now the `/operations/` shell-render CLS fix.
Retired — the "report for a removed listing returns 404" gap (fixed and
regression-tested locally and against production, with the test row cleaned up);
the assumption that the ops backup needed no metadata (it now carries
`schema_version`/`generated_at` and the round trip asserts it); the run-45
"sitemap" claim (corrected above).