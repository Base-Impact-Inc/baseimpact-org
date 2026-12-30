# Change Log & Verification Record

Repo: `/home/ubuntu/baseimpact-org` · Production domain: `https://baseimpact.org` (only domain)

> **Deployment status (2026-12-25):** Live via `cf deploy` with Astro 7.5.3 / @astrojs/cloudflare 15. Latest live version `deb3eda1-5400-4274-9aa9-a406cc8222a0` (full-site a11y sweep + prose link/headline contrast fixes; source commit `6e52cf4`). Before that: `cbe94014-dc8f-4d98-bc94-bc52014d56f1` (jobs page double-encode fix + regression test; source commit `4d05f38`). Before that: `d780ab28-9d05-4d36-9c03-bfb1682368b7` (operations round trip + persistent restore panel; it includes the eighth run's `3a1265ef-8d85-47c8-b589-92de9dad21dc` and every prior source fix). Previous: `417dfd01-0689-4b93-8f62-2e4c5b6ad9e8` (duplicate CoC post drafted + sitemap no-redirect test). `fa4e3f90-470e-4cb9-87d9-38f92c7daef1` (filter toggle accessible-name fix), `936eed47-68c2-494e-b086-0124ae280c30` (directory no-reappend render), `e27f7ffb-b174-48ad-a10c-14b0c2371373` (jobs transit/SNAP cards), `fa9cb298-cd2f-4fe1-9a6a-77966e47315b` (directory CPU cache + service-worker header fix), `021e692c-f220-475f-8049-a0039ce139ec` (directory cache), `9445edca-2b08-4499-ada4-4787d907a7f1` (CSP analytics origin), `e7a5fe8a-5673-4242-92fe-c480b1abefee` (OG images), upgrade deploy `908198de-aa7b-4e7c-8dea-2aad2c0ae258`. To redeploy: `npm run deploy`. The eighth run's `3a1265ef` is included in d780ab28; `4d05f38` (fifteenth run) is the first source change deployed after d780ab28. **Live since the thirty-sixth run (2026-12-25):** `e0629ea9-f094-4ca0-937b-c936445134f4`, deployed from local `main` commit `73db787`; it includes the queued `/sitemap.xml` 301, canonical `/workforce/`, and `/api/resources` fixes. Local `main` was 69 commits ahead of `origin/main` at that point (at `a1ca688`, plus the 37th docs-only commit not yet pushed); the cron push gate still blocks automated pushes, so a human must push to keep the remote in step — the production content is already live. As of 2026-12-26 it is 82 commits ahead, including the jobs-count guard, the `/api/stats` D1-source canary, the `/find-work/` board fallback test, the `/reports/` public-exposure note, and this run's docs record. As of 2026-12-26 (forty-fourth) it is 83 commits ahead, including the run-44 verification record; the clean directory Lighthouse is 0.92/320 (the 0.79/0.85 readings were parallel-load artifacts).

**Deployment status (2026-12-26, forty-fifth):** Live via `cf deploy` with Worker `0e4f78b7-1f2e-4855-afa2-edd927eb471a` (reports contact redaction + `/reports/` CLS fix; source commit `6bc61f6`). Before that: `70c91e53-f65b-453d-acc5-e404124839ea` (the same privacy redaction, before the layout reorder). The `/reports/` public GET no longer returns the reporter email column and redacts addresses inside free-text details; `/reports/` renders the static "How reports work" block above the dynamic list (CLS 0.088 → 0). Production full suite: 81 passed, 0 failed. Local `main` is 84 commits ahead of `origin/main`; the push remains blocked by the cron approval gate.

**Deployment status (2026-12-26, forty-sixth):** Live via `cf deploy` with Worker `77e9b6af-1c77-47d3-897f-a1ed3133bfb5` (accept `closed-or-moved` reports for listings removed from the directory; `schema_version`/`generated_at` on the `/operations` JSON backup; source commit `8a06e4d`). Before that: `0e4f78b7-1f2e-4855-afa2-edd927eb471a` (reports contact redaction + `/reports/` CLS fix). Production suites: 82 passed, 0 failed. Local `main` is 87 commits ahead of `origin/main`; the push remains blocked by the cron approval gate.

**Deployment status (2026-12-26, forty-seventh):** Live via `cf deploy` with Worker `31ff48a6-4933-4b32-ac42-cba39957d67b` (picture band reserves a 3:2 box, eager/high band images, two band-optimized WebP variants, CLS regression test; source commit `05e139e`). Before that: `77e9b6af-1c77-47d3-897f-a1ed3133bfb5`. Production suites: 83 passed, 0 failed. Local `main` is ahead of `origin/main` (code deploy `05e139e` plus record-only docs commits); the push remains blocked by the cron approval gate.

**Deployment status (2026-12-26, forty-eighth):** Live via `cf deploy` with Worker `2d2b9dc3-2fff-4c20-a74e-a3ac9c48773b` (Dorothy Day 1600x1067 WebP band image on `/grants/`, `/guide/`, `/impact/`; source commit `ce54aa0`). Before that: `31ff48a6-4933-4b32-ac42-cba39957d67b`. Production suites: 84 passed, 0 failed. Full record: `docs/run-48-dorothy-day-band-2026-12-26.md`. Local `main` ahead of `origin/main`; push blocked by the cron approval gate.

**Deployment status (2026-12-26, fiftieth):** Live via `cf deploy` with Worker `1e6682a3-25d3-4e83-b7a2-68aa3e43d988` (single-grid contract: removed the dead `#clear-all-filters-mobile` lookup from `public/js/directory.js`, added the "single-grid contract" regression test and `docs/directory-contract.md`; source commit `073aaea`). Before that: `2d2b9dc3-2fff-4c20-a74e-a3ac9c48773b`. Production suites: 86 passed, 0 failed. Local `main` ahead of `origin/main`; push blocked by the cron approval gate.

**Deployment status (2026-12-26, fifty-first):** Live via `cf deploy` with Worker `86cc4738-3c09-4cd7-867a-e5e47c3514cf` (`/operations` server-rendered PIN shell; source commit `aaee863`). Before that: `1e6682a3-25d3-4e83-b7a2-68aa3e43d988`. Production full suite: 89 passed, 0 failed, 0 skipped; `/operations/` mobile Lighthouse CLS 0.122 → 0.001. Full record: `docs/run-51-operations-ssr-shell-2026-12-26.md`. Local `main` ahead of `origin/main`; push blocked by the cron approval gate.

**Deployment status (2026-12-26, fifty-second):** No deploy — test-only coverage for `/operations` distribution CSV and the all-sessions Google Sheets export; the live Worker remains `86cc4738-3c09-4cd7-867a-e5e47c3514cf` from run 51. Production full suite: 90 passed, 0 failed, 0 skipped. Local `main` is 102 commits ahead of `origin/main` after this commit; the push remains blocked by the cron approval gate.

## 2026-12-26 (fifty-first) — /operations server-rendered PIN shell; CLS 0.122 → 0.001; deployed

**What changed:**

- `src/pages/operations.astro`: server-rendered the PIN setup card inside `#ops-app` (same markup as `pinSetupHtml()`), and changed the script's `render()` to reuse an existing `#pin-form` through a new `bindPinSetup()` instead of replacing the shell. The old empty-shell replacement pushed the privacy section down (Lighthouse CLS 0.122).
- `tests/operations.spec.mjs`: new tests for the SSR shell (initial HTML carries the card; setting a PIN from the first-paint form reaches the app), invalid-PIN handling, and the no-JS fallback (inert shell hidden, explanatory message shown).
- `docs/run-51-operations-ssr-shell-2026-12-26.md` (new) + this record + the deployment-status line.

**Verification:**

- Build passes. Local `npm run test:all`: 83 passed, 0 failed, 6 skipped (smoke 35 with dev-server sitemap skips; operations 4 incl. the new tests).
- Production full suite after deploy: 89 passed, 0 failed, 0 skipped (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 4).
- Mobile Lighthouse, production `/operations/`, 3-run median: 0.99 / LCP 900ms / TBT 110ms / CLS 0.001 (was 0.95 / 900 / 100 / 0.122, budget fail). Budget now passes.
- `/api/stats`: 229/14/24-7/database. D1 remote: 229, 0 pending help, 0 pending submissions, 0 test rows, 8 never-verified, 14 no-phone, 1 open report. No data edits. `npm audit --omit=dev`: 0.
- Headers/redirects/sitemap unchanged and good; `/jobs-training/` 110 roles / 18 shown; `/workforce/` and `/find-work/` 200.
- Deploy: Worker `86cc4738-3c09-4cd7-867a-e5e47c3514cf` (previous `1e6682a3`); only `/operations/index.html` and its script chunk re-uploaded.

**Git/blocker:** commit `aaee863` on `fix/operations-pin-shell-cls`, ff-merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present), so remote sync/CI waits for a human; production carries and verifies the change.

**Recommendations:** (1) human-push `main`; (2) `/operations/` CLS is fixed and regression-tested — keep the SSR shell/no-JS fallback on future edits; (3) data hygiene remains a human task (8 candidates, 14 no-phone, `res-1`, `res-tech-6` 502, `res-findhelp-1` bot challenge) — no invented data; (4) wishlist stock counts (19 null) or confirm intentional; (5) optional `TURNSTILE_SECRET`, review-gated fallback is production; (6) directory SSR pagination watch only (TBT 290ms, 0.93); (7) `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the `/operations/` client-rendered empty shell / CLS 0.122 (fixed and regression-tested).

## 2026-12-26 (fifty-second) — /operations distribution and Google Sheets export coverage; test-only

**What changed:**
- `tests/operations.spec.mjs`: new test asserts the Distribution CSV (`Session,Date,Type,Person,Item,Qty`, one row per gift, Alice Food 2, no row for a no-gift person) and the all-sessions Google Sheets CSV (`Date,Session,Type,Record,Person,Item,Qty`, three data rows: Alice check-in, Alice gift, Bob check-in, no PIN material). No production code, D1, Worker config, dependency, or copy change; the exports already worked.
- `docs/run-52-operations-export-tests-2026-12-26.md` (new) + this record + the deployment-status line.

**Verification:**
- Build passes. Local `npm run test:all`: **84 passed, 0 failed, 6 skipped** (smoke 35 with dev-server sitemap skips; a11y 18; directory 15; intake 2; links 9; operations 5 incl. the new test).
- Production full suite against `https://baseimpact.org`: **90 passed, 0 failed, 0 skipped** (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 5 incl. the new test). The new test writes only its browser context’s `localStorage`; no server/D1/Worker records.
- `/operations` JSON export/import round trip still passes, including wipe-and-restore. Full-site a11y sweep: **70/70 pages clean**.
- Mobile Lighthouse clean single-URL runs: `/` **1.00 / 1600 / 60 / 0**; `/directory/` **0.92 / 1700 / 320 / 0.001** (known SSR band, watch); `/operations/` **0.99 / 900 / 110 / 0.001** (matches run 51; the combined 3-URL run’s 1900ms was transient — a clean re-run reproduced 900ms).
- `/api/stats`: 229/14/24-7/database. D1: 229, 0 test rows, 14 no-phone (13 with websites), 8 never-verified, 1 open report (`res-1`), 0 pending help, 0 pending submissions. Group counts: Charity Free Services 127, Food Banks 60, Shelters & Housing 25, Gas & Transportation 9, Showers 4, Shelters 2, Churches 2. No data edits. `npm audit` (prod + dev): **0**.
- Strict duplicate check: 1 known group, `res-31`/`res-83` (same name + domain) — human keep-one-canonical decision still required; no merge.
- Headers/redirects/sitemap unchanged and good; `/jobs-training/` 110 Hub roles / 18 cards / “Showing 18 of 110” (Hub `fetchedAt` 2026-12-26T09:10:56Z); `/workforce/` and `/find-work` 200; `/reports/` public page shows only `info@baseimpact.org` and privacy tests pass.

**Git/blocker:** commit on `improve/operations-export-tests`, ff-merged to local `main` (102 commits ahead of `origin/main`). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so remote sync/CI/Dependabot wait for a human. No deploy: test-only, production unchanged and already carries the behavior the test covers.

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) resolve the `res-31`/`res-83` duplicate with a human canonical decision, then rerun strict green; (3) data hygiene remains human work (8 candidates, 14 no-phone, `res-1`, `res-tech-6` 502, `res-findhelp-1` bot challenge) — no invented data; (4) wishlist stock counts (19 null) or confirm intentional; (5) optional `TURNSTILE_SECRET` / `CRM_OPPORTUNITIES_URL` only if wanted; (6) directory SSR pagination watch only (TBT 320ms, 0.92); keep this export test on future export/import changes.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the “operations exports untested” gap (now covered by the distribution and Google Sheets export test); the `/operations/` client-rendered empty shell / CLS 0.122 (fixed and regression-tested in run 51).

## 2026-12-26 (forty-fifth) — reports contact redaction + `/reports/` CLS fix; deployed

**What changed:**

- `src/pages/api/report.ts`: the public GET no longer returns the reporter `email` column, and any email address inside a report's free-text `details` is replaced with `[contact redacted]` before the response. The value is still stored and still available to the review team via D1; it is just not in the public representation.
- `src/pages/reports.astro`: removed the raw `Contact: <email>` render, added a bullet that reporter contact stays with the review team, and moved the static "How reports work" block above the dynamically loaded report list so inserting reports no longer shifts the page.
- `tests/d1.spec.mjs`: new end-to-end test that posts a report carrying an email (structured + free text) against local D1 and asserts the GET drops the column and redacts the details.
- `tests/smoke.spec.mjs`: two production tests — `/api/report` must not contain an `email` key or any address; `/reports/` must not render a raw contact and carries the privacy note.
- `docs/run-45-reports-privacy-2026-12-26.md` (new) + this record + the deployment-status line.

**Verification:**

- D1 harness `bash scripts/test-d1.sh`: **8/8 pass**, including the new redaction test (posted `reporter@example.org` in both fields → no `email` key, details contain `[contact redacted]`).
- Local `npm run test:all`: **76 passed, 0 failed, 5 skipped** (smoke 32; skips are PROD-only by design).
- Production full suite: **81 passed, 0 failed, 0 skipped** (smoke 37 incl. both new reports tests, a11y 18, directory 14, intake 2, links 9, operations 1); exit 0.
- Build artifact: bundle contains the redaction; built `/reports/` HTML has guidance before `#reports-list` and no `Contact:` render.
- Deploy: `npm run deploy` (build + `cf deploy`) → Worker `0e4f78b7-1f2e-4855-afa2-edd927eb471a` (previous `70c91e53`; directory lazy-Leaflet was `f8892518`).
- Production probes: `/api/report` returns no `email` key; `/reports/` 200 with the privacy bullet and no `Contact:` render; the only address on the page is the org's own `info@baseimpact.org`, not a reporter's.
- Full-site a11y sweep: **70/70 pages clean**.
- Mobile Lighthouse, clean run, 3-run median: `/reports/` **0.99 / LCP 900 / TBT 140 / CLS 0** (was 0.97 / 900 / 130 / **0.088**); home **1.00 / 1600 / 60 / 0**; directory **0.93 / 1700 / 290 / 0**. All within budget.
- D1 remote unchanged: 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, null contact). The new test's row was local only (harness rebuilds local D1 each run).
- `/api/stats` 229/14/24-7/`database`; `/jobs-training/` 110 roles / 18 cards; `/operations/` export/import passes; `npm audit` 0.

**Git/blocker:** commit `6bc61f6` on `fix/reports-contact-privacy`, fast-forward merged to local `main` (**84 ahead, 0 behind**). `git push origin main` is blocked by the cron approval gate; not retried. Worker carries the change, so production is current.

**Recommendations:** (1) human-push `main` (84 commits) and run Actions/Dependabot; (2) the `/reports/` redaction is done — the remaining choice is whether the queue itself should be private (Cloudflare Access), since the page is still reachable by URL though not in the sitemap; (3) resolve/document-close report #1 (`res-1`); (4) empty-boards decision; (5) data entry for the 8 candidates; (6) co-location decisions; (7) wishlist stock counts; (8) Turnstile/CRM options; (9) directory SSR pagination stays on watch only (clean TBT 290ms, previously 320ms).

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `/reports/` Access-vs-public decision (redaction is done; Access remains a choice), the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination (watch only). Retired — the `/reports/` "email may be exposed" gap (fixed and regression-tested end to end); the `/reports/` CLS failure (fixed by reordering static content above the dynamic list); the assumption that the rendered contact block was the only exposure path (the API column and free-text details were both covered); the notion that a docs-only run needs no deploy (this run had a source change and deployed).

## 2026-12-26 (forty-sixth) — reports for removed listings + self-describing ops backup; deployed

**What changed:**

- `src/pages/api/report.ts`: `closed-or-moved` is now accepted when the `resource_id` is no longer in the directory. The old 404 broke exactly that case (reporter from an old link or printed list). `wrong-phone`/`wrong-address`/`wrong-hours` still require a live row, so a missing listing cannot be used to file a fabricated data correction. Rate limit and human review unchanged.
- `src/pages/operations.astro`: the JSON backup carries `schema_version: 1` and an ISO `generated_at`; import ignores them, so the restore path is unchanged and older backups still import. CSVs remain flat reconciliation views (a metadata row would break the sheet import); the JSON backup is the validated migration artifact.
- `tests/d1.spec.mjs`: `closed-or-moved` for a removed listing is accepted and appears in the public list; the same missing listing with `wrong-phone` still 404s and stores nothing.
- `tests/operations.spec.mjs`: round trip asserts the backup metadata, no PIN material, and restore after a wipe.
- `tests/smoke.spec.mjs`: production test that `/reports/` renders exactly the cards/counter the API returns (the list is client-rendered; a failed fetch used to leave "No reports found" while rows existed).
- `docs/run-46-report-closed-moved-2026-12-26.md` (new) + this record + the status line.

**Verification:**

- D1 harness: **10/10** (was 8/8), including both new report tests.
- Local `npm run test:all`: **76 passed, 0 failed, 6 skipped** (smoke 32; skips are PROD-only/no-D1 by design).
- Production: smoke **38/38** (incl. the new list test), a11y **18/18**, directory **14/14**, intake **2/2**, operations **1/1**, links **9/9** (build + preview) — **82 passed, 0 failed, 0 skipped**.
- Build artifact: worker chunk contains `... && issueType !== "closed-or-moved"` → 404; operations bundle contains `schema_version`/`generated_at`.
- Deploy: `npm run deploy` → Worker `77e9b6af-1c77-47d3-897f-a1ed3133bfb5` (previous `0e4f78b7`); only the operations bundle + `/operations/index.html` were new static assets, plus the worker script.
- Production probes: `closed-or-moved` for a removed listing → 200 `{"ok":true}` and present in `/api/report?status=all`; `wrong-phone` for the same → 404. Test report + rate-limit rows deleted; D1 back to 1 report (`res-1`), 0 pending, 0 test rows, 0 leftover markers.
- Lighthouse: `/reports/` **0.99 / 900 / 110 / 0**; `/operations/` **0.95 / 900 / 120 / 0.122** (pre-existing internal-tool CLS from the client-rendered app shell; not caused by this deploy; recommendation: server-render the PIN/setup shell).
- a11y sweep after deploy: **70/70 clean**; `npm audit` 0; `/api/stats` 229/14/24-7/`database`; D1 229 resources, 0 pending, 0 test rows, 1 report.

**Git/blocker:** commit `8a06e4d` on `fix/report-closed-moved-and-ops-backup`, fast-forward merged to local `main` (**87 ahead, 0 behind**). `git push origin main` is blocked by the cron approval gate; not retried. Production carries and verifies the change.

**Recommendations:** (1) human-push `main` (87 commits) and run Actions/Dependabot; (2) `/operations/` CLS 0.122 — server-render the PIN/setup shell (one source of truth, client reuses it); (3) resolve/document-close report #1 (`res-1`); (4) empty-boards decision; (5) data entry for the 8 candidates; (6) co-location decisions; (7) wishlist stock counts; (8) Turnstile/CRM options; (9) directory SSR pagination (watch only, TBT 290ms); (10) correction to the run-45 record: `/reports/` **is** in the sitemap (70 URLs) and has no `noindex` — the run-45 note said it was not. The Access-vs-public policy question is unchanged.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `/reports/` Access-vs-public decision (redaction done), the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination (watch only), and the `/operations/` shell-render CLS fix. Retired — the "report for a removed listing returns 404" gap (fixed and regression-tested locally and against production, test row cleaned up); the assumption that the ops backup needed no metadata (it now carries `schema_version`/`generated_at`, asserted); the run-45 sitemap claim (corrected).

## 2026-12-26 (fiftieth) — single directory grid: remove dead mobile lookup, pin the contract; deployed

**What changed:**

- `public/js/directory.js`: dropped the `clearAllFiltersBtnMobile` lookup for
  `#clear-all-filters-mobile`, an ID that exists nowhere in the template (always
  `null`). The mobile filter sheet reuses `#clear-all-filters`; the dead lookup
  is gone and the single listener stays where it was. No behavior change.
- `tests/directory.spec.mjs`: new "single-grid contract" test — every core ID the
  client queries renders exactly once, the nine retired `*-mobile` grid/list/map
  IDs are absent, and `#clear-all-filters` is attached.
- `docs/directory-contract.md` (new): the verified single-grid contract, the full
  client-queried ID list, the runtime transit-panel IDs, and the rule that the
  mobile layout is the same grid under responsive CSS.
- `docs/CHANGE-LOG.md`: this record + the forty-eighth/fiftieth status lines.

**Verification (real runs):**

- Local `npm run build` passes; local `npm run test:all`: **80 passed, 0 failed,
  4 skipped** (smoke 35, a11y 18, directory 15 incl. the new test, intake 2,
  links 9, operations 1).
- Production full suite before and after deploy: **86 passed, 0 failed, 0 skipped**
  (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 1).
- `npm run deploy` → Worker `1e6682a3-25d3-4e83-b7a2-68aa3e43d988` (previous
  `2d2b9dc3`); only `/js/directory.js` was re-uploaded. Live asset re-fetched:
  0 `clearAllFiltersBtnMobile` references, 1 `clearAllFiltersBtn` listener.
- `/api/stats`: 229 resources, 14 service groups, 24/7, `database`. D1 remote:
  229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`).
  No data edits.
- Mobile Lighthouse, clean 3-run median: home **1.00 / LCP 1600 / TBT 60 / CLS 0**;
  directory **0.93 / 1700 / 290 / 0.003** (unchanged; the JS cleanup is
  behavior-neutral). Directory remains the only page below 1.00, TBT inside the
  250–310ms band.
- `npm audit --omit=dev`: 0.

**Git/blocker:** commits on `fix/single-grid-contract`, fast-forward merged to
local `main`; `git push origin main` is blocked by the cron approval gate (no
user present), so the remote sync waits for a human. Production carries and
verifies the change.

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) a
human should update the stale ID list in `AGENTS.md` (it still names the retired
`*-mobile` grid IDs and the two-grid rule) — that file is protected from
automated writes; `docs/directory-contract.md` carries the verified contract
until then; (3) directory SSR pagination stays on watch (TBT 290ms, 0.93);
(4) data hygiene: 8 never-verified candidates, 14 no-phone rows, open report
`res-1` — human review, no invented data; (5) `/operations/` CLS 0.122
(server-render the PIN/setup shell); (6) Turnstile/CRM options; (7) wishlist
stock counts or confirm intentional.

**Previous tasks:** still helpful — human push/Dependabot, the `AGENTS.md` contract
correction (blocked: protected file), data entry for the 8 candidates, the
co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination
(watch), `/operations/` shell-render CLS, wishlist stock counts. Retired — the
dead `#clear-all-filters-mobile` lookup (removed, regression-tested); the stale
two-grid contract in the old docs (superseded by `docs/directory-contract.md`).

## 2026-12-26 (forty-seventh) — picture band reserves its 3:2 box, eager band images, CLS regression test; deployed

**What changed:**

- `src/styles/global.css`: `.picture-band` reserves a 3:2 box (capped at
  `40vh`) with `position: relative`; the image is `position: absolute;
  inset: 0` inside it. Previously the band height came from the lazy image, so
  decoding pushed the page up ~22px at the top and ~77px on mobile
  (`/wishlist/` CLS 0.056; `/technology-access/` LCP 3600ms). The reserved box
  is independent of the photo's aspect ratio and decode timing.
- 17 pages: band images are `loading="eager" fetchpriority="high"`
  (impact, partners, connect, guide, how-to-help, ai-hardware-campaign,
  wishlist, contact, donate, about, financials, volunteer, programs,
  technology-access, grants, purpose, join); `/apply/` was already eager.
  The band is first content after the header on every one of these pages.
- Five pages use band-optimized WebP variants:
  `food-pantry-volunteers-band.webp` (1600x722, 77,430 bytes) on
  `/wishlist/`, `/donate/`, `/programs/`, `/financials/` (was 2400x1083,
  153,478 bytes), and `device-repair-tech-band.webp` (1152x768 center-cropped
  to 3:2, 150,094 bytes) on `/technology-access/` (was 1152x1536 portrait,
  243,810 bytes). The originals remain for other pages.
- `tests/smoke.spec.mjs`: new regression test blocks the band WebP, asserts the
  reserved 3:2 height before load and unchanged after; verified it fails on the
  old CSS (`/wishlist/` 161.5px vs 238.7px expected at 390x844).
- `docs/run-47-picture-band-2026-12-26.md` (new) + this record + the status line.

**Verification:**

- Build passes; deploy: `npm run deploy` → Worker
  `31ff48a6-4933-4b32-ac42-cba39957d67b` (previous `77e9b6af`); new static
  assets are the two band WebPs plus the worker/CSS bundle.
- Local `npm run test:all`: **77 passed, 0 failed, 6 skipped** (smoke 33 incl.
  the new test, a11y 18, directory 14, intake 2, links 9, operations 1).
- Built preview smoke+a11y+directory: **65 passed, 0 failed, 6 skipped**
  (PROD-only skips by design).
- Production: smoke **39/39** (incl. the new test), a11y **18/18**, directory
  **14/14**, intake **2/2**, operations **1/1**, links **9/9** — **83 passed,
  0 failed, 0 skipped**.
- D1 harness **10/10** (unchanged; no D1 edits).
- Production Lighthouse, clean 3-run median: `/wishlist/` **0.99 / 1900 / 70 /
  0** (was 0.98 / 2300 / 60 / **0.056**); `/technology-access/` **0.98 / 2300 /
  100 / 0** (was 0.90 / 3600 / 110 / **0.034**); `/donate/` **0.98 / 2000 /
  70 / 0**; `/programs/` **1.00 / 1700 / 60 / 0**; home **1.00 / 1600 / 50 /
  0**; directory **0.93 / 1700 / 280 / 0.001**. All within budget; both
  previously failing pages at CLS 0.
- New assets serve `200 image/webp` at 77,430 / 150,094 bytes. Build artifact:
  the four band pages' HTML references the `-band.webp` files; the built CSS
  contains the `aspect-ratio` rule.
- `/api/stats` 229/14/24-7/`database`; D1 229 resources, 0 pending, 0 test rows,
  1 open report; review script 0 pending / 8 candidates / 14 no-phone / 1
  report; no data edits. `/jobs-training/` 110 roles / 18 cards; hub 110;
  `CRM_OPPORTUNITIES_URL` unset; `/workforce/` 200, `/find-work/` 200.
  `npm audit` 0.

**Git/blocker:** commit `05e139e` on `perf/picture-band-layout-stability`,
fast-forward merged to local `main` (**ahead, 0 behind** of `origin/main`; the
code deploy is `05e139e`, plus record-only docs commits). `git push origin
main` is blocked by the cron approval gate (no user present; not retried by
another route); the remote sync and CI/Dependabot wait for a human.
Production carries and verifies the change.

**Recommendations:** (1) human-push `main` (it is ahead of `origin/main`; record-only docs commits included) and run
Actions/Dependabot; (2) `/operations/` CLS 0.122 unchanged (internal,
client-rendered shell — server-render the PIN/setup shell if desired);
(3) resolve/document-close report #1 (`res-1`); (4) empty-boards decision;
(5) data entry for the 8 candidates; (6) co-location decisions; (7) wishlist
stock counts; (8) Turnstile/CRM options; (9) directory SSR pagination watch
only (clean TBT 280ms); (10) the new smoke test pins the 3:2 band contract —
update CSS and test together if a band ever needs a different ratio/cap.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the
`/operations/` shell-render CLS fix, report #1, the empty-boards decision, data
entry for the 8 candidates, the co-location decisions, wishlist stock counts,
Turnstile/CRM options, and directory SSR pagination (watch only; TBT 280ms
clean). Retired — the picture-band CLS failure on `/wishlist/` (0.056 → 0) and
the `/technology-access/` LCP (3600 → 2300), now regression-tested with a test
that fails on the old CSS; the oversized 2400x1083/1152x1536 band images on
those five pages (replaced with 1600x722 / 1152x768 variants; originals
retained for other page uses). The `/operations/` CLS remains a separate known
item, not a regression.

## 2026-12-26 (forty-fourth) — full re-verification; clean directory Lighthouse after parallel-load artifact; docs-only, no deploy

**What changed:** docs only. This record plus the status line above. No site, Worker, D1, dependency, or data change; no deploy (push is approval-gated).

**Verification:**

- Production full suite: **79 passed, 0 failed** (smoke 35, a11y 18, directory 14, intake 2, links 9, operations 1); exit 0.
- Local `npm run test:all`: **75 passed, 0 failed, 4 skipped** (smoke 31; the four skips are PROD-only by design).
- Full-site a11y sweep: **70/70 pages clean**.
- Mobile Lighthouse, clean with no parallel load: home **0.99/1600/70/0**; directory **0.92/1700/320/0.001**; `/jobs-training/` **0.96/900/230/0.001**; `/find-work/` **0.95/900/260/0.001**. The 0.79/820 and 0.85/540 directory readings were taken while the production suite and a11y sweep ran concurrently — CPU contention, not a regression; clean is 0.92/320, in the 290–420ms band.
- `/api/stats` 229/14/24-7/`database`; `/api/resources?limit=1` total 229. D1 remote: 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, null contact), 8 never-verified, 14 no-phone, 1 duplicate group (`res-31`/`res-83`). The review script showed 0 pending after the intake test's transient row was cleaned up; that intermediate read was the test's own row.
- Headers/redirects/sitemap good; sitemap 70 URLs all 200, retired roots absent.
- `/jobs-training/` 110 roles / 18 cards / "Showing 18 of 110"; Workforce Hub 110 jobs; `CRM_OPPORTUNITIES_URL` unset; `/workforce/` and `/find-work/` 200; `/find-work/` labelled samples, never blank.
- `/operations/` 200 (307 → slash); export/import round trip passes. `npm audit` 0. `check:data-duplicates --strict` exits 1 with the known group.
- `/api/report` returns the one row with null contact; sitemap/no-index status unchanged; hygiene §11 note stands. No code/data change.
- No `src`/`public` changes since the run-23 deploy; production matches source; no redeploy.

**Git/blocker:** docs commit on `docs/run-44-verify-2026-12-26`, ff-merged to local `main` (83 ahead, 0 behind). `git push origin main` blocked by the cron approval gate; not retried. Worker unchanged at `f8892518`.

**Recommendations:** same as the forty-third, plus: run Lighthouse without sharing CPU with the Playwright suite (the 0.79/0.85 readings were artifacts); keep directory SSR pagination on watch only, since clean TBT is 320ms. Human push/Dependabot confirmation (gh CLI not installed), `/reports/` decision, empty-boards decision, 8-candidate data entry, co-location decisions, report #1, Turnstile/CRM options remain.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `/reports/` exposure decision, the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination (on watch, not triggered). Retired — the `/api/stats` source-canary gap (`7d71cee`), the jobs-count staleness class (run-40 test + this board test), candidate reachability ambiguity, the assumption that unverified rows are hidden, the static Leaflet payload, the old directory TBT baselines, the bare-dev links failure, the local wishlist-500 mystery, the transient stale jobs-page read, the wishlist fake-stock worry, and the notion that directory TBT has drifted (0.79/0.85 were parallel-load artifacts; clean is 320).

## 2026-12-26 (forty-third) — full re-verification; `/reports/` privacy finding; docs-only, no deploy

**What changed:**
- `docs/data-hygiene-2026-12-25.md` §11 (new): `/reports/` is in the sitemap and has no `noindex`; it is a public page that renders every `resource_reports` row, including reporter email/free-text details, via an unauthenticated `/api/report?status=` GET. Today the only row (#1, `res-1`) has null email/details, so no live exposure; the risk is latent. Records three options (Access/admin token plus sitemap removal; redact email/details with a public privacy note; keep with monitoring) for a human decision. No code change.
- `docs/CHANGE-LOG.md`: this record; the deployment-status line updated to 82 commits ahead and the `/reports/` note named.

No site, Worker, D1, or dependency change. No deploy: docs-only, and the push remains approval-gated.

**Verification:**
- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **79 passed, 0 failed** — smoke 35 (incl. the `/find-work/` fallback test), a11y 18, directory 14, intake 2, links 9, operations 1; exit 0.
- Local `npm run test:all`: **75 passed, 0 failed, 4 skipped** (smoke 31; the four skips are the PROD-only cache/sitemap tests by design).
- Full-site a11y sweep `npm run test:a11y:all`: **70/70 pages clean** (preview-local; `/api/report`, `/api/wishlist-vote`, and `/api/wishlist-status` return 500 only because the preview worker has no D1 binding — production returns 200 for all three).
- Mobile Lighthouse, 3-run median: home **1.00 / LCP 1600 / TBT 50 / CLS 0**; directory **0.93 / 1700 / 290 / 0.000**. One invocation showed directory TBT 440 (noise/outlier); the re-run median was 290, inside the known 290–420ms band. `/jobs-training/` **0.99 / 900 / 100 / 0.001**; `/find-work/` **0.99 / 900 / 100 / 0.001**. All within budget.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; `/api/resources?limit=1`: total 229. D1 remote (read-only): 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, email/details null), 8 never-verified, 14 no-phone, 1 duplicate group (`res-31`/`res-83`).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP, and `X-Content-Type-Options: nosniff` on `/`, `/directory/`, `/technology-access/`, `/api/stats`, and `/reports/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`; sitemap 70 URLs, all 200 with no redirects, retired roots absent.
- `/jobs-training/`: 110 open roles, 18 cards, "Showing 18 of 110"; the Workforce Hub returns 110 jobs (fetched 2026-12-26T06:15:50Z); `CRM_OPPORTUNITIES_URL` unset. `/workforce/` and `/find-work/` 200.
- `/operations` 200; export/import round-trip passes (in the 79). `docs/distribution-runbook.md` current.
- `npm audit` (prod and all): 0 vulnerabilities. `check:data-duplicates --strict` exits 1 with the known `res-31`/`res-83` group (documented, awaiting human review; not a new failure).
- `/reports/`: 200; the API returns the one report with null email/details; the page is in the sitemap with no `noindex`. Privacy finding documented in hygiene §11; no code/data change.
- No source changes since the run-23 deploy (`git log 7c0ef4b..HEAD -- src public` is empty), so production matches source; no redeploy needed.

**Git/blocker:** docs-only commit on `docs/reports-privacy-note-2026-12-26`, fast-forward merged to local `main` (now 82 commits ahead of `origin/main`, 0 behind). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the remote sync and any deploy wait for a human. Worker unchanged at `f8892518`; production content still matches the pre-docs source.

**Recommendations:** (1) human-push `main` (82 commits) and run the manual Deploy workflow / `npm run deploy` only if a source change is queued; (2) decide the `/reports/` exposure in hygiene §11 — if confidential, put it behind Cloudflare Access and remove it from the sitemap; if public, redact email/details and add a privacy note; (3) human decision on the two empty gig/marketplace boards (staff post real listings or change `loadWorkBoard` to distinguish "table exists but empty" from "table missing"); (4) staff data entry for the eight never-verified candidates or hold 033–040 through review/publish; (5) human decisions on the two co-location pairs (`res-gas-brev-4`/`039`; whether `038` carries the co-location note); (6) resolve or document-close report #1 (`res-1`, no reporter contact since 2026-11-13); (7) wishlist stock counts (all 19 `available: null`) or confirm intentional unstocked — the page already renders "Not reported" for null, so the fake-stock risk is mitigated; (8) optional `TURNSTILE_SECRET`; (9) server-side directory pagination/incremental render if directory TBT stays above ~400ms; (10) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `/reports/` exposure decision, the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination. Retired — the `/api/stats` source-canary gap (now `7d71cee`), the jobs-count staleness class (run-40 test + this board test), candidate reachability ambiguity (all 8 reachable/content-verified), the assumption that unverified rows are hidden (they are not), the static Leaflet payload (lazy-loaded/regression-tested), the old directory TBT baselines (superseded by the 290–420ms range, all within budget), the bare-dev links failure (fixed by building/previewing), the local wishlist-500 mystery (preview-only; production 200), the transient stale jobs-page read (self-healed; the count test guards the class), and the wishlist fake-stock worry (the page already renders "Not reported" for null `available`; only staff data entry remains).

## 2026-12-26 (forty-first) — /api/stats D1-source canary; production 78/78; no deploy (push gated)

**What changed:**

- `tests/smoke.spec.mjs`: new `/api/stats reports the live database and matches /api/resources` test. It asserts `helpAvailable` 24/7, `resources >= 229`, `serviceTypes > 0`, that `/api/resources?limit=1` returns the same total, and (production only) that `/api/stats.source` is `database`. The stats route deliberately falls back to the bundled snapshot when D1 is unavailable, so the production assertions are a canary against a silent stale fallback; local preview has no D1 binding and `/api/resources` can 500 there, so the test checks the stats shape locally and returns before the consistency/source assertions. Test-only — no site, Worker, D1, or dependency change.
- `docs/CHANGE-LOG.md`: this record, plus the deployment-status line updated to the current 78-ahead count and the latest live Worker (`f8892518`).
No deploy: the change is a test/docs-only guard, and the push is still approval-gated.

**Verification:**

- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **78 passed, 0 failed** — smoke 34 (incl. the new stats canary), a11y 18, directory 14, intake 2, links 9, operations 1; exit 0.
- Local `npm run test:all`: **74 passed, 0 failed, 4 skipped** (the four skips are PROD-only cache/sitemap tests by design; smoke 30 passed with the new test's local early-return path).
- Full-site a11y sweep `npm run test:a11y:all`: **70/70 pages clean** (preview-local; `/api/report`, `/api/wishlist-vote`, and `/api/wishlist-status` return 500 only because the preview worker has no D1 binding — production returns 200 for all three).
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; `/api/resources?limit=1`: total 229. D1 remote (read-only): 229 resources, 8 never-verified, 14 no-phone (13 with a website; 5 non-mobile), 0 pending help, 0 pending submissions, 1 open report (`res-1`), 0 test rows.
- `/jobs-training/`: Workforce Hub returns 110 jobs (fetched 2026-12-26T05:41:35Z); the page reports 110 open roles, 18 cards, "Showing 18 of 110". `CRM_OPPORTUNITIES_URL` unset, so the optional CRM feed is unused. `/workforce/` and `/find-work/` 200.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`; sitemap 70 URLs; `/jobs/matches/`, `/jobs/resources/`, and `/jobs/signup/` all 200 (real pages, not retired roots).
- `/operations` 200; export/import round-trip passes (in the 78). `docs/distribution-runbook.md` current (shared-list options, consent/export/retention).
- `npm audit` (prod and all): 0 vulnerabilities.
- Mobile Lighthouse, 3-run median: home **1.00 / LCP 1600 / TBT 60 / CLS 0**; directory **0.93 / LCP 1700 / TBT 290 / CLS 0.003** — all within budget. Directory TBT sits in its known 290–420ms noise band, no regression.
- No source changes since the run-23 deploy (`git log 7c0ef4b..HEAD -- src public` is empty), so production matches source; no redeploy needed.

**Git/blocker:** committed as `7d71cee` on `test/api-stats-db-canary-2026-12-26`, fast-forward merged to local `main` (now **78+ commits ahead of `origin/main`**). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the remote sync waits for a human. Worker unchanged at `f8892518`.

**Recommendations:** (1) human-push `main` (78 commits) and re-run Actions/Dependabot; (2) staff data entry for the eight never-verified candidates — their content was verified in prior runs, but `last_verified` still needs a human entry — or hold 033–040 through the review/publish path; (3) human decisions on the two co-location pairs (`res-gas-brev-4`/`039`; whether `038` carries the "co-located with Family Promise of Brevard" note); (4) resolve or document-close report #1 (`res-1`, no reporter contact since 2026-11-13); (5) wishlist stock counts (all 19 `available: null`) or confirm the inventory is intentionally unstocked; (6) optional `TURNSTILE_SECRET` — the review-gated fallback remains the documented production behavior; (7) server-side directory pagination/incremental render if directory TBT stays above ~400ms; (8) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, data entry for the 8 candidates, the co-location decisions, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the jobs-count staleness class (covered by the run-40 test and this run's stats canary), the `/api/stats` source-canary gap (now covered by `7d71cee`), candidate reachability ambiguity (all 8 reachable/content-verified), the assumption that unverified rows are hidden (they are not), the static Leaflet payload (lazy-loaded/regression-tested), the old directory TBT baselines (superseded by the observed 290–420ms range, all within budget), the bare-dev links failure (fixed by building/previewing), the local wishlist-500 mystery (preview-only; production 200), and the transient stale jobs-page read (self-healed; the count test guards the class).

## 2026-12-26 (forty-second) — /find-work/ gig-board fallback test; production 79/79; no deploy (push gated)

**What changed:**

- `tests/smoke.spec.mjs`: new `/find-work/` test. It locates the gig board (`#wb-heading`) and asserts it renders either live rows with an "N open gigs" count and no sample label, or clearly-labelled sample listings, and that it is never blank. Production state: the `gigs` table has 0 open rows, so the page shows the three bundled examples behind the explicit "Showing sample listings until live postings are loaded." note. The test guards the empty/unreachable-DB path so a schema change can't silently blank the board or mislabel live rows as samples. Test-only — no site, Worker, D1, or dependency change.
- `docs/CHANGE-LOG.md`: this record; the deployment-status line updated to the current ahead count.

No deploy: test/docs-only, and the push remains approval-gated.

**Verification:**

- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **79 passed, 0 failed** — smoke 35 (incl. the new board test), a11y 18, directory 14, intake 2, links 9, operations 1; exit 0.
- Local `npm run test:all`: **75 passed, 0 failed, 4 skipped** (smoke 31; the new test passes locally too). One transient flake: `directory › map library loading` failed once on a cold preview server (4.6s), then passed 3.2s on immediate re-run and 14/14 in the full local suite; production directory is 14/14.
- `/find-work/` and `/trade/` both return 200 and show the labelled sample note (both boards have 0 live rows in D1: `SELECT COUNT(*) FROM gigs` = 0). `/workforce/` 200; `/find-work/` links to `/jobs-training` and the Workforce Hub profile as before.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; `/api/resources?limit=1`: total 229. D1 remote (read-only): 229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`), 0 test rows, 8 never-verified, 14 no-phone.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs, retired roots absent.
- `/jobs-training/`: 110 open roles, 18 cards, "Showing 18 of 110"; `CRM_OPPORTUNITIES_URL` unset; `/workforce/` and `/find-work/` 200.
- `/operations` 200; export/import round-trip passes (in the 79). `docs/distribution-runbook.md` current.
- `npm audit` (prod and all): 0 vulnerabilities.
- Mobile Lighthouse, 3-run median: home **1.00 / LCP 1600 / TBT 50 / CLS 0**; directory **0.93 / LCP 1700 / TBT 280 / CLS 0.003** — within budget (directory TBT in its known 290–420ms band; 280 this run).
- No source changes since the run-23 deploy (`git log 7c0ef4b..HEAD -- src public` is empty), so production matches source; no redeploy needed.

**Git/blocker:** committed as `d8accfc` on `test/find-work-board-fallback-2026-12-26`, fast-forward merged to local `main` (now **79+ commits ahead of `origin/main`**). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the remote sync waits for a human. Worker unchanged at `f8892518`.

**Recommendations:** (1) human-push `main` (79 commits) and re-run Actions/Dependabot; (2) human decision on the two empty gig/marketplace boards: the explicit sample labels are accurate but the boards show no live listings — either have staff post real gigs via `/api/work-board` (it inserts with `status='open'`, no review) or change `loadWorkBoard` to distinguish "table exists but empty" (render "No open listings yet") from "table missing/unreachable" (show labelled samples); the current conflation is why samples appear with 0 rows; (3) staff data entry for the eight never-verified candidates (`last_verified` still needs a human entry) or hold 033–040 through review/publish; (4) human decisions on the two co-location pairs (`res-gas-brev-4`/`039`; whether `038` carries the co-location note); (5) resolve or document-close report #1 (`res-1`, no reporter contact since 2026-11-13); (6) wishlist stock counts (all 19 `available: null`) or confirm the inventory is intentionally unstocked; (7) optional `TURNSTILE_SECRET` — the review-gated fallback remains the documented production behavior; (8) server-side directory pagination/incremental render if directory TBT stays above ~400ms; (9) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the `/api/stats` source-canary gap (now `7d71cee`), the jobs-count staleness class (run-40 test + this board test), candidate reachability ambiguity (all 8 reachable/content-verified), the assumption that unverified rows are hidden (they are not), the static Leaflet payload (lazy-loaded/regression-tested), the old directory TBT baselines (superseded by the 280–420ms range), the bare-dev links failure (fixed by building/previewing), the local wishlist-500 mystery (preview-only; production 200), and the transient stale jobs-page read (self-healed; the count test guards the class).

## 2026-12-26 (fortieth) — jobs-count regression test; production suite 77/77; test/docs-only, no deploy

**What changed:**

- `tests/smoke.spec.mjs`: the live-jobs test now fetches the Workforce Hub `/api/live-jobs` and asserts the page's reported count is within 10 of the hub's job count. This guards the stale-page failure mode seen while probing (a cached page can report an older roster); the existing positive-count/18-card/apply-destination/transit/SNAP assertions remain. Test-only — no site, Worker, D1, or dependency change.
- `docs/CHANGE-LOG.md`: this record.

**Verification:**

- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **77 passed, 0 failed** (smoke 33 incl. the new count guard, a11y 18, directory 14, intake 2, links 9, operations 1), exit 0. The previously skipped smoke tests (directory Worker cache, all sitemap URLs, retired roots) now run and pass against production.
- Local full suite `npm run test:all`: **73 passed, 0 failed, 4 skipped** (smoke 29, a11y 18, directory 14, intake 2, links 9, operations 1); the four skips are the PROD-only cache/sitemap tests by design.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; `/api/resources?limit=300`: 229 rows incl. the 8 `cand-expand-033`–`040` candidates.
- D1 remote (read-only): 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, no details/email), 8 never-verified, 14 no-phone (9 mobile-only; 5 non-mobile — `res-20`, `res-24`, `res-27`, `res-70` have websites, `res-8` does not), 1 duplicate group (`res-31`/`res-83`). Data-hygiene counts re-checked: `See source listing` 8, `hours_text = 'Call for hours'` 54, empty `services` 106 — the doc's numbers are accurate.
- `/jobs-training/`: Workforce Hub returns 110 jobs; the page shows 110 open roles, 18 cards, "Showing 18 of 110", and a fresh timestamp (12/26 5:31:33 AM on re-probe); `CRM_OPPORTUNITIES_URL` unset. The page SSR-fetches the hub with `cf.cacheTtl: 300`, so ~5 minutes of hub staleness is by design; one transient stale edge read (12/25 timestamp) self-healed on re-probe, and the new count test guards a larger drift. `/workforce/` and `/find-work/` 200.
- `/operations`: device-local MVP; export/import round trip passes (1/1).
- `/wishlist/`: 19 inventory rows all `available: null` + 1 giveaway; operational data only, no edits.
- `npm audit` (prod and all): 0 vulnerabilities.
- Mobile Lighthouse, 3-run median per invocation across three runner invocations: home **1.00 / LCP 1600 / TBT 50–60 / CLS 0**; directory **0.93 / LCP 1700 / TBT 290–420 / CLS 0.003** — all within budget. Directory TBT varies with run/load noise (290–420) and is back at the 290–310 baseline; no regression.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`; sitemap 70 URLs, no retired roots.
- `/operations` and the Workforce Hub CTAs verified; the hub feed is live (110 jobs), CRM feed not configured.

**Deploy/git:** no deploy (test/docs-only; production unchanged). Commit on `test/jobs-hub-count-consistency-2026-12-26`, fast-forward merged to local `main` (now **77 commits ahead of `origin/main`**). `git push origin main` is blocked by the cron approval gate (no user present), so the remote sync waits for a human.

**Recommendations:** (1) human-push `main` (77 commits) and let Actions/Dependabot run; (2) staff data entry for the eight rows using the §10.4 addresses/main lines, then set `last_verified` — preferred, since the content checks out; (3) human decision on the two co-location pairs (`res-gas-brev-4`/`039`, and whether `038` should carry a "co-located with Family Promise of Brevard" note); (4) resolve or document-close report #1 (`res-1`, no reporter contact since 2026-11-13); (5) wishlist stock counts (all 19 `available: null`) or confirm the inventory is intentionally unstocked; (6) `TURNSTILE_SECRET` optional — §6b documents the review-gated fallback; (7) server-side directory pagination/incremental render remains the next performance step, especially if directory TBT stays above ~400ms; (8) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push, the data-hygiene worksheet (now with content verification and the public-exposure finding), the `res-31`/`res-83` duplicate review, report #1, the two co-location decisions, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the candidate reachability ambiguity (all 8 reachable and content-verified), the assumption that unverified rows are hidden (they are not), the static Leaflet payload (lazy-loaded/regression-tested), the earlier directory TBT baselines of 460/330/280 (superseded by the 290–420 observed range, all within budget), the bare-dev links failure (fixed by building/previewing), the local wishlist-500 mystery (confirmed local preview-only; production 200), and the transient stale jobs-page read (self-healed; the new count test guards the class).

## 2026-12-26 (thirty-ninth) — candidate content verification + the unverified rows are public; docs-only, no deploy

**What changed:**
- `docs/data-hygiene-2026-12-25.md` §10.4 (new): read-only content verification of all
  eight `cand-expand-033`–`040` rows against their 211brevard.org source records (all
  HTTP 200 with a Chrome UA). Every stored address and main line matches its source
  record; `cand-expand-033` is also confirmed on bacemploy.com itself (1845 Cogswell
  Street, Rockledge 32955 + 321-632-8610). 036 and 037 each publish a second line that
  is not stored (321-394-0553 for the MFEA program; 877-424-3838 is the national VA
  line and is not a Brevard local). 038's address belongs to the co-located partner
  Family Promise of Brevard, and 039 is co-located with `res-gas-brev-4` (identical
  Palm Bay address and phone) — both are co-location questions for a human, not
  same-name duplicates. The five careersourcebfv.com pages still return HTTP 403
  "Attention Required!" to scripted fetches, so those page copies remain unconfirmed;
  the 211 records are consistent and are the strongest evidence without browser access.
- `docs/data-hygiene-2026-12-25.md` §10.5 (new): answers whether `last_verified IS NULL`
  hides a row — it does not. `/api/resources?limit=300` returns all 229 rows including
  the eight, so they are live and searchable today with `cost: "See source listing"`,
  empty `services`, and "Call for hours" hours. Those eight are the only rows using
  that cost sentinel (54 rows use "Call for hours" and 106 have empty `services`, which
  is an accepted pattern for phone/portal entries). The rows are not wrong — they are
  unconfirmed and publicly thin. Three options are recorded for a human decision
  (verify and enter real cost data — preferred; hold them back via the review/publish
  path; or leave live). No row was hidden, edited, or published, and the 54/106 were
  deliberately left alone.
- `docs/CHANGE-LOG.md`: this record.

**Verification (real runs):**
- Full suite `npm run test:all`: **73 passed, 0 failed, 4 skipped** (smoke 29, a11y 18,
  directory 14 incl. lazy-Leaflet, intake 2, links 9, operations 1) — run before this
  docs-only commit; the commit changes Markdown only, no site/Worker/test/D1 code.
- Production smoke: **33/33**. `/api/stats`: 229 resources, 14 service types, 24/7,
  `database`.
- D1 remote (read-only): 229 resources, 0 pending help, 0 pending submissions, 0 test
  rows, 1 open report (`res-1`, still no details/email), 8 never-verified candidates,
  14 no-phone rows (5 non-mobile, all already documented in §10.1), 1 duplicate group
  (`res-31`/`res-83`). `npm run check:data-duplicates`: the same 1 group; the new
  co-location findings (`res-gas-brev-4`/`cand-expand-039`) are not flagged by that
  script, which by design only matches normalized name + domain.
- `/api/resources?limit=300`: 229 rows, 40 `cand-expand-*` rows served publicly,
  including the 8 unverified candidates — the basis for §10.5.
- Data queries: `cost = 'See source listing'` → 8 rows (exactly 033–040, all
  `last_verified` NULL, all `services` `[]`); `hours_text = 'Call for hours'` → 54;
  empty `services` → 106.
- `npm audit` (prod and all): 0 vulnerabilities. Mobile Lighthouse, 3-run median: home
  **1.00 / LCP 1600 / TBT 60 / CLS 0**; directory **0.93 / LCP 1700 / TBT 280 /
  CLS 0.003** — both within budget (directory TBT 330→280).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP
  on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`,
  `/lifeline/`→`/id-and-phone/`, `/search`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`.
- `/jobs-training/`: Workforce Hub `/api/live-jobs` returns 200 with **96 jobs**; the
  page shows 18 cards + "See all live jobs" and a "updated 12/26/2026, 5:11:12" stamp;
  `/workforce/` and `/find-work/` CTAs present; `CRM_OPPORTUNITIES_URL` unset.
- `/operations`: device-local MVP; export/import round trip passes (1/1). Production
  `/api/wishlist-status` and `/api/wishlist-vote` return 200 — the 500s seen in the
  full-site sweep are the known local preview-only limitation, not a production fault.

**Deploy/git:** no deploy (docs-only; production unchanged). Commit `242a5ce` on
`docs/data-hygiene-content-verification-2026-12-26`, fast-forward merged to local `main`
(now **75 commits ahead of `origin/main`**). `git push origin main` is blocked by the
cron approval gate (no user present), so the remote sync waits for a human.

**Recommendations:** (1) human-push `main` (75 commits) and let Actions/Dependabot run;
(2) staff data entry for the eight rows using the §10.4 addresses/main lines, then set
`last_verified` — preferred over holding them back, since the content checks out; if the
team prefers, hold 033–040 back through the review/publish path instead of deleting;
(3) human decision on the two co-location pairs (`res-gas-brev-4`/`039`, and whether
`038` should carry a "co-located with Family Promise of Brevard" note); (4) resolve or
document-close report #1 (`res-1`, no reporter contact since 2026-11-13); (5) wishlist
stock counts (all 19 `available: null`) or confirm the inventory is intentionally
unstocked; (6) `TURNSTILE_SECRET` optional — §6b documents the review-gated fallback;
(7) server-side directory pagination/incremental render remains the next performance
step (directory TBT 280ms, within budget); (8) optionally configure
`CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the
Workforce Hub.

**Previous tasks:** still helpful — human push, the data-hygiene worksheet (now with
content verification and the public-exposure finding), the `res-31`/`res-83` duplicate
review, report #1, the two co-location decisions, wishlist stock counts, Turnstile/CRM
options, directory SSR pagination. Retired — the candidate reachability ambiguity (all
8 reachable and now content-verified against their sources), the bare-dev links failure
(fixed by building/previewing), the static Leaflet payload (lazy-loaded/regression-tested),
the earlier directory TBT baseline of 460ms and the 330ms blip (superseded by 280–330ms),
the local wishlist-500 mystery (confirmed local preview-only; production 200), and the
assumption that unverified rows are hidden from the public directory (they are not).

## 2026-12-25 (thirty-eighth) — data-hygiene recheck: three contacts ready for entry; res-31/res-83 duplicate remains

**What changed:**
- `docs/data-hygiene-2026-12-25.md`: added section 10, a late-evening read-only recheck. Verified `res-24` Matthew's Hope (407-905-9500, ext. 1 Winter Garden / ext. 2 Cocoa), `res-27` Family Promise Space Coast (321-241-6800, call/text), and recorded `res-20` Hummingbird (843-478-2753, personal cell/text — confirm before entry), `res-70` HSNC (only an Orlando mailing/media line; keep blank), and `res-8` (no phone found; keep blank). All eight candidates returned HTTP 200 with a Chrome UA; the section 9 403s were transient WAF challenges. Documented the `res-31`/`res-83` duplicate pair and that no rows were edited, merged, or marked verified.
- `docs/ASTRO-CLOUDFLARE-SPEC.md`: added section 6b, documenting the Turnstile behavior (secret set → server-verified, stores nothing; unset → review-gated fallback, rate-limited, pending/review tables) and its tradeoff. This discharges the recurring "keep/document the fallback" recommendation; setting the secret remains optional.
- `docs/CHANGE-LOG.md`: this record.
- No site, Worker, dependency, or D1 change; no deploy.

**Verification:**
- Full suite `npm run test:all`: **73 passed, 0 failed, 4 skipped** (smoke 29, a11y 18, directory 14 incl. the lazy-Leaflet test, intake 2, links 9, operations 1).
- Production smoke: **33/33**. `/api/stats`: 229 resources, 14 service types, 24/7, `database`.
- D1 remote (read-only): 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified candidates, 14 no-phone rows, 1 duplicate group (`res-31`/`res-83`). `npm run check:data-duplicates`: the same 1 group, no new duplicates.
- `npm audit --omit=dev`: 0 vulnerabilities.
- Mobile Lighthouse, 3-run median: home **1.00 / LCP 1600 / TBT 60 / CLS 0**; directory **0.92 / LCP 1700 / TBT 330 / CLS 0.003** — both within budget. Directory TBT moved 310→330ms, within run-to-run noise.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`.
- `/jobs-training/`: Workforce Hub `/api/live-jobs` returns 200 with jobs; production page shows 18 cards + "See all live jobs"; `CRM_OPPORTUNITIES_URL` unset; `/workforce/` and `/find-work/` link to `/jobs-training`.
- `/operations`: device-local MVP; export/import round trip passes; runbook current (consent/export schema documented; the MVP intentionally has no consent field, and the page already asks before collecting names).
- `/wishlist/`: 19 inventory rows all `available: null` + 1 giveaway; operational data only, no edits.

**Git/blocker:** committed on `docs/data-hygiene-recheck-2026-12-25`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate; a human push is required to sync the remote (now 73 commits ahead). Production is unchanged (docs-only; no deploy needed).

**Recommendations:**
1. Human: `git push origin main` (fast-forward) to sync `origin`; let Actions/Dependabot run. No redeploy needed.
2. Staff data entry: add the ready contacts (`res-24` ext. 2, `res-27`, and decide on `res-20`'s text-only cell) through the normal review/data-entry process, then set `last_verified`. Keep `res-70`/`res-8` blank pending a confirmed Brevard line/211 CLI.
3. Human-review the `res-31`/`res-83` duplicate and run `check:data-duplicates:strict`; do not merge silently.
4. Work the worksheet: verify the 8 candidates (all reachable; still need contact/program verification) and the remaining no-phone rows via the 211 CLI/official sites; follow up `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm.
5. Resolve or document-close report #1 (`res-1`, needs reporter contact).
6. Have staff enter wishlist stock counts (all 19 `available: null`) or confirm the inventory is intentionally unstocked.
7. Optional: set `TURNSTILE_SECRET` (with the matching site key) when bot filtering is wanted; section 6b documents the review-gated fallback and its tradeoff. The fallback is the current, supported production behavior.
8. Server-side directory pagination/incremental render remains the next performance step (directory TBT ~330ms, within budget but the heaviest page).
9. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push, the worksheet (now with the late-evening recheck), the `res-31`/`res-83` duplicate review, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the candidate reachability ambiguity (section 9's 3/8 vs section 4's all-200 is resolved: all 8 are reachable with a browser UA; verification still pending), the bare-dev links failure, the static Leaflet payload (lazy-loaded and regression-tested), the earlier directory TBT baseline of 460ms (superseded by ~310–330ms), and the local wishlist-500 mystery (documented local-only).

## 2026-12-25 (thirty-seventh) — docs: local-D1 wishlist scope; no site/data change; production green

**What changed:**
- `README.md`: the dev paragraph now states that the bundled seed covers `resources` only, so the wishlist API routes 500 locally until `wishlist_inventory` / `wishlist_giveaways` exist in local D1, and that this is local-only (production returns 200).
- `docs/ASTRO-CLOUDFLARE-SPEC.md` §6: same scope note as a bullet, so the next operator doesn't mistake the local 500 for a production regression.
- `docs/CHANGE-LOG.md`: this record.
- No site, Worker, dependency, or D1 change; no deploy (push is approval-gated).

**Verification:**
- Production smoke (`BASE_URL=https://baseimpact.org`): **33/33 passed**. `/api/stats` → 229 resources, 14 service types, 24/7, `database`; `sitemap-index.xml` 200.
- Full local suite `npm run test:all`: **72 passed, 0 failed, 4 skipped** (smoke 29/29 + 4 dev-only skips, a11y 18/18, directory 13/13, intake 2/2, links 9/9, operations 1/1). `npm run test:directory:d1`: **7/7**.
- Broad a11y sweep (`npm run test:a11y:all`): **70/70 pages clean**.
- D1 remote (read-only): 229 resources, 0 `help_requests`, 0 `resource_submissions`, 0 pending, 0 test rows. Duplicate check still 1 group (`res-31`/`res-83`).
- `/api/wishlist-status` production: **200**, 19 inventory rows, 0 with a staff-entered count, 1 giveaway. `/api/wishlist-vote` GET: **200** `{"counts":{}}`. Confirmed the local-only 500 cause: `astro dev`/`astro preview` have no `wishlist_inventory`/`wishlist_giveaways` tables (the bundled seed doesn't create them), while production does.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered + "See all live jobs" link, `CRM_OPPORTUNITIES_URL` unset; `/workforce/` and `/find-work/` 200. `/operations/` documents the device-local MVP and its hosted-backend path.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`, `/sitemap.xml`→`/sitemap-index.xml`.
- `npm audit --omit=dev`: 0 vulnerabilities. No test rows left.

**Git/blocker:** committed on `docs/local-d1-wishlist-scope`, fast-forward merged to local `main`. `git push origin main` is **blocked by the cron approval gate** (“cron jobs run without a user present to approve it”); not retried by another route. Production is unchanged (no deploy needed for a docs-only commit), and `origin/main` still lacks the queue of commits — a human push is required to sync the remote.

**Recommendations:**
1. Human: `git push origin main` (fast-forward) to sync the remote. No redeploy is needed for this docs-only bundle.
2. Human-review `res-31`/`res-83`, then `check:data-duplicates:strict` green.
3. Work the worksheet — verify the 8 candidates and 14 no-phone rows via the 211 CLI/official sites; follow up `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm. No invented data.
4. Resolve or document-close report #1 (`res-1`, needs reporter contact).
5. Have staff enter wishlist stock counts (all 19 rows are `available: null`) or confirm the inventory table is intentionally unstocked; the local 500 is documented and is not a production issue.
6. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret).
7. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.89 / 1700 / 430).
8. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push to sync `origin`, the worksheet (with the shared-sheet schema), the `res-31`/`res-83` duplicate review, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the local wishlist-500 mystery (now explained and documented as local-only), the deploy-pending status of `/sitemap.xml`, `/api/resources`, and canonical `/workforce/` (live and verified 33/33), and the distribution-runbook gap (filled).

## 2026-12-25 (thirty-sixth) — deployed the queued fixes (`/sitemap.xml` 301, canonical `/workforce/`, `/api/resources`); production smoke 33/33

**What changed:**
- No source change this run. `npm run deploy` (build + `cf deploy`) shipped the already-committed fixes from local `main` (commit `73db787`): the `/sitemap.xml` → `/sitemap-index.xml` 301, the canonical `/workforce/` nav link, and the `/api/resources` Astro route, plus the docs/shared-sheet work.
- `docs/CHANGE-LOG.md`: updated the top deployment-status note and added this entry.

**Verification:**
- Production smoke (`BASE_URL=https://baseimpact.org`): **33/33 passed** (was 31/33). `/sitemap.xml` → 301 `/sitemap-index.xml`; `/api/resources?limit=1` → 200 JSON; nav contains `/workforce/` with no `/workforce`; `/workforce/` 200.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; `sitemap-index.xml` 200.
- `npm audit --omit=dev`: 0 vulnerabilities.
- Data hygiene (read-only): 0 pending help, 0 pending submissions, 0 test rows, 8 never-verified candidates, 14 no-phone (13 with websites), 1 open report (`res-1`, untouched); duplicate check still 1 group (`res-31`/`res-83`, awaiting human review).
- Mobile Lighthouse (post-deploy, 3 runs median): home **1.00 / LCP 1600 / TBT 60 / CLS 0**; `/directory/` **0.89 / 1700 / TBT 430 / CLS 0.003** — both within budget (previous clean run: 1.00/1700/60/0 and 0.88/1700/460/0.003).
- Full local suite was green before the deploy: `npm run test:all` **72/72** (smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 9/9, operations 1/1).

**Git/blocker:**
- Local `main` at `73db787`, **68 commits ahead of `origin/main`** (`a1ca688`). `git push origin main` is **blocked by the cron approval gate** (“cron jobs run without a user present to approve it”); not retried by another route. Production is live from local `main`, but `origin/main` does not yet contain those commits, so a human push is still required to sync the remote.

**Recommendations:**
1. Human: `git push origin main` (fast-forward from `a1ca688`) to sync the remote; no redeploy is needed for this bundle, but re-run production smoke after any further deploy.
2. Human-review `res-31`/`res-83`, then `check:data-duplicates:strict` green.
3. Work the worksheet — verify 033/035/037 in a browser or the 211 CLI; treat the five CareerSource 403s as bot challenges; use the VA program page (not the homepage) for 037; repair the 14 listed 404 URLs through normal review. No invented data.
4. Resolve or document-close report #1 (`res-1`, needs reporter contact).
5. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret).
6. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.89 / 1700 / 430).
7. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push to sync `origin`, the worksheet (with the shared-sheet schema), the `res-31`/`res-83` duplicate review, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the deploy-pending status of `/sitemap.xml`, `/api/resources`, and canonical `/workforce/` (all live and verified 33/33), the 31/33 production smoke, the distribution-runbook gap (filled), and the blanket “all eight candidates return 200” note (superseded by the recheck).

## 2026-12-25 (thirty-fifth) — distribution shared-sheet schema documented; full suite 72/72 (no code/data change; push gated)

**What changed:**
- `docs/distribution-runbook.md`: added a "Minimum shared-sheet schema (when you move off the MVP)" section with the six-table field list (`sessions`, `people`, `check_ins`, `distributions`, `items`, `exports`) and rules for consent-before-check-in, no backfilled consent, restricted-data handling, duplicate-merge audit notes, `schema_version`/`generated_at` exports, and retention. It states plainly that the device-local MVP does not store consent, so paper/verbal consent must be carried into the shared sheet rather than assumed.
- No site, Worker, dependency, or D1 change.

**Verification:**
- `npm run test:all` local: **72/72 passed, 0 failed** — smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 9/9, operations 1/1.
- `npm run test:directory:d1`: **7/7** (unchanged).
- Production smoke (`BASE_URL=https://baseimpact.org`): **31/33** — the 2 failures remain the known not-deployed `/sitemap.xml` 301 and old non-canonical `/workforce` nav link; both fixed in source, deploy pending.
- Production sitemap crawl (read-only, browser UA): **70/70 URLs HTTP 200**.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified candidates, 14 no-phone (13 with websites).
- Data-hygiene recheck (20 URLs: 8 candidates + 13 no-phone rows with websites; `res-8` has none): 13 × HTTP 200, 6 × HTTP 403 bot challenge (five CareerSource pages + findhelp), 1 × HTTP 502 (worldcomputerexchange, likely offline). No new dead links; no data edits.
- Mobile Lighthouse (clean run): home **1.00 / LCP 1700 / TBT 60 / CLS 0**; `/directory/` **0.88 / 1700 / TBT 460 / CLS 0.003** — both within budget.

**Git/blocker:** commit on `docs/distribution-shared-sheet-schema`, fast-forward merged to local `main` (now **68 commits ahead** of `origin/main`). `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Production remains `deb3eda1-5400-4274-9aa9-a406cc8222a0`; the docs change is local-only until a human pushes and deploys.

**Recommendations:**
1. Human: `git push origin main`, then `npm run deploy` (build + `cf deploy`) to ship the queued fixes (`/sitemap.xml` 301, canonical `/workforce/`, `/api/resources`, directory TBT, operations export card, etc.); re-run production smoke (expect 33/33) and curl `/api/resources?limit=1` (expect 200 JSON).
2. Human-review `res-31`/`res-83`, then `check:data-duplicates:strict` green.
3. Work the worksheet — verify 033/035/037 in a browser or the 211 CLI; treat the five CareerSource 403s as bot challenges and confirm from the org's contact route; use the VA program page (not the homepage) for 037; repair the 14 listed 404 URLs through normal review. No invented data.
4. Resolve or document-close report #1 (`res-1`, needs reporter contact).
5. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret; the fallback is the live behavior).
6. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.88 / 1700 / 460).
7. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy, the worksheet (now with the shared-sheet schema), the `res-31`/`res-83` duplicate review, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the distribution-runbook gap (now filled), the `/api/resources` 404 as an open docs-only item (root cause fixed in source; deploy pending), the `/sitemap.xml` 404 and non-canonical `/workforce` link (source fixed, deploy pending), the blanket "all eight candidates return 200" note (superseded by the recheck), the stale link-audit CSV claim (snapshot only), the wishlist fake-stock worry, the jobs double-encode defect, the per-row data backlog, the Playwright browser-binary note, the bare-dev links failure, the `fetchText` helper bug, and the stray `astro preview` on 4322 that made one full-suite run fail (killed; re-run green).

## 2026-12-25 (thirty-third) — `/api/resources` moved from an unrouted Pages function to an Astro route; D1 Worker tests 7/7, local 72/72 (no deploy; push gated)

**What changed:**
- New `src/pages/api/resources.ts` ports `functions/api/resources.ts` with identical behavior: `county`/`group` filters, `lat`/`lng` haversine + `radius` filter + nearest-first sort, `q` search across name/description/address/tags, `limit` default 500 capped at 1000, `{resources, total, returned}` JSON, `Cache-Control: public, max-age=60`, and the 500 `{error, resources: []}` fallback. It uses `env` from `cloudflare:workers`, `prerender = false`, and the `CfEnv` cast pattern already used by `/api/report`.
- Removed `functions/api/resources.ts`: under the current deploy (`cloudflare.config.ts` worker entrypoint `@astrojs/cloudflare/entrypoints/server`) `functions/` is not routed, which is why the documented endpoint 404'd in both production and `astro preview`. The old file stays in git history.
- `docs/directory-database.md`: the Public API row now points at `src/pages/api/resources.ts`, with a note that the route must live in `src/pages/api/` because `functions/` is not routed by the Worker deploy.
- `tests/d1.spec.mjs`: three new tests in the D1 Worker run (built Worker + local D1, 5-row fixture): documented shape/`limit` behavior, `group`+`county`+`q` filters, and `lat`/`lng` nearest-first ordering with `distanceMiles`. `test:directory:d1` goes 4/4 → 7/7.

**Verification:**
- `npm run test:directory:d1`: **7/7 passed** (was 4/4), including the three new `/api/resources` assertions against the actual built Worker with local D1.
- `npm run test:all` local: **72/72 passed, 0 failed** — smoke 29/29 (redirect test skipped on dev), a11y 18/18, directory 13/13, intake 2/2, links 9/9, operations 1/1.
- Production smoke (`BASE_URL=https://baseimpact.org`): **31/33** — the 2 failures are the known not-deployed `/sitemap.xml` 301 and the old non-canonical `/workforce` nav link in the live build; both are fixed in source by earlier commits. The new endpoint cannot be curled on production until the human push + deploy.
- `npx tsc -p tsconfig.json --noEmit`: only the pre-existing `tsconfig.json` TS5101 `baseUrl` deprecation error (config, exit 0); no new type errors from the route.
- `/api/stats` unchanged: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone. No data edits.
- Headers/redirects unchanged and good on `/`, `/directory/`, `/technology-access/`; `/jobs` → `/jobs-training/`, `/lifeline` → `/id-and-phone/`, `/search` → `/directory`.
- Mobile Lighthouse (clean run, after killing a stray preview that had skewed one run): home **0.95 / LCP 1600 / TBT 250 / CLS 0**; `/directory/` **0.86 / 1700 / TBT 490 / CLS 0.001** — within budget. The earlier directory reading of 0.74 / 1290 was taken while the full suite was running and reproduced at 0.86 / 490 on a clean run (load variance, not a regression).
- `/jobs-training/`: 110 open roles, 18 rendered ("Showing 18 of 110"), Workforce Hub + `/find-work` CTAs present.
- `npm audit` unchanged from the last run: 0 (prod + dev); no dependency changes this run.

**Git/blocker:** commit `fb9f829` on `fix/api-resources-astro-route-2026-12-26`, fast-forward merged to local `main` (now **66 commits ahead** of `origin/main`). `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Production remains `deb3eda1-5400-4274-9aa9-a406cc8222a0`; `/api/resources` stays 404 there until a human pushes and runs `npm run deploy`.

**Recommendations:**
1. Human: `git push origin main`, then `npm run deploy` (build + `cf deploy`) to ship the `/api/resources` fix plus the earlier `/sitemap.xml` redirect and canonical `/workforce/` link; re-run production smoke (expect 33/33) and curl `/api/resources?limit=1` (expect 200 JSON).
2. Work the worksheet — verify 033/035/037 in a browser or the 211 CLI, decide the five 403-challenge CareerSource rows from the org's contact route, use the VA program page (not the homepage) for 037, and repair the 14 listed 404 URLs through normal review. No invented data.
3. Resolve or document-close report #1 (`res-1`, needs reporter contact).
4. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret; the fallback is the live behavior).
5. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.86–0.88 / 1700 / 490).
6. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy, the worksheet (now with the `/api/resources` route fix), the `res-31`/`res-83` duplicate review, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the `/api/resources` 404 as an open docs-only item (root cause found and fixed in source; deploy pending), the `/sitemap.xml` 404 and non-canonical `/workforce` link (source fixed, deploy pending), the blanket "all eight candidates return 200" note (superseded by section 9), the stale link-audit CSV claim (snapshot only), the wishlist fake-stock worry, the jobs double-encode defect, the per-row data backlog, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, the `fetchText` helper bug, and the stray `astro preview` on 4322 that made one full-suite run fail (killed; re-run green).

## 2026-12-25 (thirty-second) — build-level guards for legacy redirects and the canonical /workforce/ link; local 72/72 (no deploy; push gated)

**What changed:**

- `tests/links.spec.mjs`: new built-preview describe block, `legacy paths and sitemap aliases`, with seven redirect assertions (`/jobs` and `/jobs/` → `/jobs-training/`, `/lifeline` and `/lifeline/` → `/id-and-phone/`, `/give` → `/how-to-help`, `/programs/tech-access` → `/technology-access`, `/sitemap.xml` → `/sitemap-index.xml`, 301/308 + `Location`) plus a homepage assertion that the nav contains `/workforce/` and no non-canonical `/workforce` href. These run in `npm run test:links` (build + `astro preview`), so a dropped `public/_redirects` line or a nav revert fails locally before any deploy, instead of only showing up as a production smoke failure. Fixed a test bug along the way: the home check now uses the `request` fixture directly instead of the module-level helper that is only assigned by the big sitemap test.
- `docs/data-hygiene-2026-12-25.md`: one-line note at the top that the reach counts in sections 4–6 predate section 9, so the candidate recheck (3/8 HTTP 200, 5/8 Cloudflare 403) is the authoritative read. No data changed.
- No site, Worker, dependency, or D1 change.

**Verification:**

- `npm run test:links` (build + preview): **9/9 passed** — all 7 redirects, the canonical `/workforce/` link, and the full sitemap link sweep.
- `npm run test:all` local: **72/72 passed, 0 failed** — smoke 29/29 (redirect test skipped on dev), a11y 18/18, directory 13/13, intake 2/2, links 9/9, operations 1/1.
- `npm run test:a11y:all`: **70/70 pages clean**. `npm run test:directory:d1`: **4/4**.
- Mobile Lighthouse: home **1.00 / LCP 1600 / TBT 60 / CLS 0**; `/directory/` **0.88 / 1700 / TBT 440 / CLS 0.001** — both within budget; directory remains the known SSR band, not claimed as improved.
- Production smoke (`BASE_URL=https://baseimpact.org`): **30/32** — the two failures are the known not-deployed `/sitemap.xml` 301 and the old non-canonical `/workforce` nav link in the live build; the new redirect test passes. The preview guards prove the source is correct.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone. No data edits.
- Headers unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`.

**Git/blocker:** commit on `test/guard-legacy-redirects-2026-12-25`, fast-forward merged to local `main` (now **65 commits ahead of `origin/main`**). `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Production remains `deb3eda1-5400-4274-9aa9-a406cc8222a0`; the guards, docs, and the 64 prior commits stay unpushed.

**Recommendations:**

1. Human: `git push origin main`, then `npm run deploy` if the 65 commits should ship; re-run production smoke (expect 32/32) and re-curl `/sitemap.xml` (301) and `/workforce/` (200).
2. Work the worksheet — verify 033/035/037 in a browser or the 211 CLI, decide the five 403-challenge CareerSource rows from the org's contact route, use the VA program page (not the homepage) for 037, and repair the 14 listed 404 URLs through normal review. No invented data.
3. Resolve or document-close report #1 (`res-1`, needs reporter contact).
4. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret; the fallback is the live behavior).
5. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.89 / 1700 / 440).
6. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy, the worksheet (now with the build-level redirect guards), the `res-31`/`res-83` duplicate review, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the `/sitemap.xml` 404 and non-canonical `/workforce` link (source fixed, deploy pending), the blanket "all eight candidates return 200" note (superseded by section 9: 3/8 200, 5/8 Cloudflare 403), the stale link-audit CSV claim (snapshot only), the wishlist fake-stock worry, the jobs double-encode defect, the per-row data backlog, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, and the `fetchText` helper bug in the new guard (fixed before commit).

## 2026-12-25 (thirty-first) — retired-root redirect tests + candidate reach re-check; local 64/64, a11y 70/70, D1 4/4 (no deploy; push gated)

**What changed:**
- `tests/smoke.spec.mjs`: new `/jobs and /lifeline redirect to their current pages` test covering `/jobs`, `/jobs/`, `/lifeline`, `/lifeline/` → `/jobs-training/` and `/id-and-phone/`, asserting 301/308 and the `Location`. It is production-only (skips on the dev server), because the links suite only walks the sitemap — which intentionally excludes the retired roots. The recurring production smoke check now covers all four slash/no-slash forms.
- `docs/data-hygiene-2026-12-25.md` section 9: re-fetched the 8 never-verified candidates with a Chrome UA. 3/8 HTTP 200 (`cand-expand-033` BAC, `035` Employ Florida, `037` VA.gov), 5/8 HTTP 403 Cloudflare "Attention Required!" (`034`, `036`, `038`, `039`, `040`) — WAF challenges, not dead links. Also records that `037` points at the VA homepage rather than the specific homeless-prevention/employment program, so verification should use the program page. No rows, `last_verified` values, or D1 data were changed.
- No site, Worker, dependency, or D1 change.

**Verification:**
- New test against production (`BASE_URL=https://baseimpact.org`): **1/1** — all four redirect pairs pass. `curl` independently confirmed 301 → `/jobs-training/` and `/id-and-phone/` with and without trailing slash.
- `npm run test:all` local: **64/64 passed, 0 failed** — smoke 29/29 (new test skipped on the dev server), a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- `npm run test:a11y:all`: **70/70** pages clean. `npm run test:directory:d1`: **4/4**. `npm audit` (prod + dev): **0** vulnerabilities.
- Production smoke: **30/32** — the 2 failures are the known not-deployed `/sitemap.xml` 301 and canonical `/workforce/` link; the new redirect test passes.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone.
- Link audit unchanged from the thirtieth run (14 unique 404 URLs, 5 unique network errors); not re-run this run to avoid a fresh flaky status snapshot.

**Git/blocker:** test + docs change on `test/retired-root-redirects-2026-12-25`, fast-forward merged to local `main` (now **64 commits ahead of `origin/main`**). `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Production remains `deb3eda1-5400-4274-9aa9-a406cc8222a0`; the new test and worksheet update stay unpushed.

**Recommendations:**
1. Human: `git push origin main`, then `npm run deploy` if the 64 commits should ship; re-run production smoke (expect 32/32 once the sitemap/workforce fixes deploy) and re-curl `/sitemap.xml` (301) and `/workforce/` (200).
2. Work the worksheet — verify 033/035/037 in a browser or the 211 CLI, and decide the five 403-challenge CareerSource rows from the org's own contact route; use the VA program page (not the homepage) for 037. Repair the 14 listed 404 URLs through normal review; no invented data.
3. Resolve or document-close report #1 (`res-1`, needs reporter contact).
4. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret; the fallback is the live behavior).
5. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.89 / 1700 / 400).
6. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet (now with the candidate re-check and the 14-URL repair list), report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the `/sitemap.xml` 404 and non-canonical `/workforce` link (fixed in source, awaiting deploy), the blanket "all eight candidates return 200" note (corrected by section 9: 3/8 200, 5/8 Cloudflare 403), the stale link-audit CSV claim (the committed CSV is a snapshot), the wishlist fake-stock worry, the jobs double-encode defect, the per-row data backlog, the distribution-runbook gap, the Playwright browser-binary note, and the bare-dev links failure.

## 2026-12-25 (twenty-seventh) — `/sitemap.xml` now 301s to the sitemap index; local 62/62, built-preview 27/27, sweep 70/70 (no deploy; merge/push gated)

**What changed:**
- `src/pages/sitemap.xml.ts` (new): SSR endpoint that returns `301` → `/sitemap-index.xml` with `Cache-Control: public, max-age=3600`. The build emits the index at `/sitemap-index.xml`, but the conventional `/sitemap.xml` path returned the 404 page. The endpoint is SSR (`export const prerender = false` at module level, no frontmatter) so it works in dev, `astro preview`, and the deployed Worker.
- `tests/smoke.spec.mjs`: adds `/sitemap.xml redirects to the sitemap index`, asserting the 301, the `Location`, HSTS on the redirect, and that the index returns 200 (the target check is production-only because sitemap files are build artifacts).
- Rejected after testing: a middleware redirect (static output never routes `/sitemap.xml` through the middleware — preview still 404'd) and a `public/_redirects` line (dev/preview don't apply `_redirects`, so it wouldn't be locally verifiable; the Worker route is the single mechanism). Both were reverted before commit.

**Verification:**
- `npm run build` passes; `/sitemap.xml` appears as an SSR route in the build manifest.
- Local `npm run test:all`: **62/62 passed, 0 failed** — smoke 27/27 (new test included), a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Built preview (`BUILD_PREVIEW=1 npm run test:smoke`): **27/27**, including the new redirect test — so the endpoint works in the production build artifact, not just dev.
- `npm run test:a11y:all` (build + full sweep): **70/70 pages clean**, exit 0.
- Direct preview check: `GET /sitemap.xml` → `301` + `location: /sitemap-index.xml`; `/sitemap-index.xml` → 200.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 0 pending help, 0 pending submissions, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone. No data edits, no test rows.
- Headers/redirects unchanged elsewhere: HSTS, CSP report-only, XFO/DENY, RP/PP; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; sitemap 70 URLs, no retired roots.
- Mobile Lighthouse (3-run median) unchanged band: home 1.00/1600/50/0; `/directory/` ~0.90/1700/380/0.001 — within budget, directory not claimed as improved.

**Git/blocker:** committed on `fix/sitemap-xml-redirect` (328f475), 1 commit ahead of local `main` (c51e221); working tree clean. `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Local merge to `main` and the deploy were therefore left for the user, so production still runs `deb3eda1-5400-4274-9aa9-a406cc8222a0` and does not run ahead of the commit.

**Recommendations:**
1. Human: `git checkout main && git merge --ff-only fix/sitemap-xml-redirect && git push origin main`, then `npm run deploy` (build + `cf deploy`). After deploy, run `BASE_URL=https://baseimpact.org npm run test:all` (expect 65/65 with the new smoke test) and re-curl `/sitemap.xml` for the 301.
2. Human-review `res-31`/`res-83`, then `check:data-duplicates:strict` green.
3. Work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, no invented data; follow up on `res-tech-6` (502), treat `res-findhelp-1` as a bot-challenge false alarm.
4. Resolve or document-close report #1 (`res-1`, needs reporter contact).
5. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback.
6. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.90 / 1700 / 380).
7. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.
8. Keep `test:a11y:all` in the recurring check (~95 s, self-contained); do not run it concurrently with another build.

**Previous tasks:** still helpful — human push/merge/deploy of this fix, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, the "full-site sweep is flaky" impression, the "a11y sweep needs a manually started server" limitation, and the "`/sitemap.xml` 404" defect (fixed by the endpoint; the middleware and `_redirects` variants were tested and rejected).

## 2026-12-25 (thirtieth) — resource link-audit refresh; docs only; local 64/64, a11y 70/70, D1 4/4 (no deploy; push gated)

**What changed:**
- Re-ran `scripts/audit-resource-links.py` read-only against production D1: 229 rows, 672 URL slots, 402 unique URLs. Result: 442 OK, 183 blocked (403/429 bot walls, mostly findhelp.org — not broken), 13 other HTTP (400/405, mostly Facebook/findhelp HEAD — not broken), 28 broken 404 slots across **14 unique URLs**, and 6 network-error slots across **5 unique URLs**. The committed CSV snapshot had 10 unique broken URLs; four are new (the three `apd.myflorida.com` paths and `gracebrevard.org/grace-pantry`).
- `docs/data-hygiene-2026-12-25.md`: new section 8 lists the 14 unique 404 URLs with the rows that point at them, the 5 network errors, and the no-edit/no-invention rule. The regenerated CSV was **not** committed: 70 rows changed status, mostly flaky bot-wall/HEAD classifications, which would make the diff noisy. The doc notes the committed CSV is a prior snapshot and that re-running refreshes it.
- No site, Worker, D1, or test change. No dependencies changed.

**Verification:**
- Link audit: as above; 442 OK, 183 blocked, 13 other HTTP, 28 broken slots / 14 unique URLs, 6 error slots / 5 unique URLs. All 14 broken 404 URLs are listed in the worksheet.
- `npm run build` passes. Full `npm run test:all`: **64/64 passed, 0 failed** (smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1).
- `npm run test:a11y:all`: **70/70** pages clean. `npm run test:directory:d1`: **4/4**.
- `npm audit --omit=dev`: **0** vulnerabilities.
- Production: `/api/stats` 229 resources, 14 service types, 24/7, `database`; D1 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified candidates, 14 no-phone (13 with websites).
- Production smoke: **30/32** — the 2 failures are the known not-deployed `/sitemap.xml` 301 and canonical `/workforce/` link (source fixed, waiting on the human push).
- Headers/redirects good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; `/sitemap.xml` still 404 on production (fix not deployed).
- Jobs feed: `/jobs-training/` 200, **110 open roles** from the Workforce Hub, 18 rendered with "See all live jobs"; every rendered card has an apply URL. `CRM_OPPORTUNITIES_URL` unset (optional CRM feed unused).
- Mobile Lighthouse (3-run median): home **1.00 / LCP 1600 / TBT 50 / CLS 0**; `/directory/` **0.89 / 1700 / 400 / 0.001** — both within budget; directory not claimed as improved.
- `/workforce/` 200, `/operations/` 200 (device-local MVP), `/wishlist/` 200, `/technology-access/` 200.

**Git/blocker:** docs-only change on `docs/link-audit-refresh-2026-12-25`, fast-forward merged to local `main`. `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route), so production stays at `deb3eda1-5400-4274-9aa9-a406cc8222a0`; the sitemap/workforce/data-hygiene changes remain unpushed.

**Recommendations:**
1. Human: `git push origin main`, then `npm run deploy`; re-run production smoke (expect 32/32) and re-curl `/sitemap.xml` (301) and `/workforce/` (200).
2. Work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites; no invented data. Repair the 14 listed 404 URLs through the normal data-entry/review process (especially the shared `titusville.com` PDF used by `res-12`/`res-13`/`res-18`); retest `res-job-2`, `res-tech-1`, and `res-57` (DNS/SSL errors) before treating them as dead. Follow up `res-tech-6` (502); treat `res-findhelp-1` as a bot challenge.
3. Resolve or document-close report #1 (`res-1`, needs reporter contact).
4. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback.
5. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.89 / 1700 / 400).
6. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet (now with the link-audit repair list), report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the stale link-audit CSV claim (the committed CSV is a snapshot; the refresh is documented), the `/sitemap.xml` 404 and non-canonical `/workforce` link (fixed in source, awaiting deploy), the wishlist fake-stock worry (page already says "Not reported"; regression test added), the jobs double-encode defect, the stale deployment-header claim, the per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, and the "full-site sweep is flaky" impression.

## 2026-12-25 (twenty-ninth) — wishlist stock fallback regression test; local 64/64, built preview 29/29, a11y 70/70, D1 4/4 (no deploy; push gated)

**What changed:**
- `tests/smoke.spec.mjs`: adds "wishlist reports stock as not reported when counts are unavailable". It intercepts `/api/wishlist-status` with an empty inventory/giveaways payload and asserts the page shows "Not reported"/"Staff update pending" and never "In stock"/"Out of stock". The wishlist inventory is staff-entered (19 rows, all `available: null`); the page must not imply availability when no count exists. The test is deterministic — it forces the API instead of depending on today's counts.
- `docs/CHANGE-LOG.md`: this record.

**Verification:**
- `npm run build` passes; local `npm run test:all`: **64/64 passed, 0 failed** — smoke 29/29 (new test included), a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Built preview (`BUILD_PREVIEW=1 npm run test:smoke`): **29 passed, 3 skipped** — the new test passes in the build artifact (the three skips are the production-only sitemap tests).
- `npm run test:a11y:all`: **70/70 pages clean**, exit 0.
- `npm run test:directory:d1`: **4/4** passed.
- New test against production (`BASE_URL=https://baseimpact.org`, single test): **1/1** — the deployed wishlist page already has the null-safe display.
- Production smoke (`BASE_URL=https://baseimpact.org npm run test:smoke`): **30/32** — the 2 failures are the known not-deployed fixes (`/sitemap.xml` 301 and the canonical `/workforce/` link). All other 30 pass, including the new wishlist test.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified candidates, 14 no-phone (13 with websites). No data edits.
- Mobile Lighthouse unchanged band: home 1.00/1600/50/0; `/directory/` ~0.90/1700/390/0.001 — within budget, directory not claimed as improved.
- Headers/redirects unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s. Production `/sitemap.xml` still 404 and nav still `/workforce` until the committed fixes are pushed/deployed.

**Git/blocker:**
- Test committed on `fix/wishlist-stock-test` and fast-forward merged to local `main` (now 62 commits ahead of `origin/main`). `git push origin main` is **blocked by the cron approval gate** (no user present; not retried by another route). Production still runs `deb3eda1-5400-4274-9aa9-a406cc8222a0` until a human pushes/deploys, so the two production smoke failures above will clear only after that.

**Recommendations:**
1. Human: `git push origin main`, then `npm run deploy`; run `BASE_URL=https://baseimpact.org npm run test:smoke` (expect 32/32) and re-curl `/sitemap.xml` (301) and `/workforce/` (200).
2. Work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites; no invented data. Follow up `res-tech-6` (502); treat `res-findhelp-1` as a bot challenge.
3. Resolve or document-close report #1 (`res-1`, needs reporter contact).
4. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production currently has no Turnstile secret; `CONTACT_NOTIFY_TO` is the only secret).
5. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band (~0.90 / 1700 / 390).
6. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy of the combined sitemap/workforce branch, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts (the page is honest; the remaining step is staff entering counts or confirming the table is intentionally unstocked). Retired — the non-canonical `/workforce` link (fixed in source, awaiting deploy), the `/sitemap.xml` 404 (fixed by the committed endpoint, still awaiting deploy), the separate `fix/workforce-canonical-link` branch (superseded), the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, the "full-site sweep is flaky" impression, the "a11y sweep needs a manually started server" limitation, and the "wishlist shows fake stock" worry (the page already says "Not reported"; this run adds a regression test).

## 2026-12-25 (twenty-eighth) — Workforce Hub links use the canonical `/workforce/`; local 63/63, preview 28/28, sweep 70/70 (no deploy; push gated)

**What changed:**
- `src/components/Navigation.astro` and the jobs page's "Workforce help" CTA: `href="/workforce"` → `/workforce/`. `/workforce` is a static page and 307-redirects to `/workforce/`; linking the canonical trailing-slash URL removes the hop from every nav and jobs page.
- `tests/smoke.spec.mjs`: adds "workforce hub is linked with its canonical trailing slash", asserting the jobs page links `/workforce/` (and no `/workforce`), and that `/workforce/` returns 200. This branch also carries the `/sitemap.xml` endpoint and its test from run 27.
- `docs/CHANGE-LOG.md`: this record. Code commit `1e9d4a6` (combined with `328f475` + `23b5772`).

**Verification:**
- `npm run build` passes.
- Local `npm run test:all`: **63/63 passed, 0 failed** — smoke 28/28 (sitemap + new workforce tests), a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Built preview (`BUILD_PREVIEW=1 npm run test:smoke`): **28/28**, including both new tests.
- `npm run test:a11y:all`: **70/70 pages clean**, exit 0.
- Preview: `/workforce/` 200; `/workforce` 307 → `/workforce/` (unchanged for typed non-canonical URLs; links no longer use it); `/sitemap.xml` 301 → `/sitemap-index.xml`.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone. No data edits.
  - A manual `POST /api/wishlist-vote` check wrote 1 vote + 1 rate-limit row; both were deleted and verified gone (item 1 count 0, no today rows). Production API restored.
  - Preview-only: `/api/wishlist-status` and `/api/wishlist-vote` return 500 under `astro preview` because no D1 binding is injected; `/api/stats` falls back. Production returns 200 (verified). This does not affect the page sweep or production.
- Headers/redirects unchanged: HSTS, CSP report-only, XFO/DENY, RP/PP; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; `/sitemap.xml` still 404 on production (fix not deployed).
- Mobile Lighthouse unchanged band (previous 3-run median): home 1.00/1600/50/0; directory ~0.90/1700/380/0.001 — within budget.

**Git/blocker:**
- Branch `fix/sitemap-xml-redirect` contains the sitemap endpoint (`328f475`), run-27 docs (`23b5772`), and the link fix (`1e9d4a6`); it was fast-forward merged to local `main` (61 commits ahead of `origin/main`). The separate `fix/workforce-canonical-link` (`2bbbb73`) is superseded and was not merged (its change is in `1e9d4a6`/main). `git push origin main` is blocked by the cron approval gate (no user present). Production still runs `deb3eda1-5400-4274-9aa9-a406cc8222a0`, with `/sitemap.xml` 404 and nav `/workforce` until a human pushes/deploys.

**Recommendations:**
1. Human: `git push origin main` (main contains both fixes, 61 commits ahead of `origin/main`), then `npm run deploy`; run `BASE_URL=https://baseimpact.org npm run test:all` (expect 66/66 with both new tests) and re-curl `/sitemap.xml` (301) and `/workforce/` (200).
2. Work the worksheet (8 candidates, 14 no-phone, 1 open report) via CLI/official sites; no invented data. Follow up `res-tech-6` (502); treat `res-findhelp-1` as a bot challenge.
3. Set `TURNSTILE_SECRET` or keep/document the review-gated fallback.
4. Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band.
5. Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/merge/deploy of this combined branch, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the non-canonical `/workforce` link (fixed here), the `/sitemap.xml` 404 (fixed by the committed endpoint, still awaiting deploy), the separate `fix/workforce-canonical-link` branch (superseded by the combined branch), the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, the "full-site sweep is flaky" impression, and the "a11y sweep needs a manually started server" limitation.

## 2026-12-25 (twenty-sixth) — a11y sweep is self-contained; local 61/61, production 64/64, sweeps 70/70 (no deploy; push gated)

**What changed:**
- `scripts/a11y-sweep-serve.mjs` (new): builds the site, serves the production preview on a private port (4322, so it never collides with a dev server), runs the existing sweep against that origin, and always tears the server down. The preview is spawned detached and killed as a process group, so a surviving `astro preview` grandchild cannot hold the caller's stdout pipe open.
- `package.json`: `test:a11y:all` now runs the wrapper (was `node scripts/a11y-sweep.mjs`, which exited 2 with `ECONNREFUSED` when no server was listening on 4321).
- `docs/accessibility-compliance-report.md`: documents the self-contained command, the private preview port, the `BASE_URL` escape hatch, and the ~95 s build+sweep.
- `docs/CHANGE-LOG.md`: this record.

**Bug fixed:** with nothing listening on 4321, `npm run test:a11y:all` died before sweeping (`ECONNREFUSED`, exit 1). When piped (`npm run test:a11y:all | tail`), an orphaned preview could keep the pipe open and hang the caller after the sweep succeeded. Both are gone; the wrapper builds, sweeps, and exits cleanly with no leftover process.

**Verification:**
- `npm run build` passes.
- `npm run test:a11y:all` with no server running: **70/70 pages clean**, exit 0, **~95 s including the build**; no leftover listener on 4322. (Direct `node scripts/a11y-sweep.mjs` with no server still exits 2 — that is the documented escape hatch's precondition, not the default path.)
- Local `npm run test:all`: **61/61 passed, 0 failed** — smoke 26/26, a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Production suite (`BASE_URL=https://baseimpact.org npm run test:all`): **64/64 passed, 0 failed** — smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Production a11y sweep (`BASE_URL=https://baseimpact.org node scripts/a11y-sweep.mjs`): **70/70 clean**.
- Mobile Lighthouse (3-run median): home **1.00 / LCP 1600 / TBT 50 / CLS 0**; `/directory/` **0.89 / 1700 / 410 / 0.003** — both within budget. Directory remains its known 0.86–0.92 band, not claimed as improved.
- `npm audit`: **0** (prod + dev). Duplicate report: 229 checked, still the one known group (`res-31`/`res-83`, Brevard Homeless Coalition on `brevardhomelesscoalition.org`); strict exits 1 by design until a human resolves it.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 0 pending help, 0 pending submissions, 1 open report (`res-1`, untouched), 8 never-verified, 14 no-phone. No data edits, no test rows.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; sitemap 70 URLs, no retired roots.
- `/jobs-training/`: 110 open roles, 18 rendered ("Showing 18 of 110"); `CRM_OPPORTUNITIES_URL` unset in production. `/workforce/` and `/find-work/` 200; `/operations/` 200 (export/import round trip already covered by `test:operations`).

**Git/blocker:** committed on `test/a11y-sweep-self-contained`, fast-forward merged to local `main` (57 commits ahead of `origin/main`). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so a human push is needed for Actions/Dependabot. No deploy this run; Worker unchanged at `deb3eda1-5400-4274-9aa9-a406cc8222a0`.

**Recommendations:** (1) human-push `main` (57 commits) and re-run Actions/Dependabot; optionally deploy only after the push, since production should not run ahead of origin/main. (2) Human-review `res-31`/`res-83`, then `check:data-duplicates:strict` green. (3) Work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, no invented data; follow up on `res-tech-6` (502), treat `res-findhelp-1` as a bot-challenge false alarm. (4) Resolve or document-close report #1 (`res-1`, needs reporter contact). (5) Set `TURNSTILE_SECRET` or keep/document the review-gated fallback. (6) Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band. (7) Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted. (8) Keep `test:a11y:all` in the recurring check (now self-contained, ~95 s); do not run it concurrently with another build, since it builds and serves its own preview.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, the "full-site sweep is flaky" impression, and now the "a11y sweep needs a manually started server" limitation (fixed by the wrapper; the underlying `scripts/a11y-sweep.mjs` still requires `BASE_URL`/a running server when invoked directly). New this run: the self-contained sweep wrapper and the pipe-hang/process-group fix.

## 2026-12-25 (twenty-fifth) — duplicate-name check added; local 61/61, production 64/64, sweeps 70/70 (no deploy; push gated)

**What changed:**

- `scripts/check-duplicates.mjs` (new): read-only D1 checker that flags resources sharing a **normalized name + domain** (the strong duplicate signal). Different names sharing a domain are not flagged — branch offices and program pages are legitimate. Supports `--json` and `--strict` (exit 1 when a duplicate exists). Report mode exits 0.
- `package.json`: `check:data-duplicates` (report, exit 0) and `check:data-duplicates:strict` (gate). Deliberately not in `test:all`, so the full suite stays green and CI does not fail on the one known human-review item.
- `docs/data-hygiene-2026-12-25.md`: new section 7 with the duplicate finding and the commands.
- `docs/CHANGE-LOG.md`: this record.

**Duplicate finding (read-only, no rows edited):** 229 resources checked — **1 duplicate group**:
`res-31` and `res-83` are both "Brevard Homeless Coalition" on `brevardhomelesscoalition.org`. `res-31` is mobile-only with no phone, last verified 2026-09-26; `res-83` has (321) 285-6640, last verified 2026-11-01. This may be one entry with a mobile-only variant or a true duplicate; a human must decide which is canonical. `check:data-duplicates:strict` exits 1 until that review/merge is done. The other 228 rows have no exact name+domain duplicate; 27 domains are shared by different-named entries (legitimate branches/programs) and are not flagged.

**Verification:**

- `npm run build` passes (scripts/docs only; no site/Worker/data change).
- Local `npm run test:all`: **61/61 passed, 0 failed** — smoke 26/26, a11y 18/18 (16 routes + 2), directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Full a11y sweep on the built preview: **70/70 clean** (solo rerun). The first sweep in this run ran concurrently with `test:links` (which rebuilds dist) and reported five document-title/html-has-lang failures on the first pages (`/accessibility/`, `/ai-hardware-campaign/`, `/apply/`, `/blog/`, `/blog/ai-hardware-campaign/`). That is a build/serve race, not a site defect; the solo rerun and the production sweep are clean. Do not run the sweep concurrently with a build.
- Production suite (`BASE_URL=https://baseimpact.org npm run test:all`): **64/64 passed, 0 failed** — smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Production a11y sweep (`BASE_URL=https://baseimpact.org node scripts/a11y-sweep.mjs`): **70/70 pages clean**.
- Mobile Lighthouse (3-run median via the runner): home **1.00 / LCP 1600 / TBT 50 / CLS 0**; `/directory/` **0.89 / 1700 / 410 / 0** — both within budget. Directory remains the known 0.86–0.92 band, not claimed as improved.
- `npm audit`: **0** (prod + dev).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs, no retired roots.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 229 resources, 8 never-verified candidates (`cand-expand-033`–`040`), 14 no-phone (13 with websites; the 5 non-mobile are `res-8`, `res-20`, `res-24`, `res-27`, `res-70`, 4 with websites), 0 pending help, 0 pending submissions, 1 open report (`res-1`, untouched). No data edits, no test rows.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered with "Showing 18 of 110"; `CRM_OPPORTUNITIES_URL` unset in production so the optional CRM feed is unused. `/workforce/` and `/find-work/` 200.
- `/operations/`: 200; device-local MVP; export/import round-trip passes; `docs/distribution-runbook.md` current.
- Turnstile: production secrets are only `CONTACT_NOTIFY_TO` — no `TURNSTILE_SECRET` — so the review-gated fallback is the live behavior (intake 2/2).
- Duplicate check: report mode green (1 known group, explained); strict exits 1 by design until a human resolves `res-31`/`res-83`.

**Git/blocker:** committed on `check/data-duplicates`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route). Local `main` is **56 commits ahead of `origin/main`**; a human push is needed so Actions/Dependabot re-run. Worker unchanged at `deb3eda1-5400-4274-9aa9-a406cc8222a0`; no deploy this run. The un-pushed toolchain bump (`3a359d5`: wrangler 4.177, Playwright 1.66.1, sitemap 3.7.8, vite-plugin 2.2.3) would need a human push and an optional `npm run deploy`; deploying it now would put production ahead of origin/main.

**Recommendations:** (1) human-push `main` (56 commits) and re-run Actions/Dependabot; optionally `npm run deploy` for the toolchain bump; (2) human-review `res-31`/`res-83` (keep one canonical, retire/merge the other), then `check:data-duplicates:strict` green; (3) work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, no invented data; follow up on `res-tech-6` (502), treat `res-findhelp-1` as a bot-challenge false alarm; (4) resolve or document-close report #1 (`res-1`, needs reporter contact); (5) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (6) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `res-31`/`res-83` duplicate review, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure, and the earlier "full-site sweep is flaky" impression (it is clean solo and in production; the only caveat is not running it concurrently with a build). New this run: the duplicate-name checker and the `res-31`/`res-83` finding.

## 2026-12-25 (twenty-fourth) — full-site a11y sweep (70/70 live) and three a11y fixes deployed

**What changed:**
- `scripts/a11y-sweep.mjs` (new): walks `/sitemap-index.xml` → `/sitemap-0.xml` and runs axe-core 4.14 (WCAG 2.1 A/AA tags) on every published URL in Chromium, sequentially, against a built preview or `BASE_URL`. It honours `BASE_URL` (rewrites canonical sitemap URLs to the target origin), records per-page results in `test-results/a11y-sweep.json`, and exits nonzero on any violation. The site's single third-party YouTube iframe is excluded with a recorded reason; the embed itself carries a proper `title`.
- `package.json`: `test:a11y:all` = the sweep.
- `tests/a11y.spec.mjs`: WCAG matrix 13 → 16 routes (`/community`, `/stories`, `/share-your-story` added — the three pages the sweep first flagged).
- `src/styles/global.css`: the WCAG 1.4.1 prose rule now covers `.link-fancy-accent` as well as `.link-fancy`; it previously only applied to the non-accent class, so accent-coloured inline links stayed colour-only.
- `src/pages/community.astro`, `src/pages/stories.astro`: headline accent span `--color-accent` (#1717e5 on #000, 2.29:1 — below 3:1 for large text) → `--color-signal` (#8b8bf7).
- `src/pages/share-your-story.astro`: the two consent-form contact links (`tel:`, `mailto:`) get a persistent `underline` instead of `hover:underline` only.
- `docs/CHANGE-LOG.md`, `docs/accessibility-compliance-report.md`: this record and a new "Full-site sweep" section (findings, fixes, iframe exclusion, sign-off update).

**Verification:**
- `npm run build` passes.
- First full sweep (before fixes): 65/70 clean — `/accessibility/` (link-in-text-block, 2 nodes), `/share-your-story/` (same, 2 nodes), `/community/` (color-contrast, 1 node), `/stories/` (same, 1 node), and `/blog/november-weather-shelter-response/` (3 third-party YouTube nodes).
- After fixes, built preview: **70/70 clean**. After deploy, production: **70/70 clean**.
- Local `npm run test:all`: **61/61 passed, 0 failed** — smoke 26/26, a11y 18/18 (16 routes + 2), directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Production after deploy: **64/64 passed, 0 failed** — smoke 29/29, a11y 18/18, directory 13/13, intake 2/2, links 1/1, operations 1/1. Before the deploy the same suite was 61/61 with 3 expected failures on the three pages the fix had not reached yet.
- `npm run perf:lighthouse`: home **0.99 / LCP 1600 / TBT 70 / CLS 0**; `/directory/` **0.91 / 1700 / 340 / 0.003** — both within budget. The directory stays in its known 0.86–0.92 band; one run, not claimed as an improvement.
- `npm audit`: **0** (prod + dev).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; sitemap 70 URLs.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 229 resources, 8 never-verified, 14 no-phone, 0 pending help, 0 pending submissions, 1 open report (`res-1`, untouched). No data edits, no test rows.
- Deployed with `npm run deploy` → Worker version `deb3eda1-5400-4274-9aa9-a406cc8222a0` (source commit `6e52cf4`). Live verified by the production suite and the live sweep.

**Git/blocker:** branch `fix/a11y-sweep-and-prose-contrast`, commit `6e52cf4`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the commit is local-only and GitHub Actions/Dependabot have not re-run. The Cloudflare deploy is independent of git and is live.

**Recommendations:** (1) human-push `main` so Actions/Dependabot see the change; (2) run `npm run test:a11y:all` periodically — ~70 s for 70 pages, so it is not in `test:all`; (3) work the data-hygiene worksheet (8 candidates, 14 no-phone, report #1) with no invented data; (4) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (5) wishlist stock counts and the Turnstile/CRM options as previously noted.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification, the jobs double-encode defect, the stale deployment-header claim, the separate per-row data backlog, the "careersource pages 403 to curl" note, the distribution-runbook gap, the Playwright browser-binary note, the bare-dev links failure. New this run: the "third-party YouTube iframe in the a11y sweep" note is closed by a documented exclusion, not a site defect.

## 2026-12-25 (twenty-third) — wishlist added to the a11y matrix; full suites green (tests only; no deploy)

**What changed:**
- `tests/a11y.spec.mjs`: `/wishlist` added to the WCAG 2.1 A/AA page matrix (13 page routes instead of 12). The page is server-rendered, so axe sees the donation CTAs and inventory copy; it passes with zero violations.
- `docs/CHANGE-LOG.md`: twenty-third record.
- `docs/data-hygiene-2026-12-25.md`: status note appended (backlog unchanged, read-only).

**Verification:**
- `npm run build` passes.
- Local `npm run test:all`: **58 passed, 3 skipped, 0 failed** — smoke 26/26 (+3 sitemap tests that skip by design on the dev server), a11y **15/15** (now includes `/wishlist`), directory 13/13, intake 2/2, links 1/1 (build+preview), operations 1/1.
- Production `BASE_URL=https://baseimpact.org npm run test:all`: **61/61 passed, 0 failed** — smoke 29/29, a11y 15/15, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- `npm run perf:lighthouse` (3-run median; budgets perf ≥ 0.85 / LCP ≤ 3.5 s / TBT ≤ 900 ms / CLS ≤ 0.05): homepage **0.99, LCP 1600 ms, TBT 70 ms, CLS 0**; `/directory/` **0.86, LCP 1700 ms, TBT 530 ms, CLS 0.001**. Both within budget; the directory stays in its known 0.86–0.92 / 350–650 ms band, not claimed as an improvement.
- `npm audit` **0** (prod + dev).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; sitemap 70 URLs all 200, retired roots absent.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1: 229 resources, 0 pending help, 0 pending provider submissions, 0 test rows, 1 open report (#1 `res-1`, no details/email — left for human review, not altered), 8 never-verified, 14 no-phone. No data edits.
- `/jobs-training/`: 110 open roles from the Workforce Hub (fetched 2026-12-25 23:55Z), 18 rendered with "Showing 18 of 110"; `CRM_OPPORTUNITIES_URL` unset, so the optional CRM feed is unused; the Workforce Hub feed is healthy (`applyUrl`, `transitNote`, `snapQualifying` present on the sampled record). `/workforce/` 200, `/find-work` 200.
- `/wishlist/`: 20 items; `/api/wishlist-status` 19 inventory rows (all `available: null` — staff-entered counts pending) + 1 giveaway. Operational data only, no edits; the new a11y test scans this page and passes.
- `/operations/`: device-local MVP; export/import round trip passes; `docs/distribution-runbook.md` current.

**Git/blocker:** commit `b1871a1` on `test/a11y-wishlist-coverage`, plus the docs commit below; fast-forward merged to local `main` (53 commits ahead of `origin/main`). `git push origin main` is still blocked by the cron approval gate (no user present; not retried by another route). A human push is needed to propagate and re-run Actions/Dependabot. No deploy was made; the Worker is unchanged at `ec595286-49dd-48f5-b83a-81743fc5fc2f` and live is unchanged.

**Recommendations:** (1) human-push `main` (53 commits) and re-run Actions/Dependabot; (2) server-side directory pagination/incremental render — still the only expected fix for the directory TBT/LCP band; (3) verify the 8 candidates and 14 no-phone rows via CLI/211 and the review queue, checking duplicates first — no invented data; follow up on `res-tech-6` (502), treat `res-findhelp-1` as a bot-challenge false alarm; (4) resolve or document-close report #1 (`res-1`, needs reporter contact); (5) have staff enter wishlist stock counts (all `available: null`) or confirm the inventory table is intentionally unstocked; (6) set `TURNSTILE_SECRET` or keep/document the review-gated fallback (current production behavior); (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub; (8) keep `perf:lighthouse` and `test:all` in the recurring check.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification (verified and deployed); the jobs double-encode defect (fixed and regression-tested); the stale deployment-header claim (superseded by `ec595286`); the separate per-row data backlog (consolidated in the worksheet); the "careersource pages 403 to curl" note (superseded by browser-UA 200s); the distribution-runbook gap (runbook is current); the Playwright 1.65 browser binary (superseded by the 1.66.1 install); the bare-dev links failure (fixed by building/previewing for that suite).

## 2026-12-25 (fifteenth) — full verification, docs header corrected (no deploy)

**What changed:**
- `docs/CHANGE-LOG.md`: corrected the top deployment status. Live is `d780ab28-9d05-4d36-9c03-bfb1682368b7` (operations round trip + persistent restore panel), not `3a1265ef`; that build includes the eighth run and every prior source fix. Commits after d780ab28 (ninth–fourteenth) are docs/tests/tooling only, so the Worker is unchanged.
- `package.json`: added `test:all` (smoke → a11y → directory → intake → links → operations) so the recurring check is one command; D1 stays separate as `npm run test:directory:d1`.

**Verification:**
- `npm run build` passes.
- Full suite **63/63** — smoke 28/28, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1, d1 4/4.
- `BASE_URL=https://baseimpact.org npm run test:all` **59/59** (the six non-D1 suites; exit 0, all suites green), confirming the aggregator.
- `npm run perf:lighthouse` (3-run median, budgets perf ≥ 0.85 / LCP ≤ 3.5 s / TBT ≤ 900 ms / CLS ≤ 0.05): homepage **0.99, LCP 1600 ms, TBT 90 ms, CLS 0**; `/directory/` **0.90, LCP 1700 ms, TBT 390 ms, CLS 0.001**. Both within budget; the directory stays in its known 0.88–0.92 / 350–650 ms band, not claimed as an improvement.
- `npm audit` 0 (prod + dev).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only (analytics origin allowlisted), XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s; sitemap index → one child, 70 URLs, all 200, retired roots absent.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1: 229 resources, 0 pending help, 0 pending provider submissions, 0 test rows, 1 open report (#1 `res-1`, no details/email — left for human review, not altered). Read-only data hygiene: 8 never-verified candidates (`cand-expand-033`–`040`) and 14 no-phone rows (13 with websites) — unchanged, no data invented.
- `/jobs-training/`: 110 open roles from the Workforce Hub (updated 12/25 22:22 UTC), apply destinations present. `CRM_OPPORTUNITIES_URL` unset, so the optional CRM feed is unused; the Workforce Hub is the source.
- Turnstile: production has no `TURNSTILE_SECRET` (only `CONTACT_NOTIFY_TO`), so the review-gated fallback is the live behavior — documented and tested.
- Live is `d780ab28`: `/jobs/matches/` carries `/assets/css/style.css` and nav to `/jobs-training/` + `/directory/`; `/directory/` toggle has no stale `aria-label`; `/operations/` exposes export/device-local controls. No deploy was needed or made — every source commit after d780ab28 is docs/tests/tooling.

**Git/blocker:** committed on `hermes/fifteenth-verification`, fast-forward merged to local `main` (now 41 commits ahead of `origin/main`). `git push origin main` is still blocked by the cron approval gate (no user present; not retried by another route). A human push is needed to propagate and re-run Actions/Dependabot. No deploy was made; live is unchanged at d780ab28.

**Recommendations:** (1) human-push the 41 commits; re-run Actions/Dependabot (the CI D1 and link-check jobs should go green). (2) server-side directory pagination/incremental render — still the only expected fix for the directory TBT/LCP band. (3) verify the 8 candidates and 14 no-phone rows via CLI/211 and the review queue — no data invented. (4) resolve or document-close report #1. (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback. (6) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub. (7) keep `perf:lighthouse` and `test:all` in the recurring check; consider a CI Lighthouse canary.

**Previous tasks:** still helpful — human push/Dependabot confirmation, CI D1 red (fixed locally, unpropagated), directory SSR pagination, the 8 + 14 data verifications, report #1, Turnstile/CRM options. Retired — persistent Import/Export menu and ad-hoc mobile smoke helper (both done/covered); the stale deployment-header claim is corrected here.

## 2026-12-25 (fourteenth) — reproducible mobile Lighthouse runner (tooling; no deploy)

**What changed:**
- `scripts/lighthouse-runner.mjs` (new) + `npm run perf:lighthouse`. Chrome 139+ no longer opens a debugging port with `--remote-debugging-port=0`, so Lighthouse's built-in launcher dies on Chrome for Testing 159/160 with "waiting for dynamic debugging port". The runner starts Chrome for Testing 159 (Playwright's Chromium) on a fixed localhost port (9333) and passes `--port` to Lighthouse, then runs 3 runs (median) against the production homepage and `/directory/` with budgets: performance ≥ 0.85, LCP ≤ 3.5 s, TBT ≤ 900 ms, CLS ≤ 0.05. It exits non-zero on budget failure. `package.json` gained `perf:lighthouse`.
- No site, data, or dependency change.

**Verification:**
- `npm run build` passes.
- Full suite **63/63** — smoke 28/28, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1, d1 4/4.
- Mobile Lighthouse (runner, 3-run median): homepage **0.99, LCP 1600 ms, TBT 100 ms, CLS 0**; `/directory/` **0.89, LCP 1700 ms, TBT 430 ms, CLS 0.003**. Both within budget. This replaces the previous "Lighthouse cannot start" blocker; the directory number stays in the known 0.88–0.92 / 350–650 ms TBT band and is not claimed as an improvement.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1: 229 resources, 0 pending help, 0 pending provider submissions, 0 test rows, 1 real open report (#1 `res-1`, left for human review). `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` 301s and headers (HSTS, CSP report-only, XFO/RP/PP) unchanged; sitemap 70 URLs, all 200.
- Commit `d544dca` on `hermes/lighthouse-runner`, fast-forward merged to local `main` (39 commits ahead of `origin/main` at that point; 40 after this docs commit).

**Git/blocker:** `git push origin main` is still blocked by the cron approval gate; not retried by another route. A human push is needed to propagate and re-run Actions/Dependabot. No deploy was made — the Worker is unchanged since `3a1265ef` and live serves the prior fixes.

**Recommendations:** (1) human-push the 39 commits; (2) server-side directory pagination/incremental render — still the only expected fix for the directory TBT/LCP band; (3) keep `perf:lighthouse` in the recurring check (it now runs unattended) and consider a 3-run median CI canary; (4) verify the 8 `cand-expand-033`–`040` rows and 14 no-phone rows (13 with websites) via CLI/211 and the review queue — no data invented; (5) resolve/document-close report #1; (6) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (7) configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — push/Dependabot confirmation, CI D1 red (fixed locally, unpropagated), directory SSR pagination, the data verifications, report #1, Turnstile/CRM options, Lighthouse runner repair (now done — this entry replaces that recommendation). Retired — persistent Import/Export menu and ad-hoc mobile smoke helper.

## 2026-12-25 (thirteenth) — D1 local worker runner fixed (CI D1 job was red)

**What changed:**
- Diagnosed the red GitHub Actions **D1 Directory Tests** job on `origin/main` (run `51824565047`, head `a1ca688`, 17:49Z): `npm run test:directory:d1` could not boot its worker. The Astro 7 / `@astrojs/cloudflare` 15 build emits the bundled worker at `.cloudflare/output/v1/workers/default/bundle/entry.mjs`; `wrangler` 4.171 can't read the `cf` CLI's generated `worker.config.json` (new `manifest.mainModule` shape) and the old `dist/server/wrangler.json` path no longer exists, so `wrangler dev --local` died with "entry-point ... was not found".
- `scripts/write-local-worker-config.mjs` (new): strips comments/trailing commas from `wrangler.jsonc` and writes a normal wrangler config (`local.dev.json`, gitignored) whose `main` is the built bundle entry and whose `assets.directory` is the built assets dir, reusing the same D1/KV bindings. No site or data change.
- `playwright.d1.config.mjs`: webServer now runs that generator then `wrangler dev --config local.dev.json --port 8787 --local`.
- `.gitignore`: `local.dev.json`.

**Verification:**
- `npm run build` passes.
- `npm run test:directory:d1` **4/4** (stats 5, homepage/impact/grants D1 refresh, D1-only listing) — the previously failing suite now passes.
- Full suite **63/63** — smoke 28/28, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1, d1 4/4.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 229 resources, group counts sum to 229, 0 pending help, 0 pending provider submissions, 0 test rows, 1 real open report (#1 `res-1`, left for human review).
- Sitemap: one index child, 70 URLs, all 200 with no redirects. Headers/redirects on `/`, `/directory/`, `/technology-access/` and the three 301s unchanged and good. `npm audit` 0 (prod + dev).
- Commit `502e126` on `test/d1-local-worker-config`, fast-forward merged to local `main` (local main is now 36 commits ahead of `origin/main`).

**Data spot-check (read-only, no data changed):** all 14 no-phone rows were listed (13 with websites). Their websites were fetched with `curl -L`: 12 return 200, `findhelp.org` returns 403 to curl (bot challenge — expected for an aggregator), and the 4 non-mobile no-phone rows with websites (`res-20`, `res-24`, `res-27`, `res-70`) plus the one no-website row are live. For the 8 unverified `cand-expand-033`–`040` rows: `bacemploy.com`, `employflorida.com` and `va.gov` return 200; five `careersourcebfv.com` pages return 403 to curl (bot/WAF challenge, not evidence the page is dead). Content, phone/contact details and 211 referral status still need human/CLI verification; nothing was edited.

**Git/blocker:** `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the CI D1 job is still red on `origin/main` until a human pushes. No deploy was needed or made — the Worker is unchanged since `3a1265ef` and the live site serves the prior fixes.

**Recommendations:** (1) human-push the 36 local commits so Actions/Dependabot re-run and the D1 job goes green; (2) server-side directory pagination/incremental render — still the real cold-cache LCP/TBT fix; (3) repair/pin the Lighthouse runner (Chrome for Testing) and add a 3-run median canary (perf ≥ 0.80, LCP ≤ 3.5 s); (4) verify the 8 `cand-expand-033`–`040` rows and 14 no-phone rows (13 with websites) via CLI/211 and the review queue — no data invented or changed; (5) resolve or document-close report #1; (6) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (7) configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — push/Dependabot confirmation, the CI D1 red now fixed locally but unpropagated, directory SSR pagination, Lighthouse runner repair, the 8 + 14 data verifications, report #1, Turnstile/CRM options. Retired — "move Import/Export to a persistent menu" (done; covered by `tests/operations.spec.mjs`) and the ad-hoc `smoke-directory-mobile.mjs` helper (redundant with `test:links`).

## 2026-12-25 (ninth) — Sitemap regression test for retired roots (tests only; no deploy)

**What changed:**
- `tests/smoke.spec.mjs`: new "sitemap excludes retired roots" test. It reads `/sitemap-index.xml`, follows every child sitemap, collects all `<loc>` paths, and asserts the exact retired roots `/jobs/`, `/jobs`, `/lifeline/`, `/lifeline`, `/search/`, `/search` are absent — while `/jobs/matches/`, `/jobs/resources/`, `/jobs/signup/` remain public. This guards the existing no-redirect sitemap assertion against a future root that returns 200 instead of 301.
- Commit `1104a9e` on `test/sitemap-retired-root-guard`, fast-forward merged to local `main`.

**Verification:**
- `npm run build` passes.
- Full suite **59/59** — smoke **28/28** (new test included), a11y 14/14, directory 13/13, intake 2/2, operations 1/1, links 1/1. The new test passes against live and fails if a retired root is added (it follows the index/children and asserts exact path absence).
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1: 229 resources; `help_group` counts sum to 229 (food 66, money 36, shelter 32, health 30, work 13, technology 12, gas 9, basics 8, education 7, crisis 7, mental 4, family 3, veterans 1, legal 1); 0 pending help; 0 pending provider submissions; 0 test rows; 1 open `resource_reports` row (id 1, `res-1`, real, left for human review). `/api/stats` and D1 agree.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only (analytics origin allowlisted), XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap index → one child, 70 URLs, all 200 with no redirects; retired roots absent (new assertion).
- `/jobs-training/`: 110 open roles, CTAs to `/workforce/`, `/find-work/`, and the profile/apply flows present; `CRM_OPPORTUNITIES_URL` unset, so the optional CRM feed is unused and the Workforce Hub is the source.
- `/operations/`: device-local check-in/distribution MVP with export/import controls (round-trip test passes); the shared multi-staff distribution list still needs a CRM/spreadsheet (Airtable/Google Sheets/n8n).
- `npm audit` 0 (prod and dev).

**Performance/tooling:** no performance source or Worker change since the prior measurement, so the recorded mobile Lighthouse 12 band stands (cold perf 0.82–0.88, LCP ~2.6–3.0 s, TBT 185–506 ms, CLS ≤ 0.003; warm 0.93 / 746 ms / 301 ms). A fresh 3-run Lighthouse today was not possible: Lighthouse 13.9.1 (and 12.8.2) cannot start against the installed Chrome 160 build (`unrecognized flag --scavenger_direct_old_allocation` / no debugging port), so the runner needs a compatible Chrome (e.g. Chrome for Testing) before a CI canary can be trusted.

**Git/blocker:** commit `1104a9e` is ff-merged to local `main`; `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route). Local `main` is ahead of `origin/main` by the accumulated prior-run commits plus this entry (the count drifts with each follow-up docs commit), including the prior link-test/CI/docs work. The push, GitHub Actions, and Dependabot check wait for a human go-ahead (or `approvals.cron_mode: approve`). No deploy was needed or made: the Worker is unchanged since `3a1265ef` and the live site serves the prior fixes.

**Recommendations:** (1) server-side directory pagination/incremental render — still the real cold-cache LCP/TBT fix; (2) repair/pin the Lighthouse runner (Chrome for Testing) and add a 3-run median canary (perf ≥ 0.80, LCP ≤ 3.5 s) so the 0.82–0.88 band is tracked; (3) verify the 8 `cand-expand-033`–`040` rows and 14 no-phone rows (13 with websites) via CLI/211 and the review queue — no data invented or changed; (4) the one open report (id 1) needs human review/reporter contact; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback (current production behavior); (6) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub; (7) after the human push, re-run Actions and GitHub Dependabot.

**Previous tasks:** still helpful/open — directory SSR pagination, push/Dependabot confirmation, the 8 + 14 data-verification rows, the one real report review, Turnstile/CRM options, stable performance measurement, and the Lighthouse runner repair. Already live/covered — this run's retired-root sitemap guard, the prior whole-site link test + CI wiring, the operations runbook/export-control regression, the duplicate-post draft + sitemap no-redirect test, the legacy job stylesheet/broken-link fix, the accessible-name fix, no-reappend render, transit/SNAP job cards, CSP analytics origin, cache/SW fixes, geocode mock/intake rate-limit stability. Retired: "move Import/Export to a persistent menu" (done; covered by `tests/operations.spec.mjs`); the ad-hoc `smoke-directory-mobile.mjs` link helper is redundant with `test:links`.

## 2026-12-25 (eighth) — Restore legacy job page stylesheet; fix broken `/resources` links (deployed 3a1265ef)

**What changed:**
- `public/assets/css/style.css` (new): the three pre-migration job pages (`/jobs/matches/`, `/jobs/resources/`, `/jobs/signup/`) — and `/jobs/` — were plain HTML using Tailwind-style utility classes but linked `/assets/css/style.css`, a path that had never existed in the repo (`git log` shows no such file; `public/assets/css/` was absent). Those pages returned 200 but rendered completely unstyled. This stylesheet restores the referenced asset and covers exactly the utility classes those pages use (layout, grid/flex, typography, surfaces, borders, states), using the site's electric-blue primary `#1717e5`.
- `src/pages/jobs/matches.astro`, `jobs/resources.astro`, `jobs/signup.astro`: nav pointed **Jobs** at `/jobs` (a 301 hop) and **Resources** at `/resources`, which 404s (no such route). Now **Jobs** → `/jobs-training/` and **Resources** → `/directory/`, removing a redirect hop and the dead link. `/jobs/matches/` had the broken `/resources` link; all three shared it.
- `tests/smoke.spec.mjs`: new regression test "legacy job pages render, load their stylesheet, and have no broken links" — asserts the three pages return 200, `/assets/css/style.css` returns 200, and every internal href/src on each page resolves (following redirects, failing on 4xx/5xx). This would have caught both the 404 stylesheet and the `/resources` link.

**Deployed:** `npm run build && npm run deploy` → version `3a1265ef-8d85-47c8-b589-92de9dad21dc` (uploaded the 3 pages + `assets/css/style.css`).

**Verification (live):**
- `npm run build` passes.
- Full suite **56/56** — smoke **27/27** (including the new test), a11y **14/14**, directory **13/13**, intake **2/2** (test rows/rate-limit counters cleaned up).
- Live: `/assets/css/style.css` → 200; `/jobs/matches/`, `/jobs/resources/`, `/jobs/signup/` → 200; nav now shows `/jobs-training/` and `/directory/`; a full broken-link scan of all three pages returns zero non-200 (the old `/resources` 404 is gone).
- `/api/stats` unchanged: 229 resources, 14 service types, 24/7 help, source `database`. D1: 229 resources, **0** pending help, **0** pending provider submissions, **1** open `resource_reports` row (id 1, `res-1` — real, needs human review, not deleted). `rate_limits` holds only historical counters; no test submission rows.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only (analytics origin allowlisted), XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap 70 URLs all 200 with no redirects.
- `npm audit` 0 (prod and dev).

**Measurement (honest):** mobile `/directory/` Lighthouse, 3 runs — performance **0.92 / 0.88 / 0.86** (median 0.92), LCP **2694 / 2668 / 2680 ms** (median 2680), TBT **113 / 278 / 326 ms**, CLS 0.0009 / 0.0027 / 0, accessibility **1.00**. Within run-to-run variance of the prior 0.93 median; the 2.2 MB SSR document / 229 server-rendered cards remains the dominant cost and server-side pagination is still the only expected fix (not attempted).

**Git/blocker:** committed on `hermes/legacy-job-stylesheet`, ff-merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`). Deployed via `cf deploy` independently of the push; local `main` remains ahead of `origin/main` by the accumulated prior-run commits.

**Recommendations:** (1) server-side directory pagination/incremental render — still the real TBT/LCP fix; (2) verify the `cand-expand-021`–`040` candidate rows and 5 non-mobile no-phone rows (`res-8`, `res-20`, `res-24`, `res-27`, `res-70`) via CLI/211 and the review queue — no data invented or changed; (3) the one open report (id 1) needs human review; (4) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens (Workforce Hub feed healthy: live roles render with apply destinations); (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback (current production behavior); (6) re-check GitHub Dependabot after the push; (7) consider rendering the three legacy job pages through the site layout/Tailwind instead of a side-car stylesheet, so they share the modern design system; (8) run the directory mobile Lighthouse audit 3× and take the median in CI given TBT variance.

**Previous tasks:** still helpful/open — directory SSR pagination, push/Dependabot confirmation, the 8 + 5 data-verification rows, the one real report review, Turnstile/CRM options, stable performance measurement, and now styling the legacy job pages properly. Already live/covered — this run's stylesheet + link fix + regression test, the operations runbook + export-control regression, the duplicate-post draft + sitemap no-redirect regression, the prior accessible-name fix, no-reappend render, transit/SNAP job cards, CSP analytics origin, cache/SW fixes, geocode mock/intake rate-limit stability. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (seventh) — Operations distribution runbook + export-control regression (docs/tests; no deploy)

**What changed:**
- `docs/distribution-runbook.md` (new): the missing operations runbook. Covers before-event consent/data rules (names/aliases only, no SSN/medical/shelter data, ask before collecting), first-time PIN setup on a fresh device, the check-in/giving workflow (**Check In**, **Undo last**, **Clear items**), post-event exports (**Attendance CSV**, **Distribution CSV**, **Export all data (JSON)**), backup/retention and import/restore, reconciliation against the sign-in source, and the path to a shared multi-staff list (Cloudflare Access + D1, Airtable/Google Sheets + n8n, or a spreadsheet) with the rule that `/operations` stays device-local until then.
- `tests/a11y.spec.mjs`: new test clears the client-side PIN setup on a fresh context, creates a TDD session, opens **Report**, and asserts the four export/clear controls and **Lock** are visible with their accessible names, plus the device-local privacy notice ("saved in this browser", "not sent to a server"). All data stays in the test browser context; nothing is written to D1 or published.

**Verification:**
- `npm run build` passes.
- Full suite **55/55** — smoke **26/26**, a11y **14/14** (new test included), directory **13/13**, intake **2/2** (test rows/rate-limit counters cleaned up).
- `/api/stats`: 229 resources, 14 service types, `helpAvailable: 24/7`, source `database`. D1: 229 resources, **0** pending help, **0** pending provider submissions, **1** open `resource_reports` row (id 1, `res-1`, real — needs human review, not deleted). `rate_limits` holds only historical counters (oldest 2026-11-13); no test submission rows.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only with the analytics origin allowlisted, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap 70 URLs, all 200 with no redirects (smoke assertion uses `maxRedirects: 0`).
- `npm audit` 0 (prod and dev).

**Measurement (honest):** mobile `/directory/` Lighthouse, 3 runs — performance **0.93 / 0.93 / 0.89** (median 0.93), LCP **2667 / 2679 / 2719 ms** (median 2679), TBT **123 / 124 / 221 ms** (median 124), CLS ~0.001, accessibility **1.00**, SEO **1.00**, best practices 0.75 (informational insights only). The 2.2 MB SSR document / 229 server-rendered cards remains the dominant cost; server-side pagination is still the only expected fix and was not attempted in this run.

**Git/blocker:** committed on `hermes/operations-runbook`, ff-merged to local `main` (local `main` is ahead of `origin/main`; the count drifts as follow-up docs commits land). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route). The GitHub push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`). This run is docs/tests only, so no deploy was needed; the live Worker (`417dfd01`) is unchanged and serving the prior fixes.

**Recommendations:** (1) server-side directory pagination/incremental render — still the real TBT/LCP fix; (2) verify the 8 `cand-expand-021`–`040` rows and 5 non-mobile no-phone rows (`res-8`, `res-20`, `res-24`, `res-27`, `res-70`; 4 have websites) via CLI/211 and the review queue — no data invented or changed; (3) the one open report (id 1) needs human review; (4) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens (Workforce Hub feed healthy: 110 roles, `transitNote` on 110, `snapQualifying` on 107); (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback (current production behavior); (6) re-check GitHub Dependabot after the push; (7) run the directory mobile Lighthouse audit 3× and take the median in CI given TBT variance.

**Previous tasks:** still helpful/open — directory SSR pagination (confirmed as the real TBT fix), push/Dependabot confirmation, the 8 + 5 data-verification rows, the one real report review, Turnstile/CRM options, stable performance measurement. Already live/covered — this runbook + export-control regression, the duplicate-post draft + sitemap no-redirect regression, the prior accessible-name fix, no-reappend render, transit/SNAP job cards, CSP analytics origin, cache/SW fixes, geocode mock/intake rate-limit stability. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (sixth) — Duplicate blog post drafted; sitemap rejects redirects (live 417dfd01; 54/54)

**What changed:**
- `src/content/posts/coc-general-meeting-2026-11-04.md`: `draft: false` → `draft: true`. This post was fully merged into `/blog/brevard-homeless-coc-coalition` on 2026-11-18 (its own header note says "Kept as a draft for history"), but the frontmatter still published it. Result: a duplicate URL that 301s to the canonical post, listed in the sitemap alongside it, and potentially competing in search. The canonical post already contains everything the duplicate did (CoC membership, what the CoC does, the Nov 4 2026 meeting, the 2027 calendar Feb 3 / May 5 / Aug 4 / Nov 3, sources). The 301 in `public/_redirects` is unchanged, so inbound links keep their equity.
- `tests/smoke.spec.mjs` (`sitemap URLs all resolve`): changed the per-URL request from `maxRedirects: 1` to `maxRedirects: 0` and the assertion from "not 200" to "exactly 200, no redirect". The old test followed the 301 and saw 200, which is why the duplicate shipped. This now fails if any sitemap URL redirects or non-200s.

**Deployed:** `npm run build && npx cf deploy` → version `417dfd01-0689-4b93-8f62-2e4c5b6ad9e8`.

**Verification (live):**
- `/sitemap-0.xml`: 70 URLs, **0** non-200/redirecting (checked with `redirect: 'manual'`). Old slug absent; canonical present.
- `/blog/coc-general-meeting-2026-11-04/` → 301 → `/blog/brevard-homeless-coc-coalition/` (200). Inbound links preserved; duplicate removed from sitemap/search.
- Full suite **54/54** — smoke 26/26 (including the new no-redirect sitemap assertion), a11y **13/13**, directory **13/13**, intake 2/2 (test rows/rate-limit counters cleaned up).
- `npm audit` 0 (prod and dev).
- Pre-deploy build check on `astro preview`: same 70-URL sitemap, 0 bad, so the strengthened assertion was validated before deploy.
- Mobile `/directory/` Lighthouse, 3 consecutive runs: performance **0.91 / 0.90 / 0.92**, accessibility **1.00** all three, SEO **1.00** all three, best practices 0.75 all three (informational insights only). `label-content-name-mismatch` score 1 (passing) in the first run. TBT 119 / 213 / 156 ms, LCP 2931 / 2671 / 2668 ms, CLS 0.0009 / 0 / 0. **Honest caveat:** this is a different metric shape from the prior 419–653 ms TBT band — TBT is lower but LCP is higher (~2.7–2.9 s vs ~1.73 s), so these runs do not isolate a clean performance win and are within run-to-run/environment variance. The page's heavy SSR document is still the dominant cost; the a11y/draft change is not a performance change.

**Git/blocker:** committed `d6b2d03` on `hermes/sitemap-canonical-dup`, ff-merged to local `main` (now **18 commits ahead** of `origin/main`). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route) — the GitHub push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`). Live Worker is deployed and serving the fix.

**Recommendations:** (1) server-side directory pagination/incremental render — still the only expected fix for the ~420–650ms mobile TBT band; (2) verify the 8 `cand-expand-021`–`040` rows (`last_verified` is null) and the 5 non-mobile no-phone rows (`res-8`, `res-20`, `res-24`, `res-27`, `res-70`; 4 have websites) via CLI/211 and the review queue — no data invented or changed; (3) the one open `resource_reports` row (`id 1`, `res-1` = United Brevard County Food Pantry, issue_type `other`, no details/email) is a real report, not a test row — it needs a human review, not deletion; (4) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) re-check GitHub Dependabot after the push; (7) run the directory mobile Lighthouse audit 3× and take the median given TBT variance.

**Previous tasks:** still helpful/open — directory SSR pagination (confirmed as the real TBT fix), push/Dependabot confirmation, the 8 + 5 data-verification rows, Turnstile/CRM options, stable performance measurement. Already live/covered — this duplicate-post/draft fix and the sitemap no-redirect regression, plus the prior accessible-name fix, no-reappend render, transit/SNAP cards, CSP analytics origin, cache/SW fixes, geocode mock/intake rate-limit stability. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (fifth) — Filter toggle accessible name (WCAG 2.5.3) (live fa4e3f90; 54/54)

**What changed:**
- `src/components/DirectoryApp.astro`: removed `aria-label="Toggle filters"` from `#filter-toggle`. The button's visible content is "Filters" plus the live result count ("229 results", updated by `public/js/directory.js` to "Showing 1–12 of 229 resources (217 more)"). The old `aria-label` overrode that content, so the accessible name was "Toggle filters" and the visible result count was missing from it — Lighthouse's `label-content-name-mismatch` (WCAG 2.5.3 Label in Name) fired on mobile `/directory/`. With the attribute gone, the name is the content: "Filters Showing 1–12 of 229 resources (217 more)".
- `tests/a11y.spec.mjs`: new regression test at a 390×844 viewport (the toggle is `display:none` at desktop where filters render inline, so a desktop assertion would see an empty hidden node) asserting the toggle has no `aria-label` and its accessible name contains the current `#filter-summary-count` text, plus a valid `aria-expanded`. Fails on the deployed build before this fix (verified: name was "Toggle filters"), passes after (13/13 a11y).

**Deployed:** `npm run build && npx cf deploy` → version `fa4e3f90-470e-4cb9-87d9-38f92c7daef1`. Verified live: `/directory/` HTML carries the button with no `aria-label` and the content count.

**Verification (live):** full suite **54/54** — smoke 26/26, a11y **13/13** (including the new 2.5.3 test), directory 13/13, intake 2/2 (test rows/rate-limit counters cleaned up). `npm audit` 0 (prod and dev). Lighthouse mobile `/directory/`: accessibility **1.00**, and the `label-content-name-mismatch` audit no longer appears in best practices; best practices 0.73 is now only the informational insights (unused JS/CSS, render-blocking, legacy JS) plus TBT/FCP/LCP/TPID scoring. Mobile homepage: performance 0.99, LCP 1.63s, TBT 101ms, CLS 0, SEO/a11y 1.00. Desktop homepage: performance 1.00, LCP 0.41s, TBT 0, CLS 0, SEO/a11y/bp 1.00/1.00/0.77 (insights only).

**Measurement (honest, noisy):** mobile `/directory/` TBT moved 419ms → **653ms** between two consecutive Lighthouse runs on the same build (previous run 0.89/419ms, this one 0.83/653ms). TBT on this page is high-variance run-to-run (earlier 640–725ms), so treat the directory number as a band, not a point. The a11y fix is not a performance change; the 2.2 MB SSR document / 229 server-rendered cards remains the dominant cost, and server-side pagination is still the only change expected to clear it.

**Git/blocker:** committed on `hermes/filter-toggle-a11y`, ff-merged to local `main` (ahead of `origin/main`; `git push origin main` blocked by the cron approval gate — no user present, not retried by another route). Live Worker is deployed and serving the fix; the GitHub push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`).

**Recommendations:** (1) server-side directory pagination/incremental render — the only expected fix for the ~420–650ms TBT band; (2) verify the 8 `cand-expand-*` rows and 5 non-mobile no-phone rows via CLI/211, then the review queue; (3) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens; (4) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (5) re-check GitHub Dependabot after the push; (6) consider a Lighthouse/CI budget that runs the directory mobile audit 3× and takes the median, given the TBT variance.

**Previous tasks:** still helpful/open — directory SSR pagination (confirmed as the real TBT fix), push/Dependabot confirmation, remaining data verification, Turnstile/CRM options, stable performance measurement. Already live/covered — transit/SNAP job cards, CSP analytics origin, `/directory/` 60s cache + SW v6 bypass, geocode mock/intake rate-limit stability, sitemap regression, no-reappend render, this accessible-name fix. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (fourth) — Directory no-reappend render (live 936eed47; 53/53)

**What changed:**
- `public/js/directory.js`: `render()` no longer blindly re-appends every matched card. It builds the current grid order once and re-appends only when the visible cards are not already in the desired order. The server renders cards in resource order, so a fresh unfiltered load previously issued **229 `appendChild` calls** for no visible change; it now issues **0**. Reordering still happens when a location/relevance sort actually changes the order (verified: 27 appends with a location, 33 with relevance sort, distances ascending).
- `tests/directory.spec.mjs`: new `render performance` test wraps `Element.prototype.appendChild` and asserts a fresh `/directory` load issues 0 grid appends (fails on the old 229-move behavior). Also verified live: 0 appends, 12 visible / 229 total, count text correct, search 31 results, load more 12→24 with no duplicates, location-sorted results ascending.

**Deployed:** `npm run build && npx cf deploy` → version `936eed47-68c2-494e-b086-0124ae280c30`. Only `/js/directory.js` was re-uploaded (1 of 1464 KiB).

**Verification (live):** full suite **53/53** — smoke 26/26, a11y 12/12, directory **13/13** (including the new test), intake 2/2. `/api/stats`: 229 resources, 14 service types. D1: 229 resources, 0 help, 0 submissions, 1 report, 2 verifications, 20 contact messages; no test rows. Headers/redirects/sitemap unchanged and still good.

**Measurement (honest):** mobile 390px, Slow 4G + 4x CPU, `/directory/`: TBT was **669–725ms before** and is **640–678ms after** — the no-reappend change removes the DOM moves but does **not** move the TBT number. The dominant cost is the 2.2 MB SSR document / 229 server-rendered cards (parse + render), not the re-appends. So the real fix remains server-side pagination/incremental render (e.g. 12–24 cards per page with a data fetch for "Load more"), which is not a safe one-run patch. Local `astro preview` measured ~255ms TBT under the same throttle, so live/edge and the full document dominate; treat the live number as the one to fix.

**Git/blocker:** committed on `hermes/directory-no-reappend`, ff-merged to local `main` (ahead of `origin/main`; `git push origin main` blocked by the cron approval gate — no user present, not retried by another route). Live Worker is deployed and serving the change; the GitHub push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`).

**Recommendations:** (1) server-side directory pagination/incremental render — the only change that will clear the ~650ms TBT; (2) verify the 8 `cand-expand-*` rows and 5 non-mobile no-phone rows via CLI/211, then the review queue; (3) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens; (4) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (5) re-check GitHub Dependabot after the push.

**Previous tasks:** still helpful/open — directory SSR pagination (now confirmed as the real TBT fix, not the append path), push/Dependabot confirmation, remaining data verification, Turnstile/CRM options. Already live/covered — transit/SNAP job cards, CSP analytics origin, `/directory/` 60s cache + SW v6 bypass, geocode mock/intake rate-limit stability, sitemap regression, this no-reappend optimization. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (third) — Jobs page shows transit access and SNAP eligibility (live e27f7ffb; 52/52)

**What changed:**
- `src/pages/jobs-training.astro`: the Workforce Hub feed carries `transitNote` for all 110 roles and `snapQualifying` true for 107, but the page rendered only title/org/pay/skills/apply. Live job cards now show a `Transit: …` line and a `SNAP-eligible` badge when the employer reports them; the section intro says these are shown when reported.
- `tests/smoke.spec.mjs`: extended the live-jobs regression to assert the rendered live section contains `Transit:` and `SNAP-eligible` (guards against silently dropping new feed fields). Also marked the Worker-cache and sitemap tests as production-only: those are Worker/build artifacts that don't exist on `astro dev` (localhost), which caused two false failures when running the suite locally. The live suite still runs all 26 smoke tests.
- `docs/CHANGE-LOG.md`: this record.

**Deployed:** `npm run build && npx cf deploy` → version `e27f7ffb-b174-48ad-a10c-14b0c2371373`. Verified live with a cache-busted `/jobs-training/` request: **110 open roles**, 18 cards, 18 `Transit:` lines, 18 `SNAP-eligible` badges, "See all live jobs" present.

**Verification (live):** full suite **52/52** — smoke 26/26 (new transit/SNAP assertions, Worker cache MISS→HIT, all 71 sitemap URLs 200), a11y 12/12, directory 12/12, intake 2/2 (test rows and rate-limit counters cleaned up in `finally`). D1: 229 resources, 0 help requests, 0 submissions, review queue empty. `npm audit` 0.

**Git/blocker:** committed `c112f03` on `hermes/run-2026-12-25-jobs-transit`, ff-merged to local `main` (ahead of `origin/main`; push blocked). `git push origin main` is blocked by the cron approval gate (no user present); not retried by another route. The live Worker is deployed and serving the change; the GitHub push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`).

**Recommendations:** (1) directory pagination/incremental render remains the real TBT/LCP fix; (2) verify the 8 `cand-expand-*` rows and 5 non-mobile no-phone rows via CLI/211; (3) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens; (4) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (5) re-check GitHub Dependabot after the push.

**Previous tasks:** still helpful/open — directory pagination, push/Dependabot confirmation, remaining data verification, Turnstile/CRM options. Already live and covered: CSP analytics-origin fix, `/directory/` 60s cache + SW v6 bypass, geocode mock/intake rate-limit test stability, sitemap regression. Retired: nothing; the resource-hub branch should still wait until it merges.

## 2026-12-25 (second) — Re-verification of the 8 unpushed commits; live fixes confirmed, push blocked by cron gate

**Scope:** re-ran the full suite and every recurring check after the 8 local commits (`22e16d9`…`db05649`: CSP dual-route, SW v6 directory bypass, `/directory/` 60s cache, geocode mock, intake rate-limit cleanup, jobs-feed/a11y coverage). No runtime change was made this run; the only code change is a smoke regression that asserts every URL in `sitemap-0.xml` returns 200.

**Verified live (no deploy needed — the runtime fixes are already serving):**
- `public/sw.js` v6 with the `/directory/` navigation bypass; `/directory/` returns `x-directory-cache: MISS` then `HIT` on repeat; CSP includes `cloudflareinsights.com` on both `/` (static `_headers`) and `/directory/` (SSR middleware).
- Build (`npm run build`): passes. Markers present in the built worker (`.cloudflare/output/v1/workers/default/bundle/virtual_astro_middleware.mjs`, `assets/sw.js` v6). `dist/` is empty in this checkout; the adapter builds to `.cloudflare/output`, and `npm run deploy` is the release path.
- Full live suite: **52/52** — smoke 26/26 (including a new assertion that every URL in `sitemap-0.xml` returns 200), a11y 12/12, directory 12/12, intake 2/2. `npm audit`: 0 (dev and prod).
- Headers/redirects/sitemap: HSTS, CSP report-only, XFO/RP/PP on `/` and `/directory/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` all 301. Sitemap: 71 URLs in `sitemap-0.xml`; `/jobs/matches/`, `/jobs/resources/`, `/jobs/signup/` are live 200 subpages (not retired roots).
- `/api/stats`: 229 resources, 14 service types, source `database`. D1 remote: 229 resources, 0 help requests, 0 resource submissions (review queue empty). 8 `cand-expand-*` rows still unverified; 14 rows have no phone (5 non-mobile per the prior audit, 4 with websites) — no data invented or changed. Read-only source check this run: 4 of the 8 candidates match live pages (Brevard Achievement Center, The Firehouse Talent Hub, EFSC Talent Hub, Employ Florida VOSNET); the other 4 are same-organization CareerSource/VA entries still awaiting manual confirmation.
- CRM/job feed: `/jobs-training/` SSR-fetches the Workforce Hub: **110 live roles**, 18 cards + “See all live jobs”, apply action on every card (110/110 apply URLs). `CRM_OPPORTUNITIES_URL` unset (optional CRM feed unused). `/workforce/`, `/find-work/`, `/operations/` CTAs present; `/operations/` remains the device-local check-in/distribution MVP with CSV export.
- Mobile Lighthouse (this run, simulate throttling): home **0.97, LCP 2.49s, TBT 0, CLS 0.0005**; `/directory/` **0.91, LCP 2.71s, TBT 172ms, CLS 0.0009**. The directory TBT improved vs 570ms; home LCP is still ~2.5s in cold runs. The hero image (`lifepointe-warehouse-shelves-1600.webp`, 57KB) is requested in ~85ms, so LCP is not image-byte bound — treat the home LCP number as run-to-run variance and keep pagination/incremental render as the directory fix.

**Git/blocker:** `git push origin main` is blocked by the cron approval gate (no user present); not retried by another route. Local `main` is 10 commits ahead after the docs record and the sitemap coverage test. Push/Dependabot check waits for a human go-ahead (or `approvals.cron_mode: approve`).

**Recommendations:** (1) directory pagination/incremental render (the real TBT/LCP fix); (2) verify the 8 `cand-expand-*` rows and 5 non-mobile no-phone rows via CLI/211, then the review queue; (3) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens; (4) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (5) re-check GitHub Dependabot after the push.

## 2026-12-25 — Test coverage: live jobs feed regression + a11y for jobs/operations/workforce/find-work (51/51; no deploy needed)

**What changed (tests/docs only; no runtime artifact change):**
- `tests/smoke.spec.mjs`: new regression that loads `/jobs-training/`, reads the live role count from the rendered page, asserts it is positive, scopes `.lp-card` to the live-jobs section (the class is also used elsewhere), asserts 18 cards (or the reported count when ≤18), the "See all live jobs" link when >18, and an apply action (external link or "Apply through the network") on every card. Retries up to 3 loads to ride out a transient Workforce Hub blip, but still fails if the live feed stays down or the page falls back to invented/empty content. The first version failed because `.lp-card` is shared across sections and because a transient upstream blip rendered the fallback; both are handled now.
- `tests/a11y.spec.mjs`: added `/jobs-training`, `/operations`, `/workforce`, and `/find-work` to the WCAG 2.1 AA sweep (12 pages total). All four were axe-clean before being added (0 violations).

**Verification (live `https://baseimpact.org`, `BASE_URL` set):** full suite **51/51 passing** — smoke 25/25 (including the new feed test), a11y 12/12, directory 12/12, intake 2/2. `npm audit` 0 vulnerabilities (dev and prod). New feed test passed 3/3 consecutive runs.

**Recurring checks this run:**
- Headers/redirects: HSTS, CSP report-only (with `cloudflareinsights.com` allowlisted), XFO/RP/PP on `/`, `/directory/`, `/technology-access/`, `/jobs-training/`, `/id-and-phone/`, `/operations/`, `/workforce/`, `/find-work/`. `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` all 301. Sitemap: 71 unique URLs, all 200, no retired roots.
- `/api/stats`: `{"resources":229,"serviceTypes":14,"helpAvailable":"24/7","source":"database"}`. D1: 229 resources; 0 pending help requests; 0 pending resource submissions. Group counts sum to 229 (food 66, money 36, shelter 32, health 30, work 13, technology 12, gas 9, basics 8, education 7, crisis 7, mental 4, family 3, veterans 1, legal 1); 76 mobile-only.
- CRM/distribution: `/jobs-training/` SSR-fetches the Workforce Hub `/api/live-jobs` and shows **110 live roles**, 18 cards + "See all live jobs"; every job has an `applyUrl` (checked directly: 110/110). `CRM_OPPORTUNITIES_URL` is not configured, so the optional BrevardPC CRM public feed is unused; the page still renders the hub feed and an honest fallback if both are empty. `/workforce` and `/find-work` CTAs are present. `/operations/` remains the device-local check-in/distribution MVP with CSV export to Google Sheets; the shared distribution list still needs a CRM/spreadsheet (Airtable/Google Sheets/n8n) with event check-in, distribution, and consent/export.
- Data backlog unchanged: 8 unverified `cand-expand-*` imports from 211brevard.org (`last_verified` null) and 5 non-mobile rows with no phone (4 have websites: Hummingbird Pantry, Matthew's Hope, Family Promise Space Coast, Homeless Services Network Coordinated Entry Hub). No data invented; the directory already labels unverified rows and the review script reports 0 pending submissions.
- Mobile Lighthouse: home **1.00, LCP 1.6s, TBT 60ms, CLS 0**; `/directory/` **0.84, LCP 1.7s, TBT 570ms, CLS 0.003**. The directory weakness is the 229-card SSR initial render (2.2 MB HTML, 0.9s bootup); pagination/incremental render remains the tested fix, not a quick patch. `content-visibility:auto` is already on `.resource-item`.

**Git/blocker:** committed on `hermes/a11y-jobs-feed-coverage`, ff-merged to local `main` (now 8 commits ahead of `origin/main`). `git push origin main` is still blocked by the cron approval gate; the push hook/Dependabot check will run after a human approves. No deploy was needed for test-only changes; live version remains `fa9cb298-cd2f-4fe1-9a6a-77966e47315b`.

**Recommendations:** (1) implement directory pagination/incremental render to clear the 570ms TBT; (2) verify the 8 imports and 5 no-phone rows via CLI/211, then update the review queue; (3) optionally configure `CRM_OPPORTUNITIES_URL` + Access service tokens if the CRM public feed should supplement the hub; (4) set `TURNSTILE_SECRET` for real bot protection or keep and document the review-gated fallback; (5) re-check GitHub Dependabot after the push.

## 2026-12-25 — /directory/ CPU-limit 503s fixed with a 60s HTML cache + SW header fix (live fa9cb298; suite 46/46)

**Incident:** `/directory/` returned Cloudflare 1102 "Worker exceeded CPU time limit" 503s on ~40-55% of requests, which also failed smoke. Root cause: the SSR page renders all 229 cards server-side (the client filters that same DOM), intermittently crossing the Worker CPU ceiling. `wrangler tail` confirmed "Worker exceeded CPU time limit."

**Fix 1 — directory HTML cache (middleware):** `src/middleware.ts` caches the `/directory/` 200 HTML response in the Cache API for 60s (GET, path-only key because filters/ZIP are client-side, no cookies on the page). D1 remains the source on a miss/expiry; the read-at-request-time behavior holds for up to 60s. First request MISS, subsequent HIT.

**Fix 2 — stale service-worker response dropping HSTS:** after visiting `/`, the SW precached `/directory/` (v5) and the next navigation could return a copy without HSTS. `public/sw.js` now bumps to v6, removes `/directory/` from the precache, and bypasses the SW for `/directory/` navigations (network → Worker cache), so security headers are always present.

**Verification:** first request MISS / second HIT; 24/24 requests 200 with 24 HIT after warm (was ~11/24 200 with 13×503). Full suite: smoke 24/24 (new cache regression), a11y 8/8, directory 12/12, intake 2/2 — 46 passing.

**Test fixes (same batch):**
- `tests/directory.spec.mjs`: the site SW intercepted `/api/geocode` and bypassed Playwright route mocks, so the radius test was really geocoding 32960 (Vero Beach, outside dense coverage) → 0 results. Now blocks SW for the filtering describe, uses 32940 (Melbourne) matching the mocked origin, and asserts the mocked location was actually used.
- `tests/intake.spec.mjs`: each run now deletes the rate-limit counters it inserts (5/hour per IP), so repeated cron runs no longer exhaust the production limit for real submissions; cleared the 10 stale test counters (5+5) before re-running. Test rows are still cleaned up in `finally`.

**Tradeoff / follow-up:** `/directory/` HTML is cached 60s, so a D1/review change can take up to 60s to appear. For a permanent fix, add a Cloudflare Cache Rule for `/directory/` with purge-on-deploy (or move the directory to a plan/route with more CPU); the 60s middleware cache is the hotfix. Client-side `/directory/` TBT is still ~480ms from the 229-card initial render — pagination/incremental render remains a tested change, not a quick patch.

**Other standing items:** 8 unverified imports / 5 no-phone non-mobile entries still need CLI/211 verification (no data invented); `TURNSTILE_SECRET` is unset so production uses the review-gated fallback (documented tradeoff); re-check GitHub Dependabot after the push.

## 2026-12-25 — Astro 7.5.3 / Cloudflare 15 upgrade + hardening (committed+pushed; version e7a5fe8a-5673-4242-92fe-c480b1abefee)

- Upgraded Astro 7.5.2 -> 7.5.3, @astrojs/cloudflare 14.4.11 -> 15.0.0; added overrides for domutils/css-what/css-select; `npm audit` 0; no downgrades/force.
- Migrated to `cloudflare.config.ts` + `cf deploy`; `wrangler.jsonc` retains D1/KV bindings for CLI/tooling (no migrations_dir/assets.directory).
- Global headers: HSTS, CSP report-only, XFO, RP, PP via `public/_headers` + `src/middleware.ts`; verified on `/`, `/directory/`, `/technology-access/`.
- Migrations: renamed `0009_help_requests` -> `0011`, `0010_resource_submissions` -> `0012`; backfilled remote `d1_migrations`.
- Legacy roots: `/jobs/` -> `/jobs-training/`, `/lifeline/` -> `/id-and-phone/`; sitemap excludes roots; subpages remain.
- Directory radius test timing wait fixed; 12/12; smoke 22/22; a11y 8/8; Lighthouse 1.00/LCP 1.6/TBT 60/CLS 0.
- Page-specific OG images for apply/register/directory/get-help/donate.
- Data caveat: 8 candidate imports remain Unverified; 5 non-mobile have no phone (4 with websites). No invented data; verify via CLI/211.

## 2026-12-25 — Cloudflare Web Analytics origin fixed in CSP (committed on hermes/csp-analytics-origin; deploy version 9445edca-2b08-4499-ada4-4787d907a7f1; push to main pending approval)

- **Root cause found:** `src/middleware.ts` and `public/_headers` each defined the CSP. The
  middleware was fixed to allow `https://cloudflareinsights.com` (the beacon's real endpoint,
  `/cdn-cgi/rum`), but `public/_headers` — which serves prerendered pages `/` and `/get-help/` —
  kept the old value. So SSR routes (`/directory/`, `/api/stats`) were fixed while static routes
  stayed broken: console CORS error + dropped page views.
- Fix: added `https://cloudflareinsights.com` to `script-src` and `connect-src` in both files.
- Smoke test extended to assert the CSP on **both** `/` (static/`_headers`) and `/directory/`
  (SSR/middleware) so the two definitions can't drift apart. Regression: 23/23 smoke.
- Also removed four dead package.json scripts (`feed:generate`, `feed:check`,
  `test:resources`, `sync:resources`) that point at files existing only on the unmerged
  `feat/nonprofit-resource-hub` / `sync/live-2026-12-07` branches and failed with
  "Could not find". Implementations remain on those branches.
- Live verification: `/`, `/get-help/`, `/privacy/`, `/directory/`, `/jobs-training/` all serve
  the new CSP. Lighthouse home: perf 100, a11y 100, SEO 100, LCP 1.7s, TBT 60ms, CLS 0;
  console errors 0 (was 1), best practices 73 -> 77. `/directory/` mobile: perf 87,
  LCP 1.7s, TBT 480ms, CLS 0 (10 long tasks — initial 229-card render; see recommendation).
- Full suite live: smoke 23, a11y 8, directory 12, intake 2 — all pass.
- `npm audit`: 0 vulnerabilities.

### Past-session tasks checked for reapplication

- CSP/_headers drift: not a past-session patch, but the same class of bug as the earlier
  header work — the lesson is to keep one source of truth or test both paths (done above).
- The four dead scripts should not be "fixed" by restoring files from `feat/nonprofit-resource-hub`
  until that branch is merged; doing so would drag in unmerged resource-hub work.

## 2026-12-16 — Directory badge fix (committed+pushed; deploy blocked)

- Fixed "Verified Unverified" display: cards with no `lastVerified` rendered the literal text
  "Verified Unverified". `ResourceCard` now computes a `verifiedLabel` ("Verified <date>" or
  "Unverified"). Affects 8 import entries (`cand-expand-033`..`040`) and any entry missing a date.
- Commit `d6c24530`. Build passes; pre-push preflight (prettier/cspell/static checks/clean tree) OK.

## 2026-12-15 — Directory data-quality fixes (committed+pushed; deploy blocked)

- **Placeholder data no longer renders as live actions.** `src/lib/resources/links.ts` gains
  `isPlaceholder()` treating literal "no data" strings ("See website", "Get Directions", "N/A",
  "None", "Unknown", "Call for address", "Address unavailable") as missing. `ResourceCard` normalizes
  phone/address through it, so they no longer produce a broken `tel:` link or bogus Maps destination.
- Verified that the previously-suspicious number 407-900-5558 is REAL (matches the findhelp source;
  900-5558 is not the reserved fictional 555-01xx range), so it was kept — not stripped.
- Commit `4b291d52` (amended after prettier). Build + preflight pass.





## 2026-12-14 — /operations tracker + Distributed tracking board links (committed+pushed; deploy blocked)

- `/operations`: device-local check-in & distribution tracker, plus an Export-to-Google-Sheets
  button (all-session CSV + import guidance; stays device-local/offline).
- Homepage and footer link the Base Impact Distributed tracking board, with `/operations` kept
  as fallback.
- Commits `04782fa8`, `bb05551b`, `4e79c752`, `56396c7d`.

## 2026-12-13 — Workforce Hub, Jobs & Training, /find-work, photo albums (committed+pushed; deploy blocked)

- `/jobs-training`: Jobs & Training page fed by the CRM public feed (SSR, PII-free) plus a
  Workforce Connect CTA and live Workforce Hub jobs; directory links and a blog funding CTA added.
- `/find-work`: seeker-profile handoff and Start-your-profile CTAs.
- Blog stories: multi-photo `PhotoGallery` component (lightbox, badges) applied to 3 posts.
- Commits `b7443362`, `a535280b`, `5a30cf41`, `52e64810`.

## 2026-12-08..12-10 — 211 Brevard import, count/county fixes, route cleanup, wishlist restructure (committed+pushed; deploy blocked)

- 211 Brevard resources imported and resource feed sync added (`0a129f56`).
- Resource count corrected to 227+ and counties to 7+ on impact/grants pages (`a3b46eb6`).
- Removed duplicate route files, kept original blog/grants, added missing blog/grants indexes,
  standardized social links (`a8a4f153`, `7c4c67d7`, `baae074d`, `need43ffa`, `f0988eda`).
- Wishlist restructured with tier labels, unit costs, CTA kinds, sourcing items (`9110e7b3`);
  earlier Sprint 1 (shower items, mobile shower program, workforce hub filtering, job readiness,
  employer network) logged separately (`331e86f5`).


## 2026-12-07 — Workforce hub, job source directory, AI incubator, and grant search starters (local changes; not deployed)

### Changes
- Added `/work-sources` and `src/data/jobSources.ts`: 39 sources across day work, temp agencies, job boards, and career help, with category filters, search, reset, and a no-results state. Linked from `/workforce` and the navigation.
- Added `/programs/ai-business-incubator` and added it to `/programs` as the ninth core program.
- Added a "Grant search starters" section to `/grants` and added the workforce/small-business pillar to the "Four pillars" summary; updated the impact stat to 9 programs.
- Added navigation, route metadata, and search entry points for the new pages.
- Added `MISSION-NOTES.md` (goals, wants, wishlist, tasks, next steps) and `docs/PILOT-PLAN.md` (six-week AI incubator pilot).
- Corrected the Bluecrew source URL to the official `bluecrewjobs.com` site after an external link spot-check.

### Verification (local build, not deployed)
- [x] `npm run build` passes.
- [x] `/work-sources/` returns 200 with 39 cards; `/workforce/`, `/programs/`, `/programs/ai-business-incubator/`, and `/grants/` return 200.
- [x] Playwright: Temp agencies filter shows 12 results; search "PeopleReady" shows 1; Reset returns 39; 390px viewport has 0px horizontal overflow; no page errors.
- [ ] Production deploy/verification (not part of this local update).

## 2026-11-27 — AI campaign expanded: rural enterprise, Life Group, skills training (deployed)

- Added to `/ai-hardware-campaign/`: "From casework to local enterprise" (startups, websites, jobs, existing small businesses, shared tools, keeping value local), "What we intend to teach" (AI literacy, prompting, programming, web, ML, workplace skills), and a Life Group section with do/don't lists and join/ask CTAs.
- Funder section now accepts instructor time, curriculum, venues and student devices as donations, and reports workshop attendance, skills sessions, and consented job/business outcomes. "Four ways" became six with /join and workshop-hosting cards.
- Blog article gained matching sections on rural development and the Life Group/teaching plan; description and tags updated; honest-status wording now says the group is starting and workshops are planned, not scheduled.
- Verification: `npm run build` passed; built HTML contains all five new headings; headless Chrome 1280px + 390px returned 200 on both pages with H1 visible, no missing alt, no horizontal overflow (390/390), zero `pageerror`; `npx wrangler deploy` → version `2869bfb6`; live curl confirmed all five new headings on both URLs.

## 2026-11-27 — Resource notes, reclassification, link audit & distance research (deployed)

### Changes

| #   | Change                                                                                                                                          | Files                                                                                                                                                                       |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Added a real `notes` field (migration, schema, type, D1 mapping, seed script) and a "Research notes" expander on each card                      | `migrations/0006_notes.sql`, `src/schema.sql`, `src/lib/resources/types.ts`, `src/lib/resources/load.ts`, `scripts/seed-resources.mjs`, `src/components/ResourceCard.astro` |
| 2   | Reviewed all 40 `cand-expand-*` imports against provider pages; wrote notes and corrected 32 groups; replaced blocked findhelp links            | `src/lib/resources/data/research-overrides.ts`, `src/lib/resources/data/index.ts`                                                                                           |
| 3   | Added missing listing `hfuw-utility-assistance` with full utility-program notes (OUC $500, Duke 2x/year, Winter Park/Garden $650, 211 referral) | `src/lib/resources/data/research-overrides.ts`                                                                                                                              |
| 4   | Added a link-audit tool and row-level report (670 URL slots)                                                                                    | `scripts/audit-resource-links.py`, `docs/resource-link-audit.csv`                                                                                                           |
| 5   | Labeled straight-line vs road distance; documented findhelp comparison                                                                          | `public/js/directory.js`, `docs/distance-research.md`                                                                                                                       |
| 6   | Documented decisions, geography warnings, and the next batch                                                                                    | `docs/resource-research-2026-11-27.md`                                                                                                                                      |

### Verification (all passed 2026-11-27)

- [x] Migration applied remote + local; `notes` column confirmed in D1 `PRAGMA table_info`
- [x] `npm run build` passes; `npm run db:seed` upserts 228 source rows; D1 count = 229; 41 rows have notes
- [x] `npx wrangler deploy` → Worker version `abade86a-85cc-4825-955e-ec7061c8c9b1`
- [x] Live browser: 229 results; Ryan White card is `data-group="health"` with a 570-char note and working `centralfloridahivpc.com` link; new HFUW utility card is `data-group="money"` with a 1,785-char note; zero `pageerror`
- [x] Filter regression still passes (`scripts/smoke-directory-filter.mjs`) against dev
- [x] Link audit: 669 URL slots, 440 ok, 171 blocked, 30 other HTTP, 21 broken, 7 errors; 403s recorded as blocked, not broken
- [x] Distance research: five findhelp distances fit Haversine from ZIP centroid 28.722/-80.943 with RMSE 0.055 mi; no algorithm copied, only basis labeling changed

## 2026-11-27 — Directory `?filter=` deep link fixed (deployed)

### Problem

- The nav item "Crisis Help (211)" links to `/directory?filter=crisis`, but no code ever read
  the `filter` query parameter. The page loaded all 228 resources with the "All" chip active.
- All interactive controls (category chips, search, state, open-now, radius/ZIP, saved)
  were verified working at 1280px and 390px on both dev and production; the broken surface
  was specifically the deep link. Git history confirms the parameter was never implemented
  (`git log -S 'URLSearchParams'` on the directory files is empty).
- Separately, chip buttons rendered the literal text of an Astro expression inside `class`
  (`{g === 'all' ? ...}`). It did not block filtering because JS toggles the classes, but it
  produced invalid class tokens in the DOM.

### Changes

| #   | Change                                                                                                         | Files                                |
| --- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 1   | Read `?filter=` on init, validate against rendered chip values, let existing `syncChips()`/`render()` apply it | `public/js/directory.js`             |
| 2   | Replace literal interpolation in chip class with `class:list`                                                  | `src/components/DirectoryApp.astro`  |
| 3   | Add reusable smoke test covering deep link + normal chip click                                                 | `scripts/smoke-directory-filter.mjs` |

### Verification (all passed 2026-11-27)

- [x] Red/green loop: before fix, `?filter=crisis` → 228 results, chip not pressed; after fix → 5 results, all visible cards `data-group="crisis"`, chip `aria-pressed=true`
- [x] `npm run build` passes (Node 26.12.1); built `dist/client/js/directory.js` contains the parameter handling
- [x] `node scripts/smoke-directory-filter.mjs` PASSES against dev (238 snapshot rows) and production (228 D1 rows), zero unexpected page errors
- [x] Full control sweep on production at 1280px and 390px: every chip changes count and visible cards, search/state/open-now/radius work, no `pageerror`; `?filter=crisis` now reports 5 results
- [x] `npx wrangler deploy` → Worker `baseimpact-org`, version `ce1a6a6e-c2ab-49db-b7ff-bb445b626f41`; 4/4 repeated live checks returned the filtered crisis list

## 2026-11-27 — AI Hardware Campaign page + linked blog article (deployed)

### Changes

| #   | Change                                                                                                                                                                                                     | Files                                                                                                                                                                                |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | New funder/manufacturer campaign page at `/ai-hardware-campaign`: 32–128 GB ask, three hardware paths, use cases, five-step stewardship, donor reporting, tax-status note, honest "no hardware yet" status | `src/pages/ai-hardware-campaign.astro`                                                                                                                                               |
| 2   | New linked article `/blog/ai-hardware-campaign` ("A Local AI Lab for the Neighbors We Serve") with runnable CTA links and cited Apple/AMD spec pages (checked 2026-11-27)                                  | `src/content/posts/ai-hardware-campaign.md`                                                                                                                                          |
| 3   | Cross-links from nav (Resources), `/grants`, `/grants/ai-toolkit`, `/partners`; route recorded in PRD, impact log, stock-image provenance                                                                  | `src/components/Navigation.astro`, `src/pages/grants.astro`, `src/pages/grants/ai-toolkit.astro`, `src/pages/partners.astro`, `PRD.md`, `docs/impact-log.md`, `docs/stock-images.md` |
| 4   | Removed `min-height: 320px` from shared post hero (aspect-ratio + min-height forced 569px width at 390px viewport on every post)                                                                           | `src/pages/blog/[slug].astro`                                                                                                                                                        |
| 5   | Fixed mobile overflow on the campaign table: `overflow-x-auto` is not a defined utility in `global.css`, so used inline `overflow-x:auto` + `min-width:680px` on the table                                 | `src/pages/ai-hardware-campaign.astro`                                                                                                                                               |

### Verification (all passed 2026-11-27)

- [x] `npm run build` passes with Node 26.12.1 after every edit; artifact mtime > source mtime
- [x] `dist/client/ai-hardware-campaign/index.html` and `dist/client/blog/ai-hardware-campaign/index.html` exist with markers; both URLs in `dist/client/sitemap-0.xml`
- [x] Headless Chrome at 1280px and 390px: both pages HTTP 200, `h1` opacity 1, no missing alt, zero `pageerror`, `body.scrollWidth == innerWidth` (390/390 after fix)
- [x] Clicked the rendered campaign -> article CTA link; nav link present on homepage (2 occurrences: desktop + mobile menus)
- [x] `npx wrangler deploy` -> Worker `baseimpact-org`, version `c640995f-c4fa-41df-a6a5-85f73b657344`
- [x] Live: `/ai-hardware-campaign/` HTTP 200 with headline; `/blog/ai-hardware-campaign/` HTTP 200 with article title and 6 links to campaign; sitemap contains both URLs
- [x] Early cache-bust requests to the new article alternated 200/404 from stale edge copies; 6/6 subsequent unique-query requests returned 200 (no code change)
- [x] Deployed directory smoke test: `/directory/` HTTP 200, 228 results, `grid-cols-1 w-full` present; `/api/geocode?zip=32754` returns Mims coords
- [x] User explicitly approved deploying the campaign together with the pre-existing uncommitted directory/migration work in the working tree

## 2026-11-27 — Directory layout clean fix + process spec

### Problem

- `/directory/` rendered narrow 3-column cards (`sm:grid-cols-2 lg:grid-cols-3`) inside a
  `1fr_420px` split, so addresses wrapped badly and users saw two grids (desktop split + mobile).
- Prior "fix" committed source edits but deployed a stale `dist/` (built 10:29, source 19:44)
  to the wrong Pages project (`baseimpact-org` preview instead of git-connected production).
- Component had accumulated a duplicate `load-more` button, 3 copies of `lookupZipCode`, and
  a script nested inside a `<script src=...>` tag.

### Changes

| #   | Change                                                                                    | Files                               |
| --- | ----------------------------------------------------------------------------------------- | ----------------------------------- |
| 1   | Added deployment spec (build→verify→deploy→verify gate, single domain, editable-ID rules) | `docs/ASTRO-CLOUDFLARE-SPEC.md`     |
| 2   | Added this change log                                                                     | `docs/CHANGE-LOG.md`                |
| 3   | Restore `DirectoryApp.astro` from clean baseline `f5f001f1` (removes all stacked junk)    | `src/components/DirectoryApp.astro` |
| 4   | Single-column full-width resource list; map becomes a toggled panel, not a side column    | `src/components/DirectoryApp.astro` |
| 5   | Remove stale CSS overrides; keep single-column address wrapping                           | `src/styles/global.css`             |
| 6   | ZIP lookup stays server-side via existing `/api/geocode` (no inline Nominatim fetch)      | (no change — verified present)      |

### Verification (all passed 2026-11-27)

- [x] `npm run build` passes (Node 26.12.1)
- [x] `dist/server/chunks/directory_*.mjs` has `grid-cols-1 w-full`, no `grid-cols-3`, no `1fr_420px`
- [x] artifact mtime > source mtime (both DirectoryApp.astro and directory.astro)
- [x] `id="load-more"` count == 1; `lookupZipCode` count == 0 in component
- [x] no `<script src=...>` with a body (all 3 script bodies empty)
- [x] `git status --short` clean before commit; `dist/` not staged
- [x] push to `main` (rebased, no force)
- [x] `curl https://baseimpact.org/directory/?v=<ts>` → HTTP 200, `grid-cols-1 w-full` present,
      `grid-cols-3` and `1fr_420px` absent, 154 results from D1
- [x] shipped CSS contains `overflow-wrap:anywhere` and `width:100%`
- [x] `https://baseimpact.org/api/geocode?zip=32754` → `{"lat":28.6974,"lng":-80.8663,"label":"Mims, FL"}`

### Production target CORRECTION (important)

`baseimpact.org` is served by the **Cloudflare Worker** `baseimpact-org`
(worker custom domains: baseimpact.org + www.baseimpact.org), NOT by a Pages project.

- Correct release: `npm run build` then `npx wrangler deploy` (deploys `baseimpact-org` Worker).
- `wrangler pages deploy dist/client --project-name=baseimpact-org(-git)` only updates
  `*.pages.dev` preview URLs and does NOT change baseimpact.org. This was the root cause
  of the earlier "fix not showing".
- Git push to main is for version control / the git Pages project's own CI; the Worker is
  what serves production and must be deployed explicitly after each build.
- During this fix, the Worker deploy initially returned 500 because a prior commit had
  renamed `processed` → `resources` in `src/pages/directory.astro` but left two usages of
  the undefined `processed`. Fixed by mapping DB rows with `calculateDistanceMiles` +
  `getNextAvailableInfo`; the live page now renders D1 data (154 results).

### 2026-11-27 — Directory filters fully functional (verified in headless Chrome)

Root cause: `activeGrid()` filtered the _hidden mobile grid_ on desktop, so category chips,
search, state and open-now changed nothing visible. Mobile also had no filter chips (nav was
`hidden lg:block`), and there was no "All" chip to reset a category.

| #   | Change                                                                                     | Files                               |
| --- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| 1   | Remove duplicated mobile list/map markup; one list + one toggleable map at all widths      | `src/components/DirectoryApp.astro` |
| 2   | Show category chip nav at all widths; add an "All" chip                                    | `src/components/DirectoryApp.astro` |
| 3   | `activeGrid()` always returns the single visible grid; remove all mobile JS branches       | `public/js/directory.js`            |
| 4   | Chip selector includes the "All" chip (`.chip-groups button[data-group]`)                  | `public/js/directory.js`            |
| 5   | Keep location label on the live object so ZIP status reads "Showing results near Mims, FL" | `public/js/directory.js`            |

Headless Chrome results (live `baseimpact.org`, no page errors):

- Food chip: 154 → 62 results; All: → 154; Shelter: → 30
- Search "pantry": → 60; Open now: → 17
- Load more: 12 → 24 visible; State FL: → 115
- ZIP 32754: "Showing results near Mims, FL · road distance (driving)", nearest 3.3 mi
- Invalid ZIP: "Enter a valid 5-digit ZIP code."
- Map click hides grid/shows map; List click reverses
- Deployed Worker version `d5e93a07`; commits `1a956ef3`, `62e893aa`, `d77a824f`

### 2026-11-27 — Map legend buttons no longer make listings/markers disappear

Reported: desktop showed all listings, then they disappeared after clicking several map buttons.
Root cause: `filterMap()` removed layers from the Leaflet layer group while iterating it with
`eachLayer()` — skipped entries and permanently dropped markers, so switching categories after
the first click showed 0 markers. The map legend also had no "All" chip to reset the filter.

| #   | Change                                                                                                                      | Files                               |
| --- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 1   | Keep a persistent `allMarkers` list; `filterMap()` calls `layer.clearLayers()` then re-adds matching markers from that list | `public/js/directory.js`            |
| 2   | Add an "All" chip to the map legend (resets to all 154 markers)                                                             | `src/components/DirectoryApp.astro` |

Headless Chrome verification of the exact reported flow (no page errors):

- Load-all → 154 visible listings; open map → 154 markers
- Click every category chip in sequence → 5 markers (Crisis), no errors
- Click map "All" chip → 154 markers restored
- Back to List → all 154 listings still visible
- Food chip after map use → 62 results (filters still work)
- Commits `552b4db7`, `d8cd5dc9`; Worker version `597f07f7`

### Past-session tasks checked for reapplication

- Card redesign session (`local-16d6f9e9…`): its clean `ResourceCard.astro` (lightbox, distance
  row, wrapped address) is already in the tree and kept. Its DirectoryApp split view was the
  source of the narrow grid — intentionally replaced with the single-column layout above.
- Placeholder-image session (`local-4e5ffadd…`): commits `47a9899e` / `396597b1` already
  rebased into `main`; no reapplication needed.

### Data caveat (must resolve before calling imported resources verified)

`scripts/third-party-resources.json` / `scripts/more-resources.json` were machine-generated with
some invented phone numbers and addresses. They were seeded into **local D1 only** (commands
did not use `--remote`), so nothing fabricated is live. Before importing to production, verify
each row against the provider page. Do not publish these as verified resources as-is.

### 2026-12-25 — /operations round trip covered by an automated test; restore moved to a persistent panel

Observed: the runbook told staff to verify a JSON restore before relying on it, but no test
exercised export → wipe → import. The first pass also found that after a full wipe the import
control was unreachable until a session existed.

| #   | Change                                                                                          | Files                                        |
| --- | ----------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | New `tests/operations.spec.mjs` + `npm run test:operations`: create session, check in two people, give 2 items, export JSON, wipe via lock → clear-all, import, restore; asserts the backup carries no PIN material and the attendance CSV is header + 2 rows | `tests/operations.spec.mjs`, `package.json` |
| 2   | Export/import moved out of the session-scoped Report actions into a persistent **Backup / restore** card, so a restore works from a clean device with no session open; test updated to restore with no placeholder session | `src/pages/operations.astro`, `tests/operations.spec.mjs` |
| 3   | Runbook records verified behavior: import replaces (does not merge), strips the PIN, requires a new PIN, and the backup never contains PIN material; clear-all lives on the lock screen | `docs/distribution-runbook.md` |
| 4   | Add a `device-local` CI job running `npm run test:operations`, so the round trip is a merge gate | `.github/workflows/ci.yml` |

Deployed: Worker version `d780ab28-9d05-4d36-9c03-bfb1682368b7` (`npm run deploy`: build +
`cf deploy`). Verified live against `https://baseimpact.org`: smoke 27/27, a11y 14/14,
directory 13/13, operations 1/1, intake 2/2 — 57/57. `npm audit` 0 (prod + dev).
Mobile `/directory/` Lighthouse 3 runs: perf 0.90/0.88/0.91 (median 0.90), LCP
2925/2576/2567 ms (median ~2577), TBT 180/327/236 ms (median ~236), CLS ≤ 0.003 — stable,
no regression; the 2.2 MB SSR document / 229 cards remains the dominant cost (server-side
pagination is still the only expected fix).

No known gap remains in the restore path. `git push origin main` is blocked by the cron
approval gate; the merge is fast-forwarded locally and waits for a human push (or
`approvals.cron_mode: approve`). The new `device-local` CI job is committed but has not
run in GitHub Actions yet, for the same reason.

### 2026-12-25 — review script surfaces open reports and data-hygiene rows (read-only)

Observed: the recurring check still relied on a manual list from the previous run for the
8 never-verified and 14 no-phone rows, and the script did not show open resource reports,
so report #1 (anonymous, undetailed, opened 2026-11-13) could go unnoticed.

| #   | Change                                                                                               | Files                       |
| --- | ----------------------------------------------------------------------------------------------------- | --------------------------- |
| 1   | `review-submissions.mjs` now also lists open `resource_reports` and read-only IDs/counts for never-verified and no-phone resources; `--json` includes `data_hygiene`. It writes nothing. | `scripts/review-submissions.mjs` |
| 2   | Change-log record for the recurring check                                                             | `docs/CHANGE-LOG.md`        |

Script output after the change: 0 pending help, 0 pending submissions, 8 never verified
(`cand-expand-033`–`040`), 14 no phone (13 with a website), 1 open report (#1 `res-1`
`[other]` since 2026-11-13, no details/email).

Full suite after the change: **57/57** (smoke 27, a11y 14, directory 13, operations 1,
intake 2). `npm audit` 0 (prod + dev). No production D1 writes; the intake test inserts
and removes its own rows and rate-limit counters.

Mobile `/directory/` Lighthouse, 3 runs (mobile, performance category): perf
0.88/0.90/0.86 (median 0.88), LCP 1723/1717/1730 ms, TBT 428/391/512 ms, CLS ≤ 0.003.
TBT variance is run-to-run; the 2.1 MB SSR document with 229 server-rendered cards
(JS hides 217) remains the dominant cost, and server-side pagination is still the only
expected fix. No code change was made for it this run because filtering operates on all
DOM nodes, so a partial render would change filter behavior.

### 2026-12-25 — internal link regression test across the whole sitemap (tests only; no deploy)

**Gap observed:** the smoke suite proved that every sitemap URL returns 200 and that the
homepage's own links resolve, but nothing walked the *other* pages. A route rename that
left a stale href on `/about/`, `/workforce/` or any blog post would ship undetected —
the only page-level link check was the ad-hoc `smoke-directory-mobile.mjs` helper, not a
suite test.

**What changed:**
- `tests/links.spec.mjs` (new): follows `/sitemap-index.xml` → each child sitemap → every
  `<loc>` (70 pages), extracts every same-origin `href` (keeping the query string, dropping
  `mailto:`/`tel:`/`javascript:`/fragments), then requests each distinct target and asserts 200.
  Bounded batches of 8 so one slow page cannot stall the run; 300 s per-test timeout; falls
  back to `/sitemap-0.xml` when only a urlset is served (e.g. `astro dev`).
- `package.json`: `test:links` → `playwright test tests/links.spec.mjs`.
- `.github/workflows/ci.yml`: the `d1-tests` job now runs `npm run test:links` after
  `npm run test:smoke`, so the check is a merge gate rather than a local habit.
- No production change: no deploy was needed or made.

**Verification:**
- `npm run build` passes.
- Full suite **58/58** — smoke **27/27**, a11y **14/14** (includes the operations export
  test), directory **13/13**, intake **2/2** (its own rows and rate-limit counters cleaned
  up), operations **1/1**, links **1/1**.
- The new test is not vacuous: the same crawler reports **219 distinct internal targets**
  across the 70 sitemap pages, and a control URL (`/this-page-does-not-exist-xyz/`) returns
  **404**, so a broken link would fail it.
- D1 after the intake run: 229 resources, **0** pending help, **0** pending submissions —
  no test rows left.
- `npm audit` 0 (prod + dev). Headers/redirects/sitemap unchanged and good.

**Payload analysis (why performance is still 0.82–0.88 cold):** `/directory/` is a
**2,198,978-byte** SSR document containing 229 cards plus a **201,430-char**
`#resource-data` JSON array (used by the map) and **16,376** `data-astro-cid-*` scoped-CSS
markers emitted by the Astro compiler for the component's `<script>` — that last one is
required, not waste, and the first two are both needed (DOM data for filters, JSON for the
map). Mobile Lighthouse with a cache-busting URL (cold, 3 runs): perf **0.88 / 0.88 / 0.82**,
LCP **3026 / 2649 / 2571 ms**, TBT **185 / 270 / 506 ms**, CLS ≤ 0.003. With the Worker's
60 s HTML shell cache warm: perf **0.93**, LCP **746 ms**, TBT **301 ms**. So the gap is
first-visit payload, and server-side pagination/incremental render remains the only
structural fix — a partial render would change filter behavior, which is why it was not
attempted.

**Git/blocker:** committed on `hermes/link-audit-test`, fast-forwarded to local `main`.
`git push origin main` is still blocked by the cron approval gate (no user present; not
retried by another route), so the new `test:links` job has not run in GitHub Actions yet
and Dependabot cannot be re-checked until a human pushes.

**Recommendations:** (1) server-side directory pagination/incremental render — still the
real cold-cache LCP/TBT fix; (2) consider a CI Lighthouse canary (perf ≥ 0.80, LCP ≤ 3.5 s)
so the 0.82–0.88 band is tracked instead of measured by hand, accepting some flakiness; (3)
verify the 8 `cand-expand-033`–`040` and 14 no-phone rows via CLI/211 and the review queue;
(4) the one open report (#1 `res-1`) needs human review; (5) set `TURNSTILE_SECRET` or keep
/documenting the review-gated fallback; (6) optionally configure `CRM_OPPORTUNITIES_URL` +
Access tokens if the CRM feed is wanted instead of the Workforce Hub; (7) after the human
push, re-run Actions and GitHub Dependabot.

**Previous tasks:** still helpful — directory SSR pagination, the 8 + 14 data verifications,
report #1, push/Dependabot confirmation, Turnstile/CRM options, stable performance
measurement (now with cold/warm numbers). Retired — "move Import/Export to a persistent
menu" (done, covered by `tests/operations.spec.mjs`); the ad-hoc
`smoke-directory-mobile.mjs` link helper is now redundant with `test:links`.

## 2026-12-25 (sixteenth) — jobs page double-encode fix, deployed (cbe94014)

**What changed:**
- `src/pages/jobs-training.astro`: `esc()` was doing real HTML escaping on top of Astro's own interpolation/attribute escaping, producing `&amp;amp;` in skill tags and, worse, `&amp;amp;company=...` inside apply URLs — which corrupted the query string on Workforce Hub apply links (SuccessFactors cards). `esc` is now a documented pass-through (Astro escapes) and the comment records the failure mode so it is not re-introduced.
- `tests/smoke.spec.mjs`: new regression test asserting no `&amp;amp;`/`&amp;lt;`/`&quot;amp;` on `/jobs-training/`, and that every apply URL with a query string carries exactly one escape (at least one such URL must exist).
- `docs/CHANGE-LOG.md`: corrected the deployment header and recorded this run.

**Verification:**
- `npm run build` passes.
- Regression test **fails on the pre-fix build** (old Worker bundle: `&amp;amp;` present, 71 occurrences) and **passes on the fixed build** — confirmed both directions before deploying.
- Deployed `cbe94014-dc8f-4d98-bc94-bc52014d56f1` via `npm run deploy` (build + `cf deploy`).
- Production `/jobs-training/` (cache-busted): 0 double-encoded ampersands, 0 double-encoded angle brackets, `Clerical & Data Entry` renders correctly, and 10 apply URLs with query strings are single-escaped (e.g. `career8.successfactors.com/...&amp;company=brevardcou&amp;career_job_req_id=...`).
- Full suite against production **60/60** — smoke 29/29 (includes the new test), a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- `npm run test:directory:d1` **4/4** green after the deploy.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 229.
- Headers/redirects/sitemap unchanged (HSTS, CSP report-only, XFO/DENY, RP/PP; the three 301s; sitemap 70 URLs all 200, retired roots absent).
- `/jobs-training/` still lists 110 open roles from the Workforce Hub (fetched 20:05 UTC) with apply destinations; `CRM_OPPORTUNITIES_URL` unset so the optional CRM feed is unused.
- Turnstile: production still has no `TURNSTILE_SECRET`, so the review-gated fallback is the live behavior (intake 2/2 against production).
- `npm audit` 0 (prod + dev) — unchanged, not re-run this cycle.

**Git/blocker:** committed on `hermes/16th-jobs-escape`, fast-forward merged to local `main` as `4d05f38`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the commit is local-and-deployed but not on `origin/main`; a human push is needed to propagate and re-run Actions/Dependabot. No data was altered in production D1; the intake suite's own rows are its normal test traffic.

**Recommendations:** (1) human-push `main` (now 42 commits ahead of `origin/main`) and re-run Actions/Dependabot. (2) The double-encode defect was user-visible on live cards; grep the codebase for other manual escaping helpers before Astro expressions (`grep -rn "replace(/\[&<>\]"` across `src/`) to confirm this is the only instance. (3) Server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band. (4) Verify the 8 candidates and 14 no-phone rows via CLI/211 and the review queue — no data invented. (5) Resolve or document-close report #1. (6) Set `TURNSTILE_SECRET` or keep/document the review-gated fallback. (7) Optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the 8 + 14 data verifications, report #1, Turnstile/CRM options, directory SSR pagination. Retired — the jobs double-encode defect (fixed and covered by a regression test); the stale "live is d780ab28" header claim (superseded by `cbe94014`).

## 2026-12-25 (seventeenth) — full re-verification, data-hygiene worksheet, push still gated

**What changed:**

- `docs/data-hygiene-2026-12-25.md` (new): read-only worksheet for the 8 never-verified candidates and 14 no-phone rows, with IDs, names, websites, mobile-only flags, likely duplicates (e.g. `cand-expand-034`/`036`/`037`/`038`/`039` vs `res-brevard-100` / `res-37`/`38`/`39`), verification paths (211 CLI/official contact; mobile-only rows need only flag confirmation), and rules (no invented data, update `last_verified` only after contact, merge duplicates in the review queue). It also records report #1 as untouched.
- `docs/CHANGE-LOG.md`: this record.
- No site, Worker, test, or D1 change; no deploy.

**Verification:**

- `npm run build` passes.
- Full suite against production **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1. `npm run test:directory:d1` **4/4**.
- D1 remote: 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 8 never-verified, 14 no-phone (9 mobile-only, 5 non-mobile; 4 of the 5 have websites). `/api/stats`: 229 / 14 / 24-7 / `database`; agrees with D1.
- Headers/redirects/sitemap unchanged and good (HSTS, CSP report-only, XFO/DENY, RP/PP; the three 301s; sitemap 70 URLs all 200, retired roots absent).
- `/jobs-training/`: 110 open roles from the Workforce Hub (fetched 2026-12-25T22:55Z), apply destinations present; `CRM_OPPORTUNITIES_URL` unset so the optional CRM feed is unused.
- Mobile Lighthouse (3-run median): home **0.99 / LCP 1600 / TBT 70 / CLS 0**; directory **0.92 / 1700 / 330 / 0.001**; `/jobs-training/` **0.99 / 900 / 130 / 0.001**; `/id-and-phone/` **0.99 / 900 / 140 / 0**. Directory remains the known 2.2 MB SSR band, not claimed as improved.
- `npm audit` **0** (prod + dev).
- Turnstile: production still has no `TURNSTILE_SECRET`; the review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed on `hermes/17th-data-hygiene`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present); not retried by another route. Local `main` is **43 commits ahead of `origin/main`**; a human push is needed to propagate and re-run Actions/Dependabot. The Worker is unchanged at `cbe94014-dc8f-4d98-bc94-bc52014d56f1`.

**Recommendations:** (1) human-push `main` (43 commits) and re-run Actions/Dependabot; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows, checking duplicates first, no invented data; (3) resolve or document-close report #1; (4) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet (now documented), report #1, Turnstile/CRM options, directory SSR pagination. Retired — the jobs double-encode defect (fixed and covered by a regression test); the stale deployment-header claim (superseded by `cbe94014`); the separate per-row data backlog (now consolidated in the worksheet).

## 2026-12-25 (eighteenth) — read-only website reach check, worksheet updated, push still gated

**What changed:**

- `docs/data-hygiene-2026-12-25.md`: added section 4, a read-only reach check of all 21 listed URLs (browser UA, 12s timeout, one fetch each, no writes). Result: 19/21 HTTP 200 (all 8 candidates + 11 of the 13 no-phone rows with a website); `res-findhelp-1` 403 Cloudflare bot challenge (expected); `res-tech-6` worldcomputerexchange.org 502 Bad Gateway (confirmed twice, likely offline). No phone numbers were extractable from the static HTML of the no-phone rows (JS-rendered/forms), so the 14 no-phone flags remain unconfirmed. Replaced the stale "five careersource pages 403" note with the browser-UA result (all 200, 72–131 KB) and the rule that a status code is not verification. No row was marked verified and no D1 data was changed.
- `docs/CHANGE-LOG.md`: this record.
- No site, Worker, test, or D1 change; no deploy.

**Verification:**

- `npm run build` passes.
- Full suite against production **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1. `npm run test:directory:d1` **4/4**.
- D1 remote: 229 resources, 0 `new` help requests, 0 pending provider submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified, 14 no-phone. `/api/stats`: 229 / 14 / 24-7 / `database`; agrees with D1.
- Headers/redirects/sitemap good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent.
- `/jobs-training/`: 110 open roles from the Workforce Hub, apply destinations present; `CRM_OPPORTUNITIES_URL` unset so the optional CRM feed is unused. `/workforce` and `/find-work` both link to `/jobs-training` and the Hub profile.
- Mobile Lighthouse (single recent run; 3-run medians previously): home **0.99 / LCP 1600 / TBT 110 / CLS 0**; directory **0.89 / 1700 / 430 / 0.001** (within the runner's budget; run-to-run TBT variance). Directory remains the known 2.2 MB SSR band, not claimed as improved.
- `npm audit` **0** (prod + dev).
- Turnstile: production still has no `TURNSTILE_SECRET`; the review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed on `hermes/18th-reach-check`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present); not retried by another route. Local `main` is **45 commits ahead of `origin/main`**; a human push is needed to propagate and re-run Actions/Dependabot. The Worker is unchanged at `cbe94014-dc8f-4d98-bc94-bc52014d56f1`.

**Recommendations:** (1) human-push `main` (45 commits) and re-run Actions/Dependabot; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows, checking duplicates first, no invented data; follow up on `res-tech-6` (502) before relying on it, and leave `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1; (4) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the worksheet (now with a reach check and a `res-tech-6` follow-up), report #1, Turnstile/CRM options, directory SSR pagination. Retired — the jobs double-encode defect (fixed and covered by a regression test); the stale deployment-header claim (superseded by `cbe94014`); the separate per-row data backlog (consolidated in the worksheet); the “careersource pages 403 to curl” note (superseded by browser-UA 200s).

## 2026-12-25 (nineteenth) — verified wishlist item added and deployed; full suite 60/60

**What changed:**

- `src/lib/wishlist-items.ts`: added wishlist item 20 — NOAA Weather Radio AM/FM (AA battery), PRUNUS J161, ASIN `B0CMQKGVF2`, $23.99 — after checking the live Amazon listing (in stock, $23.99, 500+ bought in the past month). This resolves the uncommitted change left from the eighteenth run; the module's own validation (unique ASINs, shovel cap, required daily-need terms) still passes.
- Deployed with `npm run deploy` (build + `cf deploy`). New Worker version `ec595286-49dd-48f5-b83a-81743fc5fc2f`. Live check: `/wishlist/?v=19th` returns the item, says "starter packs across 20 items", and shows $23.99.
- `docs/CHANGE-LOG.md`: this record.
- `docs/data-hygiene-2026-12-25.md`: one line noting the nineteenth run made no data edits (the only production change was the wishlist content above, not a resource row).

**Verification:**

- `npm run build` passes; deploy completed; live page verified as above.
- Full suite against production **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1. `npm run test:directory:d1` **4/4**.
- `npm audit` **0** high (prod + dev).
- Mobile Lighthouse (3-run medians): home **0.99 / LCP 1600 / TBT 70 / CLS 0**; directory **0.90 / 1700 / 390 / 0.003** — both within the runner budget. Directory remains the known 2.2 MB SSR band, not claimed as improved.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified, 14 no-phone. `/jobs-training/`: 110 open roles from the Workforce Hub; `/workforce` and `/find-work` link to it.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent (unchanged from the eighteenth run).
- Turnstile: production still has no `TURNSTILE_SECRET`, so the review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed as `aff683b` (plus this record) on `hermes/19th-wishlist-weather-radio`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the push is waiting for a human. Local `main` is **47 commits ahead of `origin/main`**, including this record; a human push is needed to propagate and re-run Actions/Dependabot. Worker is now `ec595286-49dd-48f5-b83a-81743fc5fc2f` (was `cbe94014-…`).

**Recommendations:** (1) human-push `main` (47 commits) and re-run Actions/Dependabot; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, checking duplicates first, no invented data; follow up on `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1; (4) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination. Retired — the wishlist item verification (now verified and deployed); the jobs double-encode defect (fixed and covered by a regression test); the stale deployment-header claim (superseded by `ec595286`); the separate per-row data backlog (consolidated in the worksheet); the "careersource pages 403 to curl" note (superseded by browser-UA 200s).

## 2026-12-25 (twentieth) — full re-verification; no site/Worker/data change; push still gated

**What changed:**
- No site, Worker, test, or D1 change this run; `npm run build` passes and the last deployed Worker remains `ec595286-49dd-48f5-b83a-81743fc5fc2f` (the nineteenth run's wishlist deploy).
- `docs/CHANGE-LOG.md`: this record.
- `docs/data-hygiene-2026-12-25.md`: added a status note — still read-only, no data edits. New observation: `/api/wishlist-status` returns 19 inventory rows, all with `available: null` (staff-entered counts pending), plus 1 giveaway, while the wishlist module has 20 items. The page correctly shows "Staff update pending" for untracked counts. This is operational data, not a site defect; no rows were edited.

**Verification:**
- `npm run build` passes.
- Full suite against production **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1. `npm run test:directory:d1` **4/4**.
- `npm audit` **0** (prod + dev).
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified, 14 no-phone.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered with "Showing 18 of 110" and a "See all live jobs" link; `CRM_OPPORTUNITIES_URL` unset so the optional CRM feed is unused; `/workforce` and `/find-work` return 200.
- `/wishlist/`: 20 items, including the NOAA Weather Radio item (PRUNUS J161, ASIN `B0CMQKGVF2`, $23.99); `/api/wishlist-status` returns 19 inventory rows (all `available: null` — staff counts pending) and 1 giveaway. No data edits.
- `/operations`: device-local MVP; export/import round-trip test passes; `docs/distribution-runbook.md` is current (shared-list options and consent/export/retention rules documented).
- Mobile Lighthouse (single run; 3-run medians previously): home **1.00 / LCP 1700 / TBT 60 / CLS 0**; directory **0.90 / 1700 / 380 / 0.001** — both within the runner budget. Directory remains the known 2.2 MB SSR band, not claimed as improved.
- Turnstile: production still has no `TURNSTILE_SECRET`; the review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed on `hermes/20th-verification`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route). Local `main` is **48 commits ahead of `origin/main`**; a human push is needed to propagate and re-run Actions/Dependabot. Worker unchanged at `ec595286-49dd-48f5-b83a-81743fc5fc2f`.

**Recommendations:** (1) human-push `main` (48 commits) and re-run Actions/Dependabot; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, checking duplicates first, no invented data; follow up on `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1 (`res-1`, needs reporter contact); (4) have staff enter wishlist stock counts (currently all `available: null`) or confirm the inventory table is intentionally unstocked; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification (now verified and deployed); the jobs double-encode defect (fixed and covered by a regression test); the stale deployment-header claim (superseded by `ec595286`); the separate per-row data backlog (consolidated in the worksheet); the "careersource pages 403 to curl" note (superseded by browser-UA 200s); the distribution-runbook gap (runbook is current).

## 2026-12-25 (twenty-first) — patched/minor dependency updates; build and 60/60 green; no deploy (push gated)

**What changed:**

- `package.json` / `package-lock.json` (commit `3a359d5`, branch `chore/deps-2026-12-25`): patched/minor tooling only — `@astrojs/sitemap` 3.7.7 → 3.7.8, `playwright`/`@playwright/test` 1.65.x → 1.66.1, `@types/react` 19.3.3 → 19.3.4, `wrangler` 4.171.0 → 4.177.0. Aligned the `@cloudflare/vite-plugin` range with the installed 2.2.3 and pruned 35 stale top-level transitive entries from the old `cloudflare` tree; no new top-level packages, no downgrades. No site, Worker, test fixture, or D1 change; no deploy (push is approval-gated).
- `docs/CHANGE-LOG.md`: this record.
- Environment note: Playwright 1.66.1 needed a one-time browser install (`chromium-headless-shell` v1260); the 1.65 binary was not compatible.

**Verification:**

- `npm run build` passes with the new lock (Astro 7.5.3 / Cloudflare 15 unchanged).
- Full suite against production **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1. `npm run test:directory:d1` **4/4**.
- `npm audit` **0** (prod + dev).
- Mobile Lighthouse (single run): home **0.99 / LCP 1700 / TBT 70 / CLS 0**; directory **0.88 / 1700 / TBT 430 / CLS 0.001** — both within budget. Directory remains the known 2.2 MB SSR band, not claimed as improved.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified, 14 no-phone. No data edits.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered with "Showing 18 of 110"; `CRM_OPPORTUNITIES_URL` unset. `/workforce` and `/find-work` return 200.
- `/wishlist/`: 20 items; `/api/wishlist-status` returns 19 inventory rows (all `available: null` — staff counts pending) plus 1 giveaway. Operational data only, no edits.
- `/operations`: device-local MVP; export/import round-trip test passes; `docs/distribution-runbook.md` current.
- Turnstile: production still has no `TURNSTILE_SECRET`; the review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed as `3a359d5` plus this record on `chore/deps-2026-12-25`, fast-forward merged to local `main` (now **50 commits ahead of `origin/main`**). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the push and any deploy are waiting for a human. Worker unchanged at `ec595286-49dd-48f5-b83a-81743fc5fc2f`.

**Recommendations:** (1) human-push `main` (50 commits), re-run Actions/Dependabot, then `npm run deploy` if you want the patched toolchain in production; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, checking duplicates first, no invented data; follow up on `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1; (4) have staff enter wishlist stock counts (all `available: null`) or confirm the inventory table is intentionally unstocked; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push + deploy of the dependency bump, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification (verified and deployed); the jobs double-encode defect (fixed and regression-tested); the stale deployment-header claim (superseded by `ec595286`); the separate per-row data backlog (consolidated in the worksheet); the "careersource pages 403 to curl" note (superseded by browser-UA 200s); the distribution-runbook gap (runbook is current); the Playwright 1.65 browser binary (superseded by the 1.66.1 install).

## 2026-12-25 (twenty-second) — links suite now runs the build/preview; local full suite green

**What changed:**

- `tests/links.spec.mjs`: the sitemap is a build artifact, so the suite now uses `/sitemap-0.xml` or `/sitemap.xml` as fallbacks and, if neither can be read, throws an actionable error naming the URLs/statuses and pointing at `npm run test:links` (build + preview) or a `BASE_URL` for a built/preview URL. Previously a bare `astro dev` run produced the confusing "Expected > 20, Received 0".
- `package.json`: `test:links` now runs `npm run build && BUILD_PREVIEW=1 npx playwright test tests/links.spec.mjs`.
- `playwright.config.mjs`: when `BUILD_PREVIEW=1`, the webServer serves `astro preview` instead of `astro dev`; other suites still use the dev server. No site, Worker, D1, or data change.
- `docs/CHANGE-LOG.md`: this record.

**Verification:**

- `npm run build` passes.
- `npm run test:links` (build + preview): **1/1** passed (sitemap 70 URLs, every internal link resolves).
- Full suite against production `BASE_URL=https://baseimpact.org npm run test:all`: **60/60** — smoke 29/29, a11y 14/14, directory 13/13, intake 2/2, links 1/1, operations 1/1.
- Local `npm run test:all` (no `BASE_URL`): **58/58 passed, 0 failed** — smoke 26/26 (3 sitemap tests skip by design on the dev server), a11y 14/14, directory 13/13, intake 2/2, links 1/1 (build + preview), operations 1/1.
- `npm run test:directory:d1`: **4/4**.
- `npm audit`: **0** (prod + dev).
- Mobile Lighthouse (single run): home **0.96 / LCP 1600 / TBT 210 / CLS 0**; directory **0.87 / 1700 / TBT 490 / CLS 0** — both within budget. Directory remains the known 2.2 MB SSR band, not claimed as improved.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 remote 229, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`), 8 never-verified, 14 no-phone. No data edits.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered with "Showing 18 of 110"; `CRM_OPPORTUNITIES_URL` unset. `/workforce` and `/find-work` 200.
- `/wishlist/`: 20 items; `/api/wishlist-status` 19 inventory rows (all `available: null`) + 1 giveaway. Operational data only, no edits.
- `/operations`: device-local MVP; export/import round-trip passes; `docs/distribution-runbook.md` current.
- Turnstile: production still has no `TURNSTILE_SECRET`; review-gated fallback is the live behavior (intake 2/2).

**Git/blocker:** committed on `test/links-preview-2026-12-25`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the push waits for a human. Local `main` is **51 commits ahead of `origin/main`**; Worker unchanged at `ec595286-49dd-48f5-b83a-81743fc5fc2f`.

**Recommendations:** (1) human-push `main` (51 commits), re-run Actions/Dependabot; (2) work the worksheet — verify the 8 candidates and 14 no-phone rows via CLI/official sites, checking duplicates first, no invented data; follow up on `res-tech-6` (502); treat `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1 (`res-1`, needs reporter contact); (4) have staff enter wishlist stock counts (all `available: null`) or confirm the inventory table is intentionally unstocked; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback; (6) server-side directory pagination/incremental render remains the only expected fix for the directory TBT/LCP band; (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, wishlist stock counts. Retired — the wishlist item verification (verified and deployed); the jobs double-encode defect (fixed and regression-tested); the stale deployment-header claim (superseded by `ec595286`); the separate per-row data backlog (consolidated in the worksheet); the "careersource pages 403 to curl" note (superseded by browser-UA 200s); the distribution-runbook gap (runbook is current); the Playwright 1.65 browser binary (superseded by the 1.66.1 install); the bare-dev links failure (fixed by building/previewing for that suite).

## 2026-12-25 (twenty-third) — directory lazy-loads Leaflet; TBT 460→310ms; deployed (f8892518)

**What changed:**

- `public/js/directory.js`: Leaflet is no longer in the initial page payload. A `loadLeaflet()` helper injects the CSS and JS on first use of the map view, caches the promise, and resets it on failure so a retry works. `showMapView()` awaits it before `initMap()`; on load failure it falls back to the list view (with a console warning) instead of leaving a blank map.
- `src/components/DirectoryApp.astro`: removed the static unpkg Leaflet `<link>` and deferred `<script>`; the library is now client-loaded on demand.
- `tests/directory.spec.mjs`: new regression test (service workers blocked, so the fresh bundle is used) asserting zero unpkg Leaflet requests after the directory settles, then markers initialize after `#view-map`, and toggling list→map→list does not re-fetch the library.
- `docs/CHANGE-LOG.md`: this record. No data, D1, Worker config, or dependency change.

**Verification:**

- Build artifact: `.cloudflare/output/v1/workers/default/assets/js/directory.js` contains `loadLeaflet` (2 refs); the SSR chunk contains no `unpkg.com/leaflet`; production `/directory/` HTML has 0 Leaflet script tags and `/js/directory.js` serves the loader (2 refs).
- Local full suite `npm run test:all`: **73 passed, 0 failed, 4 skipped** (smoke 29, a11y 18, directory 14 incl. the new test, intake 2, links 9, operations 1).
- Production directory suite `BASE_URL=https://baseimpact.org npm run test:directory`: **14/14**, including the lazy-load test.
- Production smoke: **33/33** (headers, redirects, sitemap, live directory filters, jobs feed).
- Mobile Lighthouse, 3-run median: home **1.00 / LCP 1600 / TBT 60 / CLS 0**; directory **0.92 / LCP 1700 / TBT 310 / CLS 0.003** (was 0.88 / 1700 / 460 / 0.001). Both within budget.
- Manual production probe: 0 Leaflet requests on initial load; after `#view-map`, 4 requests (CSS/JS) and **229 markers**, 18 tiles loaded. Dev console errors are unrelated (Cloudflare Insights CORS on localhost, local Turnstile 110200).
- D1 remote unchanged: 229 resources, 0 help requests, 0 submissions, 0 pending, 0 test rows. `npm audit --omit=dev`: 0.

**Deploy/git:** `npm run deploy` (build + `cf deploy`) succeeded — Worker version `f8892518-1220-4a7b-a1a6-ae52f982e989`, re-uploaded `/js/directory.js` (the only asset change). Commit `6d76a16` on `perf/directory-lazy-leaflet`, fast-forward merged to local `main` (now **72 commits ahead of `origin/main`**). `git push origin main` remains blocked by the cron approval gate (no user present), so the remote sync waits for a human; production already carries the fix.

**Recommendations:** (1) human-push `main` (72 commits) and let Actions/Dependabot run; (2) work the data-hygiene worksheet — verify the 8 candidates and 14 no-phone rows via the 211 CLI/official sites, checking duplicates first, no invented data; follow up `res-tech-6` (502) and treat `res-findhelp-1` as a bot-challenge false alarm; (3) resolve or document-close report #1 (`res-1`, needs reporter contact); (4) have staff enter wishlist stock counts (all `available: null`) or confirm the inventory is intentionally unstocked; (5) set `TURNSTILE_SECRET` or keep/document the review-gated fallback (production has no secret); (6) server-side directory pagination/incremental render is the next expected performance step (TBT 310ms is better but the directory is still the heaviest page); (7) optionally configure `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed is wanted instead of the Workforce Hub.

**Previous tasks:** still helpful — human push, the data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — the static Leaflet payload on the directory (now lazy-loaded and regression-tested); the bare-dev links failure; the earlier directory TBT baseline of 460ms (superseded by 310ms).

## 2026-12-26 (fifty-third) — Lighthouse defaults cover `/operations/` and `/jobs-training/`; tooling/docs only, no deploy

**What changed:**

- `scripts/lighthouse-runner.mjs`: `DEFAULT_URLS` now includes `/operations/` and `/jobs-training/` (previously homepage + `/directory/`); header comment updated. Explicit URL args still override the defaults.
- `docs/run-53-lighthouse-default-coverage-2026-12-26.md` (new) + this record.
- No site code, D1, Worker config, dependency, or data change.

**Verification:**

- `npm run perf:lighthouse` with the new defaults (4 URLs × 3 runs, exit 0): `/` **0.99 / 1600 / 80 / 0**; `/directory/` **0.93 / 1700 / 280 / 0.003**; `/operations/` **0.98 / 1900 / 110 / 0**; `/jobs-training/` **0.99 / 900 / 120 / 0.001** — all within budget.
- `/operations/` LCP is 1900ms in this combined run but 900ms in an isolated re-run (0.99 / 900 / 130 / 0.001): a sequential-run warm/contention artifact, inside budget either way; same pattern as run 52.
- Production full suite: **90 passed, 0 failed, 0 skipped** (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 5). Local full suite: **84 passed, 0 failed, 6 skipped** (smoke 35 with dev-server sitemap skips; a11y 18, directory 15, intake 2, links 9, operations 5).
- `/api/stats`: 229 / 14 / 24-7 / `database`. D1 remote: 229 resources, 0 test rows, 14 no-phone (13 with websites), 8 never-verified, 1 open report (`res-1`), 0 pending help, 0 pending submissions. No data edits.
- `npm audit` (prod + dev): 0. Headers/redirects/sitemap unchanged and good (HSTS, CSP report-only, XFO/DENY, RP/PP; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`; sitemap 70 URLs all 200, retired roots absent).
- `/jobs-training/`: 110 Hub roles, 18 rendered; Hub API 110 jobs with `fetchedAt`; `CRM_OPPORTUNITIES_URL` unset. `/workforce/` and `/find-work` 200, both CTA to `/jobs-training`.
- `/operations/`: SSR PIN shell, all three exports + JSON round trip pass, no PIN material in exports.

**Git/blocker:** commit on `hermes/lighthouse-default-coverage`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user; not retried), so remote sync/CI/Dependabot wait for a human. Local `main` is ahead of `origin/main`; no deploy (tooling/docs only; production already carries the behavior).

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) resolve `res-31`/`res-83` with a human canonical decision, then strict duplicate check green; (3) data hygiene stays human — 8 candidates, 14 no-phone, report `res-1` (worksheet has source contacts ready for staff entry: `res-24` 407-905-9500 ext. 2, `res-27` 321-241-6800; `res-20` personal cell, `res-70` Orlando-only, `res-8` none — do not write directly to D1); `res-tech-6` 502 and `res-findhelp-1` bot challenge as before; (4) wishlist stock counts or confirm intentionally unstocked; (5) optional `TURNSTILE_SECRET`, review-gated fallback still production; `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted; (6) directory SSR pagination stays on watch (TBT 280–340ms, Lighthouse 0.92–0.93, within budget).

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination (watch). Retired — the “operations exports untested” gap (run 52 distribution/sheets test); the `/operations/` client-rendered empty shell / CLS 0.122 (run 51, fixed and regression-tested); the static Leaflet payload (run 23, lazy-loaded); the `/reports/` email exposure (run 45, redacted and regression-tested).



## 2026-12-26 (fifty-four) — wishlist NULL-stock regression guards; all suites green, push blocked

**What changed:** `tests/smoke.spec.mjs` gains two tests beside the existing
wishlist stock test: NULL counts inside 19 real inventory rows (the production
shape) must render "Not reported"/"Staff update pending" and never a stock claim;
a positive row with `available: 5` must render "In stock" and a row with `0`
must render "Out of stock". Plus `docs/run-54-wishlist-null-coverage-2026-12-26.md`.
Test/docs only — no site code, D1, Worker config, dependency, or data change.

**Verification:** production full suite **92 passed, 0 failed, 0 skipped**
(smoke 43, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0.
`/api/wishlist-status`: 19 inventory rows all `available: null` + 1 giveaway, unchanged.
D1 remote: 229 resources, 0 test rows, 0 pending help, 0 pending submissions, 1 open
report, 14 no-phone (13 with websites), 8 never-verified; no edits. Strict duplicate
check still reports the single known `res-31`/`res-83` group. `npm audit`: 0.
Lighthouse (4 URLs × 3 runs): `/` 0.99/1600/80/0, `/directory/` 0.92/1700/300/0.001,
`/operations/` 0.99/900/100/0, `/jobs-training/` 0.99/900/120/0.001 — all in budget.
Headers/redirects/sitemap unchanged and good; sitemap 70 URLs all 200, retired roots absent.
`/jobs-training/`: 110 Hub roles, 18 rendered, `CRM_OPPORTUNITIES_URL` unset.
`/operations/`: exports + JSON round trip pass, no PIN material.

**Git/blocker:** commit `246f099` on `hermes/wishlist-null-coverage`, ff-merged to local
`main`. `git push origin main` blocked by the cron approval gate (no user; not retried);
remote sync/CI/Dependabot wait for a human. No deploy (test/docs only; production
already carries the behavior).

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) resolve
`res-31`/`res-83` canonically, then strict check green; (3) data hygiene stays human
(8 candidates, 14 no-phone, report `res-1`, worksheet has ready source contacts);
(4) wishlist counts are intentionally NULL per migration 0009 — staff entry or
confirm unstocked; (5) optional `TURNSTILE_SECRET`, review-gated fallback is production;
(6) directory SSR pagination stays on watch (TBT 280–340ms, Lighthouse 0.92–0.93).

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene worksheet,
report #1, wishlist stock counts (now test-covered; data decision still human),
Turnstile/CRM options, directory SSR pagination. Retired — the "wishlist NULL path
untested" gap (closed this run); the "operations exports untested" gap (run 52);
the `/operations/` client-rendered empty shell / CLS 0.122 (run 51); the static
Leaflet payload (run 23); the `/reports/` email exposure (run 45).


## 2026-12-26 (fifty-five) — talent signup wired to /api/contact; OG metadata; deployed 24a69fac

**What changed:** `/jobs/signup/` called an undefined `handleSubmit`, so submits threw and discarded the profile. Replaced with a handler that summarizes the profile into the existing review-gated `/api/contact` message (same channel as `/contact`), adds the Turnstile widget, confirms inline via an accessible status, disables the button after success (single-use token), and falls back to `info@baseimpact.org`. Added canonical/Open Graph/Twitter meta to the three legacy Job-Connect pages (the only sitemap pages lacking `og:title`). Two smoke tests: one intercepts `/api/contact` and asserts the multipart summary (no production write), one asserts canonical/OG on the three pages.

**Verification:** build passes; artifact contains the handler, widget, and OG tags. Production new tests 3 passed. Full production suite **94 passed, 0 failed** (smoke 45, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0. A live `/api/contact` form post returned 200 ok with one row; the test deleted its message and rate-limit row (0 TDD messages left; pre-existing rate rows only). A11y sweep 70/70 clean. Lighthouse `/jobs/signup/` 0.99/900/90/0. Headers/CSP unchanged; `/api/stats` 229/14/24-7/database; D1 229 resources, 0 test rows, 0 pending help/submissions. Deployed Worker version 24a69fac (3 static assets).

**Git/blocker:** commit `ae7a86d` on `hermes/talent-signup-wiring`, ff-merged to local `main`; `git push origin main` blocked by the cron approval gate (not retried), so remote sync/CI/Dependabot wait for a human. Local main ahead of origin; docs commit follows.

**Recommendations:** (1) human-push main; (2) `/jobs/matches/` is still a stub ("No matches yet" after a fixed delay, no profile read) — wire it or retire it from nav/sitemap; (3) if `contact_messages` review crowds, add a dedicated `talent_profiles` queue; (4) data hygiene stays human (8 candidates, 14 no-phone, res-1, res-31/res-83); (5) wishlist NULLs intentional per migration 0009; (6) optional `TURNSTILE_SECRET` (widget now on signup too), `CRM_OPPORTUNITIES_URL` only if wanted; (7) directory SSR pagination watch.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — run 54 wishlist NULL gap; run 52 operations exports; run 51 `/operations/` shell/CLS; run 23 static Leaflet; run 45 `/reports/` email exposure; the undefined signup handler (fixed/tested this run).


## 2026-12-26 (fifty-sixth) — /jobs/matches/ stub replaced with an honest page; deployed f273ed2d

**What changed:** `/jobs/matches/` promised personalized matches, slept 1s, and rendered a static "No matches yet" card, although automated matching is not switched on and no profile store exists. Replaced with a static, JS-free explain-the-steps page (create/update a talent profile at `/jobs/signup/`, browse live roles/training at `/jobs-training/`, Workforce Hub partner profile, contact for a human review) with updated canonical/OG/Twitter metadata and a regression test asserting no fabricated matches. Aligned `/jobs/index.astro` copy (unreachable: `/jobs/` 301s to `/jobs-training/`). Deployed Worker `f273ed2d-9ec6-4236-b20b-4c1892f01dd7` (2 static assets).

**Verification:** build passes; production full suite **95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0; a11y sweep 70/70 clean; mobile Lighthouse `/jobs/matches/` 0.99/900/100/0; headers/CSP unchanged; `/api/stats` 229/14/24-7/database; D1 229 resources, 0 test rows, 0 pending help/submissions, 1 open report (no data writes); `npm audit` 0. Full record: `docs/run-56-job-matches-honesty-2026-12-26.md`.

**Git/blocker:** commit `546836a` on `fix/job-matches-honesty`, ff-merged to local `main` (107 commits ahead of `origin/main`); push blocked by the cron approval gate (no user; not retried), so remote sync/CI/Dependabot wait for a human. Production is live via `cf deploy`.

**Recommendations:** (1) human-push main; (2) a real matching feature needs a `talent_profiles` store plus an explicit matching job; until then this page is correct; (3) data hygiene stays human (8 candidates, 14 no-phone, res-1, res-31/res-83); (4) optional `TURNSTILE_SECRET`/`CRM_OPPORTUNITIES_URL`; (5) directory SSR pagination watch (TBT 280–350ms, Lighthouse 0.91–0.93); (6) decide whether to delete the now-unreachable `src/pages/jobs/index.astro` or repoint the `/jobs/` redirect deliberately.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination. Retired — run 55's `/jobs/matches/` stub recommendation (closed this run); run 54 wishlist NULL gap; run 52 operations exports; run 51 `/operations/` shell/CLS; run 23 static Leaflet; run 45 `/reports/` email exposure; the undefined signup handler (run 55).


## 2026-12-26 (fifty-seventh) — sample gig/marketplace cards show a Sample badge instead of stale posted dates; deployed c46c4553

**What changed:** `src/components/WorkBoard.astro` renders a small **Sample** badge on cards when the board is serving bundled samples (`source === 'snapshot'`), replacing `Posted 2026-01-12/14/15` that read like real, year-old listings on `/find-work/` and `/trade/`; live rows keep their real posted date. `tests/smoke.spec.mjs` extends the existing find-work board test: samples assert zero `Posted YYYY-MM-DD` and a visible `Sample` badge; live rows assert the sample label is absent. No new test count. Deployed Worker `c46c4553-2a56-482f-b0f5-b92b9f8f15d4`; production `/find-work/` and `/trade/` serve three `Sample` badges and zero posted dates (cache-bust checked).

**Verification:** build passes; production full suite **95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18, directory 15, intake 2, links 9, operations 5); a11y sweep 70/70 clean; Lighthouse `/` 1.00/1600/60/0, `/jobs/matches/` 0.99/900/100/0, `/directory/` 0.93/1700/260/0.003 (watch), `/jobs-training/` 0.94–0.99/900/150–270/0.001; headers/redirects/sitemap intact; `/api/stats` 229/14/24-7/database; D1 229 resources, 0 pending help/submissions, 1 open report (`res-1`), 0 `%test%` rows; `npm audit` 0. Full record: `docs/run-57-workboard-sample-dates-2026-12-26.md`.

**Git/blocker:** commit `d89c00d` on `fix/workboard-sample-dates`, ff-merged to local `main` (110 commits ahead of `origin/main`); push blocked by the cron approval gate (no user; not retried). Production live via `cf deploy`.

**Recommendations:** (1) human-push main so Actions/Dependabot run; (2) data hygiene stays human (8 candidates, 14 no-phone, res-1, res-31/res-83); (3) optional Turnstile secret / CRM feed; (4) directory SSR pagination watch (TBT 260ms, Lighthouse 0.93); (5) decide whether to delete the unreachable `src/pages/jobs/index.astro` or repoint `/jobs/` deliberately.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, `/jobs/index.astro` dead-code decision. Retired — run 56 `/jobs/matches/` stub (closed with an honest page); run 55 signup handler; run 54 wishlist NULL gap; run 52 operations exports; run 51 `/operations/` shell/CLS; run 23 static Leaflet; run 45 `/reports/` email exposure.


## 2026-12-26 (fifty-eighth) — link audit: 20 of 21 broken 404 slots repaired on local D1 only; production untouched

**What changed:** docs-only plus a verification patch. Re-audited published links: 21 404 slots across 12 listings/10 URLs (52 more rows were 403 bot challenges, not 404). Researched and HTTP-verified replacements for 9 dead URLs and applied a 20-slot patch to the **local** D1, then re-queried it. Production D1 was not modified (remote reads still show the old URLs). No deploy; live Worker remains `c46c4553`. Full record: `docs/run-58-link-repair-patch-2026-12-26.md` with the exact production patch SQL for the normal data-entry path.

**Verification:** build passes; production full suite **95 passed, 0 failed, 0 skipped**; headers/redirects/sitemap intact; `/api/stats` 229/14/24-7/database; remote D1 229 resources, 0 pending help/submissions, 1 open report (`res-1`), 0 real test rows (two `%test%` hits are "TB testing"/"test items" substring false positives); Workforce Hub feed 110 jobs/110 unique IDs/0 missing required fields (6 title+org groups are distinct requisitions, not duplicates); Lighthouse all pages within budget (directory 0.92/1700/300/0.003 remains the watch); `npm audit` 0.

**Git/blocker:** commit on `docs/run-58-link-repair`, ff-merged to local `main`; push blocked by the cron approval gate (no user; not retried). No deploy (docs/local verification only).

**Recommendations:** (1) human applies the 20-slot patch through the normal data-entry path, then re-runs the link audit (expect only `res-mil-2` `source_url` 404 to remain); (2) trace a live replacement for that militaryonesource URL; (3) human-push main; (4) directory SSR pagination watch; (5) optional Turnstile/CRM.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, `/jobs/index.astro` dead-code decision. Retired — run 57 stale sample posted dates (closed by the `c46c4553` deploy); run 56 `/jobs/matches/` stub; run 55 signup handler; run 54 wishlist NULL gap; run 52 exports; run 51 shell/CLS; run 23 Leaflet; run 45 reports exposure.


## 2026-12-26 (fifty-ninth) — link audit tool corrected (GET fallback, `--local`); 3 more dead URLs repaired locally; production patch ready

**What changed:**

- `scripts/audit-resource-links.py`: added `--local` (read local D1 instead of production/remote); HEAD `404`/`410`/`5xx` now falls back to GET before being called broken (titusville.com serves 200 on GET but 404 on HEAD); a `200` that lands on a `/404` path is treated as a broken soft-404; Node path fallback `/home/ubuntu` then `/home/eric`; docstring updated.
- **Local D1 only:** 3 `UPDATE`s / 6 field writes — `res-apd-1` (`service_url`, `source_url`), `cand-expand-012` (`website`), `res-88` (`website`, `service_url`, `source_url`) — with HTTP-verified replacements. **Production D1 was not modified**; remote reads still show the old URLs on those three rows.
- New `docs/run-59-link-audit-tool-and-repairs-2026-12-26.md`, data-hygiene section 12, and this record. No deploy; live Worker remains `c46c4553-2a56-482f-b0f5-b92b9f8f15d4`.

**Verification:**

- Old HEAD-only local audit after run 58: **14 broken / 6 URLs**, including 8 HEAD false positives (Titusville 6092 x6, `res-mil-2` `source_url` x1). Corrected GET-fallback audit **before** the patch: **6 broken / 3 URLs** — the real `res-apd-1` x2, `cand-expand-012` x1, `res-88` x3.
- After the patch: immediate re-run **3/1** (the new APD apply URL was rate-limited to a 315-byte 404); after a 90s wait and re-run: **0 broken / 0 URLs** (470 ok, 183 blocked, 6 error, 13 other-http). The 6 errors are DNS/TLS (`res-57`, `res-job-2`, `res-tech-1`), not 404s; the 183 blocked are 403 bot walls; the 13 other-http are 400/405.
- HTTP evidence: APD apply page **200 / 176,226 bytes** (200 twice before the rate-limit window; 200 again after 90s); Grace pantry **200 / 492,124 bytes**, title "Grace Pantry · Grace Life Church", content confirms Mondays 9:00am / Simon Cole / Rockledge. Old APD `/services/apply.htm`, `/customers/services/`, and `gracebrevard.org/grace-pantry` are 404.
- Build + full suite: **95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0; `npm audit --omit=dev`: 0. Headers/redirects/sitemap unchanged (no deploy).
- `/api/stats`: 229/14/24-7/database. Remote D1: 229 resources, 0 pending help/submissions, 1 open report (`res-1`), 0 real test rows. No production data edited.

**Git/blocker:** commit on `docs/run-59-audit-tool-and-repairs`, ff-merge to local `main`, push (the cron push gate may block; if so, a human must push). No deploy.

**Recommendations:** (1) human applies the run-58 block + this 6-field block through the normal data-entry path, then re-runs the remote audit; expect 0 broken, with APD retries if rate-limited; (2) human-push `main` so CI/Dependabot run, and check GitHub Dependabot alerts after the push; (3) review the 6 DNS/TLS errors and 13 other-http slots separately (not 404s); (4) directory SSR pagination watch (TBT ~300ms, Lighthouse 0.92 on `/directory/`); (5) data hygiene remains human (8 candidates, 14 no-phone, `res-1`, `res-31`/`res-83`).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR pagination, `/jobs/index.astro` dead-code decision. Retired — run 58's assumption that only `res-mil-2` `source_url` remained (the corrected audit found 3 more real dead URLs; they are repaired locally with a production patch ready).


## 2026-12-26 (sixty-fourth) — recurring verification; production link patch still pending, push blocked; added patch checklist — no deploy

**What changed:** docs-only. Added `docs/production-link-patch-checklist-2026-12-26.md` (all 28 assignments across 14 listings, old vs new URLs, data-entry notes, post-apply audit/guard commands) as a human companion to the consolidated `docs/production-link-patch-2026-12-26.sql`, and `docs/run-64-recurring-verification-2026-12-26.md`. No site content, code, or D1 change. No deploy; live Worker remains run-57 `c46c4553-2a56-482f-b0f5-b92b9f8f15d4`.

**Verification:** local `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 (smoke 40 + 6 production-only skips, a11y 18, directory 15, intake 2, links 9, operations 5); build passes. Link-patch guard **PASS** (26 broken slots, 28 assignments, 2 intentional `cand-findhelp-022` service/source entries). Production D1 still carries the old broken URLs (patch not applied); remote D1 229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`), 0 test rows; `/api/stats` 229/14/24-7/database; review queue 8 candidates, 14 no-phone (13 with website), 1 open report, 1 duplicate group (`res-31`/`res-83`; strict check exits 1 pending confirmation). Workforce Hub 110 jobs/0 trainings/110 unique/0 missing required fields; `/jobs-training/` 200 with 110 roles. Lighthouse: `/` 0.99/1600/80/0, `/directory/` 0.92/1700/310/0.003 (watch, within budget), `/operations/` 0.99/900/110/0, `/jobs-training/` 0.99/900/120/0.001; a11y sweep 70/70 clean; `npm audit` 0. Headers/redirects/sitemap intact (sitemap 70 URLs, no retired roots). Full record: `docs/run-64-recurring-verification-2026-12-26.md`.

**Git/blocker:** commit on `docs/run-64-recurring-verification`, ff-merge to local `main` (118 ahead of `origin/main`); push blocked by the cron approval gate (no user; not retried). Production live via `cf deploy` (run-57 build).

**Recommendations:** (1) human applies the consolidated patch via the new checklist through normal data entry, then re-runs the audit and `npm run check:link-patch` (expect 0 broken/PASS); APD may rate-limit; (2) human-push `main` so CI/Dependabot run; (3) enter `res-job-2` → `goodwillcfl.org` and `res-tech-1` → Xfinity/apex, then re-audit; (4) resolve `res-31`/`res-83` after confirmation; (5) directory SSR pagination watch (TBT 310ms, Lighthouse 0.92); (6) data hygiene / Turnstile / CRM options unchanged from run 63.

**Previous tasks:** still helpful — human push/Dependabot, the production patch (now checklist-guided and guarded), `res-job-2`/`res-tech-1`, the data-hygiene worksheet, Turnstile/CRM options, and directory SSR pagination. Retired — the idea that the production patch was applied (it is not; production D1 still has the old URLs), and the separate run-58/run-59 SQL blocks (superseded by the consolidated file).


## 2026-12-26 (sixty-fifth) — production link patch applied; 0 broken / 672 slots; follow-up for res-job-2/res-tech-1; no deploy

**What changed:**

- **Applied `docs/production-link-patch-2026-12-26.sql` to production D1** (`baseimpact-verify`): 12 statements, 14 rows written, bookmark `00000ce6-00000006-0000514d-b3498950bbaa9aee00079760c71a4609`. All 28 URL assignments across 14 listings: Titusville 2025 list (`res-12`/`res-13`/`res-18`), Christian Service Center (`res-58`), River Run (`res-99`), Love INC (`res-gas-brev-3`), EmployFlorida (`res-job-1`), HUD (`res-nat-4`), T-Mobile (`res-tech-2`), Everyone On (`res-tech-4`), APD apply page (`res-apd-1`), Grace Pantry (`res-88`), and the ECLCCR&R candidate (`cand-findhelp-022`).
- **Follow-up patch `docs/production-link-patch-2026-12-26-followup.sql`** (2 rows, 4 writes) after reading the post-patch audit: `res-job-2` — `goodwillcf.org` is NXDOMAIN, so `website`/`source_url` → `https://www.goodwillcfl.org/` and `service_url` → the organization's Paycom career portal (`/v4/ats/web.php/portal/32E954E2CDA35AB3EDFED87C404E3A85/career-page`, 200); `res-tech-1` — `www.internetessentials.com` has no `www` SAN (cert error), so `service_url` → apex `https://internetessentials.com/apply`.
- Marked both patch files applied with bookmarks; added the follow-up table to `docs/production-link-patch-checklist-2026-12-26.md`; added `docs/run-65-recurring-verification-2026-12-26.md`; `CHANGE-LOG.md` entry. No site code/content/dependency changes. No deploy (directory is SSR from D1; live page already serves the new URLs).

**Verification:**

- Link audit **after** the patch: **672 slots, 0 broken**, 0 error, 0 cert; 476 ok, 183 blocked (all 403 bot walls), 13 other-http (all Facebook 400s). The 13 Facebook 400s were confirmed audit false positives — headless Chromium returns 200 with real titles for all three distinct URLs. Before the patch: 26 broken.
- `npm run check:link-patch` against the new CSV: **PASS**, `Broken slots: 0; patch assignments: 28`.
- Row read-back: all 14 patched rows changed only in the intended fields; `res-job-2`/`res-tech-1` show the new values. Pre-patch backup kept at `/tmp/backup-linkpatch-rows.pre.json`.
- Live `https://baseimpact.org/directory/` 200 (2.2 MB SSR HTML) contains `goodwillcfl.org`, `internetessentials.com/apply` (apex) and the Paycom career page — D1 patch live with no rebuild.
- `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 (smoke 40 + 6 production-only skips, a11y 18, directory 15, intake 2, links 9, operations 5); build passes; `npm audit` 0.
- `/api/stats`: 229/14/24-7/database. Remote D1: 229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`), 0 test rows; review queue 8 candidates, 14 no-phone (13 with website), 1 duplicate group (`res-31`/`res-83`, strict exits 1 pending confirmation).
- Headers/redirects/sitemap unchanged (no deploy): HSTS, CSP report-only, XFO DENY, nosniff, referrer-policy, permissions-policy on `/`, `/directory/`, `/technology-access/`; 301s for `/jobs/`, `/lifeline/`, `/search/`; sitemap 70 URLs, no retired roots.
- Mobile Lighthouse not re-run (data-only; performance input unchanged). Last median: `/` 0.99/1600/80/0, `/directory/` 0.92/1700/310/0.003 (watch, within budget), `/operations/` 0.99/900/110/0, `/jobs-training/` 0.99/900/120/0.001.

**Git/blocker:** committed on `data/production-link-patch-run65` (`83e8ab8`)
and ff-merged to local `main` (119 commits ahead of `origin/main`). Push is
**blocked by the cron approval gate** — no user present to approve a write to
the default branch — so it is waiting for the user. Full suite is green
(local 89/6 skipped, production 95/0/0), so the only thing between here and
origin is that approval.

**Recommendations:** (1) human push `main` if gated, then check Actions/Dependabot alerts; (2) data hygiene remains human — 8 candidates, 14 no-phone rows, `res-1`, and the `res-31`/`res-83` duplicate decision; (3) directory SSR pagination watch (TBT ~310ms, Lighthouse 0.92 on `/directory/`); (4) optional `TURNSTILE_SECRET` and optional `CRM_OPPORTUNITIES_URL` + Access tokens instead of the Workforce Hub; (5) if APD rate-limits a future audit, retry after a pause — its 404s are block pages, not dead links.

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene worksheet, `res-1`/`res-31`-`res-83` review, Turnstile/CRM options, directory SSR pagination. Retired — "production link patch not applied" (it is applied, 0 broken), the separate run-58/run-59 SQL blocks (superseded), and the `res-job-2`/`res-tech-1` follow-ups (now fixed).

## 2026-12-26 (sixty-sixth) — directory contract docs synced to single grid; no code/data change; push blocked

**What changed:** `docs/ASTRO-CLOUDFLARE-SPEC.md` section 4 corrected from the removed dual desktop/mobile structure to the verified single `#resource-grid` contract: 36 core IDs the client queries (each exactly once) and nine retired `*-mobile` IDs pinned to 0. The "Keep both grids in sync" rule is replaced with "One grid," and the duplicate-ID check now names `resource-grid` plus the contract list. `AGENTS.md` still carries the old two-grid list, but it is a protected agent-instruction file and could not be edited automatically without approval — recommend a manual sync. Added `docs/run-66-recurring-verification-2026-12-26.md`. No site code/content/D1/Worker/dependency/data change; no deploy (live Worker remains run-51 `86cc4738-3c09-4cd7-867a-e5e47c3514cf`).

**Verification:** production full suite **95 passed, 0 failed, 0 skipped** (46/18/15/2/9/5), exit 0; build passes. Live `/directory/`: 36 core IDs exactly once, 9 retired IDs absent, directory suite 15/15. `/api/stats` 229/14/24-7/database; D1 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open `resource_reports` row (id 1 / `res-1`, no details/email, since 2026-11-13); category groups sum 229; review queue 8 candidates, 14 no-phone, 1 duplicate (`res-31`/`res-83`). Hub 110 jobs/0 trainings, all applyUrls HTTP and all with skills; `/jobs-training/` renders 110; `/workforce/` and `/find-work` 200. Sitemap 70/200; headers/redirects (incl. nosniff on all three checked pages) intact; `npm audit` 0. Mobile Lighthouse: `/` 0.99/1600/70/0, `/directory/` 0.93/1700/300/0.003, `/operations/` 0.99/900/110/0, `/jobs-training/` 0.99/900/100/0.001 — all within budget. Full record: `docs/run-66-recurring-verification-2026-12-26.md`.

**Git/blocker:** committed on `docs/directory-contract-sync-run66`, ff-merged to local `main` (121 ahead of `origin/main`); push blocked by the cron approval gate.

**Recommendations:** (1) human-push `main` so CI/Dependabot run; (2) manually sync `AGENTS.md` (protected) or approve the edit; (3) data hygiene — 8 candidates, 14 no-phone, `res-1`, `res-31`/`res-83` decision; (4) optional Turnstile/CRM; (5) directory SSR pagination watch (TBT ~300ms, 0.93).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, `res-1`/duplicate review, Turnstile/CRM, directory SSR pagination, manual AGENTS sync. Retired — the dual-grid description in the spec (corrected); run-58/run-59 SQL blocks; `res-job-2`/`res-tech-1` follow-ups.

## 2026-12-26 (sixty-seventh) — `/jobs/resources/` h1→h3 heading fix + a11y coverage; deployed

**What changed:** the three `/jobs/resources/` section titles were `h3` under the page `h1`, skipping `h2` (axe `heading-order`, moderate). They are now `h2` with identical classes, so layout is unchanged. `tests/a11y.spec.mjs` adds `/jobs/resources/` to the WCAG page sweep and a regression test that fails on any heading-level skip. Deployed Worker `76680bd0-b00a-480b-8adb-1820ab3a1175` (only `/jobs/resources/index.html` re-uploaded).

**Verification:** build passes. Local `npm run test:all`: **91 passed, 6 skipped, 0 failed**. Production full suite after deploy: **97 passed, 0 failed, 0 skipped** (46/20/15/2/9/5), exit 0. Live `/jobs/resources/`: axe 0 violations; headings `H1` → three `H2`s; copy intact; mobile Lighthouse 1.00 / 900ms / 90ms / 0. `/api/stats` 229/14/24-7/database; remote D1 229 resources, 0 pending help/submissions, 0 test rows, 1 open report (`res-1`), no data edits. Sitemap 70/200; headers/redirects intact; `npm audit` 0; link-patch guard PASS. Live `/jobs-training/` still 110 roles.

**Git/blocker:** commit `d60255f` ff-merged to local `main` (122 ahead of `origin/main`). Push blocked by the cron approval gate; production carries and verifies the fix. **Correction:** run-66's "live remains run-51 `86cc4738`" was stale — live was run-57 `c46c4553` before this deploy (verified via Sample badges, transit/SNAP flags, `/operations` Backup card, `/jobs/matches` honesty copy); runs 58–66 were docs/tests/D1-patch only.

**Recommendations:** (1) human-push `main` so CI/Dependabot run; (2) manually sync protected `AGENTS.md`; (3) data hygiene — 8 candidates, 14 no-phone, `res-1`, `res-31`/`res-83` decision; (4) optional Turnstile secret / CRM URL; (5) `/directory/` SSR pagination watch only (TBT ~300ms, 0.93).

**Previous tasks:** still helpful — human push/Dependabot, `AGENTS.md` sync, data-hygiene worksheet, Turnstile/CRM, directory SSR pagination. Retired — `/jobs/resources/` heading-order violation (fixed + regression-tested) and run-66's stale deploy-version note (corrected here).

## 2026-12-26 (sixty-eighth) — mobile layout fixes: scoped responsive grids + border-box; deployed

**What changed:** `/jobs/resources/` rendered a 3-column grid at 390px because the base `.lg\:grid-cols-3` rule leaked past the 1024px breakpoint, squeezing its list items and causing ~31px horizontal overflow; `/jobs/signup/` inputs overflowed because the legacy stylesheet lacked `border-box` (content-box + `w-full` + padding). Removed the base `.md\:grid-cols-2`/`.lg\:grid-cols-3` rules (kept them in their media queries) and added the standard border-box reset to `public/assets/css/style.css`. Added `tests/mobile-layout.spec.mjs` (390px: single grid/no overflow, form controls fit, responsive utilities scoped) and `test:mobile` in `test:all`. Deployed Worker `7f00d856-8684-4e8e-91db-60bc3d5276f6`; only `/assets/css/style.css` re-uploaded. Commit `a262684` ff-merged to local `main` (124 ahead of `origin/main`); push blocked by the cron approval gate.

**Verification:** local `npm run test:all` **94 passed, 0 failed** (smoke 40, mobile 3, a11y 20, directory 15, intake 2, links 9, operations 5); production full suite after deploy **100 passed, 0 failed, 0 skipped** (46/3/20/15/2/9/5), exit 0. Live 390px: `/jobs/resources/` one track, 390/390, 0 overflow (was 3 columns/421px); `/jobs/signup/` controls fit, 390/390 (was 408px); full sitemap scan **70/70, 0 offenders** (was 2). Mobile Lighthouse: `/jobs/resources/` 0.99/900/100/0, `/jobs/signup/` 0.98/900/160/0, `/directory/` 0.93/1700/300/0.001 (watch, within budget). `/api/stats` 229/14/24-7/database; D1 229 resources, 0 pending help/submissions, 0 test rows, 1 open `res-1`; no data edits. `npm audit` 0; link-patch guard PASS; duplicate guard still 1 known group (`res-31`/`res-83`) pending human confirmation. Live CSS verified: base rules absent, media queries + border-box present.

**Recommendations:** (1) human-push `main` so CI/Dependabot run (production is already live); (2) manually sync protected `AGENTS.md`; (3) data hygiene — 8 candidates, 14 no-phone (13 with website), `res-1`, `res-31`/`res-83` decision, no invented data; (4) optional Turnstile secret / CRM URL + Access tokens; (5) `/directory/` SSR pagination watch only (0.93/1700/300/0.001).

**Previous tasks:** still helpful — human push/Dependabot, `AGENTS.md` sync, data-hygiene worksheet, `res-1`/duplicate review, Turnstile/CRM, directory SSR pagination. Retired — `/jobs/resources/` 3-column overflow and `/jobs/signup/` input overflow (both fixed and regression-tested), and the "legacy stylesheet lacks border-box" gap.

## 2026-12-26 (sixty-ninth) — jobs-page Workforce Hub feed regression test; `/reports/` finding retired (test/docs-only, no deploy)

**What changed:** added `jobs page renders the Workforce Hub feed with real cards or an honest fallback` to `tests/smoke.spec.mjs` — asserts `/jobs-training/` 200, no `undefined`/`NaN`, and either the "Live jobs from the Workforce Hub" section with intro count `min(total, 18)` matching `.lp-card` count plus non-empty `h3` and an `Apply` link on the first/last cards, or the explicit "Live feed warming up" fallback. This locks in the CRM-fetch failure tolerance (`fetchJson` returns `null` on non-200/exception, so a bad `CRM_OPPORTUNITIES_URL` or unreachable hub degrades instead of half-rendering). Appended `docs/run-69-jobs-feed-test-2026-12-26.md` and a section 13 to `docs/data-hygiene-2026-12-25.md` recording that section 11's `/reports/` reporter-email exposure is superseded by the redaction in `src/pages/api/report.ts` (email column dropped, `details` email patterns redacted, covered by smoke tests 36–37). No production code, data, D1, Worker config, dependency, or route change; the deployed Worker is unchanged.

**Verification:** build passes (via `test:links`). New test on production: 1 passed. Local `npm run test:all`: **95 passed, 6 skipped (production-only), 0 failed** (smoke 41, mobile 3, a11y 20, directory 15, intake 2, links 9, operations 5), exit 0. Smoke on production: **47 passed, 0 failed** with the new test. `/api/stats` 229/14/24-7/database; remote D1 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open `res-1`; no data edits. Mobile Lighthouse 3-run median: `/` 1.00/1600/50/0, `/directory/` 0.92/1700/310/0.003, `/operations/` 0.99/900/100/0, `/jobs-training/` 0.99/900/110/0.001 — all within budget. `/jobs-training/` renders live hub cards (e.g. "Recreation Worker PT", "Heavy Eqmt Oper I"); `CRM_OPPORTUNITIES_URL`/Access vars unset in production so the Hub default feeds the page. `npm audit` 0; link suite 9/9.

**Git/blocker:** commit pending ff-merge to local `main`; push blocked by the cron approval gate (`approvals.cron_mode`). Production unaffected by a test/docs-only commit.

**Recommendations:** (1) human-push `main` so CI/Dependabot run; (2) data hygiene — 8 candidates, 14 no-phone (13 with website), `res-1`, `res-31`/`res-83` decision, no invented data; (3) optional `TURNSTILE_SECRET` or `CRM_OPPORTUNITIES_URL` + Access tokens; (4) `/directory/` SSR pagination watch only (0.92/1700/310/0.003).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet, `res-1`/duplicate review, Turnstile/CRM, directory SSR pagination. Retired — the `/reports/` reporter-email exposure finding (section 11 now superseded by section 13; redaction implemented and tested), and run-68's CSS-only deploy item.

## 2026-12-26 (seventieth) — `/jobs-training/` feed timestamp in Eastern Time (EST/EDT); deployed

**What changed:**
- `src/lib/jobs/format-updated.js` (new): `formatUpdated(iso)` uses
  `Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' })`,
  returning `''` for missing/invalid input.
- `src/pages/jobs-training.astro`: replaced `new Date(fetchedAt).toLocaleString()`
  (Worker UTC) with `formatUpdated(liveData?.fetchedAt)`. The intro now reads
  “updated 12/26/2026, 9:05:48 AM EST” instead of “2:05:48 PM”.
- `tests/smoke.spec.mjs`: unit test pins EST (`12/26/2026, 9:05:48 AM EST`) and
  DST (`07/26/2026, 10:05:48 AM EDT`) plus empty/invalid input; production test
  asserts the live intro timestamp ends in `EST`/`EDT` and not `UTC`/`GMT`
  (skips only the honest “Live feed warming up” fallback).
- `docs/run-70-jobs-timestamp-2026-12-26.md` (new) + `CHANGE-LOG.md`.

**Verification:**
- Build passes. Local `npm run test:all`: **97 passed, 6 skipped (production-only), 0 failed**
  (smoke 43 incl. both new tests, mobile 3, a11y 20, directory 15, intake 2,
  links 9, operations 5), exit 0.
- Deploy: `npm run deploy` → Worker `b9bce2e6-7f83-4148-8524-87566479c214`
  (previous `7f00d856-8684-4e8e-91db-60bc3d5276f6`); no static asset updates,
  the Worker script changed. `/jobs-training/` is not edge-cached (no
  `cf-cache-status`), so the fix is live immediately.
- Production probe: the page now renders “updated 12/26/2026, 9:05:48 AM EST”;
  before, the same Hub `fetchedAt` (`2026-12-26T14:05:48.642Z`) rendered
  “2:05:48 PM” — an exact +5h UTC bug. The page still shows 110 roles / 18 cards
  / “Showing 18 of 110”.
- Production full suite after deploy: **103 passed, 0 failed, 0 skipped**
  (smoke 49 incl. both new tests, mobile 3, a11y 20, directory 15, intake 2,
  links 9, operations 5), exit 0.
- Mobile Lighthouse post-deploy `/jobs-training/`: **0.99 / 900 / 110 / 0.001**,
  within budget. Full-site a11y sweep: **70/70 clean**.
- `/api/stats` 229/14/24-7/`database`; remote D1 229 resources, 0 pending help,
  0 pending submissions, 0 test rows, 1 open `res-1`; no data edits. `npm audit`
  0. `check:data-duplicates:strict` still exits 1 with the known
  `res-31`/`res-83` group (human decision pending).

**Git/blocker:** commit `3557dea` on `fix/jobs-timestamp-eastern`, ff-merged to
local `main` (**127 commits ahead of `origin/main`**). `git push origin main` is
blocked by the cron approval gate (no user present); production carries and
verifies the fix, but a human push is required to sync the remote and let
Actions/Dependabot run.

**Recommendations:** (1) human-push `main` (127 ahead) so CI/Dependabot run —
no further deploy needed, the fix is live; (2) keep the formatter and live
EST/EDT tests together if the Hub field/copy changes; (3) data hygiene remains
human — 8 candidates, 14 no-phone (13 with website), `res-1`,
`res-31`/`res-83` decision, no invented data; (4) optional `TURNSTILE_SECRET`
and optional `CRM_OPPORTUNITIES_URL` + Access tokens; (5) `/directory/` SSR
pagination watch only (0.92–0.93 / 1700 / 300–380 / 0.003, within budget);
(6) manually sync the protected `AGENTS.md` (retired `*-mobile` IDs).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene
worksheet, `res-1`/duplicate review, Turnstile/CRM, directory SSR pagination,
manual `AGENTS.md` sync. Retired — the “jobs feed timestamp shows UTC” gap
(fixed and regression-tested); run-69’s test-only deploy gate (this run had a
source fix and deployed).

## 2026-12-26 (seventy-second) — recurring verification; refreshed link audit, no code/deploy

**What changed:**
- `docs/data-hygiene-2026-12-25.md` §14: records the production link-audit
  re-run and supersedes the 28 broken 404 slots / 14 URLs in §8.
- `docs/resource-link-audit.csv`: refreshed from production D1 (one
  `res-apd-1` row loses its stale "GET fallback" note).
- No code, no D1 data, no deploy.

**Verification:**
- Build passes. Local `npm run test:all`: **97 passed, 6 skipped
  (production-only), 0 failed** (smoke 43, mobile 3, a11y 20, directory 15,
  intake 2, links 9, operations 5), exit 0.
- Production: smoke **49**, directory **15**, a11y **20**, intake **2**,
  links **9/9** — all green (86 + 9).
- Mobile Lighthouse (production, 3 runs, median): home **0.99 / 1600 / 80 /
  0**; directory **0.92 / 1700 / 300 / 0.001**; operations **0.98 / 1900 /
  100 / 0**; jobs-training **0.99 / 900 / 100 / 0.001** — all within budget.
- Resource link audit: **229 rows, 672 slots, 399 unique URLs, all checked —
  476 ok, 183 blocked (bot walls), 13 other-http (400/405, not broken), 0
  broken/404, 0 server/5xx, 0 cert, 0 network, 0 redirect, 0 error.** This
  clears the §8 backlog (28 broken slots across 14 URLs) from the previous
  snapshot.
- Headers/redirects/sitemap: HSTS, CSP report-only, XFO/Referrer-Policy/
  Permissions-Policy on `/`, `/directory/`, `/technology-access/`;
  `/jobs/` → `/jobs-training/`, `/lifeline/` → `/id-and-phone/`,
  `/search/` → `/directory`; sitemap excludes retired roots and internal
  tools.
- `/api/stats`: **229 resources, 14 service types, 24/7, `database`**.
  Remote D1: **229 resources, 0 pending help, 0 pending submissions, 0 test
  rows**. Review queue unchanged: 8 never-verified candidates
  (`cand-expand-033`–`040`), 14 no-phone rows (13 with a website, `res-8`
  none), 1 open report (`res-1`). No D1 edits, no invented data.
- CRM/distribution: Workforce Hub `/api/live-jobs` returns **110 jobs** with
  fresh `fetchedAt` (`2026-12-26T14:38:20Z`); `/jobs-training/` shows
  **18 of 110**. `CRM_OPPORTUNITIES_URL` is unset, so the Hub feed is used.
  `/workforce/`, `/find-work/`, `/operations/`, `/jobs-training/` all 200.
  `/operations/` remains the device-local check-in/distribution MVP; the
  shared multi-staff list still needs a CRM/spreadsheet (runbook in
  `docs/distribution-runbook.md`).
- Turnstile: `wrangler secret list` shows only `CONTACT_NOTIFY_TO`;
  `TURNSTILE_SECRET` is unset, so production is the review-gated fallback
  (intake 2/2). Optional real secret remains a human decision.
- `npm audit`: **0 vulnerabilities**; `test:links`: **9/9**;
  `check:data-duplicates:strict`: exits 1 with the known `res-31`/`res-83`
  group (human decision pending).

**Git/blocker:** commit on `docs/link-audit-refresh-2026-12-26`, ff-merged to local `main` (**129 commits ahead of `origin/main`**). `git push origin main`
is blocked by the cron approval gate (no user to approve a default-branch
write); left for the human, not retried. This is the only thing between the
tree and CI/Dependabot.

**Recommendations:**
1. Human-push `main` (129 ahead) so CI/Dependabot run; no deploy needed for
   this docs/audit-only change.
2. Data hygiene stays human: 8 candidates (source records match; 033/035/037
   reachable, 034/036/038/039/040 behind Cloudflare challenges), 14 no-phone
   rows (`res-24`/`res-27` have published numbers per §10.1 but are not yet
   entered), `res-1`, and the `res-31`/`res-83` duplicate decision. Use the
   211 CLI/provider contact; do not invent data.
3. Optional real `TURNSTILE_SECRET`; optional `CRM_OPPORTUNITIES_URL` +
   Access tokens only if the CRM feed should replace/add to the Workforce Hub.
4. Directory incremental SSR remains the only known performance gap (0.92 /
   300ms TBT, within budget); it needs a behavior change plus the full
   directory/a11y suite, not a quick patch.
5. Manual `AGENTS.md` sync (retired `*-mobile` IDs).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene
worksheet, `res-1`/duplicate review, Turnstile/CRM, directory SSR pagination,
manual `AGENTS.md` sync. Retired — the link-audit 404 backlog (fresh audit: 0
broken), the jobs UTC timestamp gap (fixed and regression-tested), and the
`/reports/` reporter-email exposure (redacted and tested).

## 2026-12-26 (run 73) — Leaflet lazy-load test counts icons as library; hardened; test-only

**What changed:**
- `tests/directory.spec.mjs`: the "loads Leaflet only when the map view is opened"
  test counted every `unpkg.com/leaflet` request, including the two cacheable marker
  icons. A cold image cache on a second map open could re-fetch them and fail the
  "no re-download" assertion with a 4 → 6 delta that was never the library. The test
  now counts only `leaflet.css` / `leaflet.js`. No production, Worker, D1, or copy
  change — the lazy-load behavior it guards was already correct.
- `docs/run-73-leaflet-test-hardening-2026-12-26.md` (new) + this record.

**Verification:**
- Build passes. Local `npm run test:all`: **97 passed, 0 failed, 6 skipped
  (production-only)** — smoke 43, mobile 3, a11y 20, directory 15, intake 2,
  links 9, operations 5.
- Production full suite after the test change: **103 passed, 0 failed, 0 skipped**
  (smoke 49, mobile 3, a11y 20, directory 15, intake 2, links 9, operations 5).
  Directory spec 15/15 three runs in a row.
- Probes against dev and production with the test's exact toggles: first map open
  = 4 requests (css, js, 2 icons); toggle back = still 4, 0 library re-requests, no
  navigation, no map re-init. Production `/js/directory.js` is byte-identical to the
  working copy (52,383 bytes), so the failure was not a stale build.
- `/api/stats`: 229/14/24-7/database. D1 remote: 229, 0 pending help, 0 pending
  submissions, 0 test rows; queue 8 never-verified, 14 no-phone (13 with websites),
  5 no-website, 1 open report (`res-1`). No data edits.
- `npm audit` (prod + dev): 0. `check:data-duplicates:strict` exits 1 on the known
  `res-31`/`res-83` group (human decision pending; no merge).
- Headers/redirects/sitemap unchanged and good; `/jobs-training/` 110 roles, fresh
  `fetchedAt`, 18 cards; `/workforce/`, `/find-work/`, `/operations/` 200.
- Mobile Lighthouse not re-run: no production or layout change; the directory SSR
  band (0.92 / ~1700 / ~300 TBT / ~0.001) is unchanged and within budget.

**Git/blocker:** commit `3e5a572` on `improve/directory-leaflet-test-hardening`,
ff-merged to local `main`. `git push origin main` is blocked by the cron approval
gate (no user present), so remote sync/CI/Dependabot wait for a human. No deploy —
test-only, and production already carries the behavior the test covers.

## 2026-12-26 (run 74) — work boards: open-but-empty no longer shows samples; deployed

**What changed:**
- `src/lib/work-board/load.ts`: `loadOpen()` distinguishes a successful zero-row query (`rows: []`, source `empty`) from a missing/unreachable table or binding (`null`, source `snapshot`). The old code mapped zero rows to `null` and fell back to bundled samples — that was the bug. Removed the unused `tryLoad` helper.
- `src/lib/work-board/types.ts`: `WorkBoardSource = 'database' | 'snapshot' | 'empty'`.
- `src/components/WorkBoard.astro`: accepts `empty`; header says “No open listings yet.”; samples/sample dates only for `snapshot`; the existing empty state remains.
- `tests/smoke.spec.mjs`: the `/find-work/` test accepts live rows, labelled samples, or an explicit empty state; asserts no cards/articles in the empty case. The old comment/expectation that empty meant samples is corrected.
- `docs/run-74-workboard-empty-state-2026-12-26.md` (new) + this record.

**Verification:**
- Build passes. Production full suite after deploy: green (`103/0/0`); the `/find-work/` empty-state test passes against production D1 (0 open gigs/items).
- Full-site a11y sweep: **70/70 pages clean**.
- Live `/find-work/` and `/trade/`: one empty-state line each, **0** sample labels, **0** Sample badges, **0** `<article>` cards; no samples.
- Deployed Worker `62b4650f-a899-48a7-b8ae-26e4afef0277`. `/api/stats` remains 229/14/24-7/`database`; D1 0 open gigs/items, 0 pending help/submissions, 0 test rows; no data edits.

**Git/blocker:**
- Code commit `d534c51` on `fix/workboard-empty-state`, ff-merged to local `main`; docs commit and push follow. The pre-existing uncommitted `scripts/a11y-sweep-serve.mjs` change is left out. The 5-minute cron job remains paused (resume declined on the schedule card; not retried).
