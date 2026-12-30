# Run 70 — `/jobs-training/` feed timestamp in Eastern Time (EST/EDT); deployed

**Date:** 2026-12-26 · **Scope:** timezone fix for the Workforce Hub feed timestamp ·
**Deploy:** yes — Worker `b9bce2e6-7f83-4148-8524-87566479c214` (previous
`7f00d856-8684-4e8e-91db-60bc3d5276f6`)

## What changed

- **`src/lib/jobs/format-updated.js`** (new): `formatUpdated(iso)` formats a Hub
  `fetchedAt` with `Intl.DateTimeFormat` pinned to `America/New_York` and
  `timeZoneName: 'short'`. Returns `''` for a missing/invalid timestamp.
- **`src/pages/jobs-training.astro`**: replaced `new Date(fetchedAt).toLocaleString()`
  (which renders in the Worker's UTC zone) with `formatUpdated(liveData?.fetchedAt)`.
  The visible intro now reads e.g. “updated 12/26/2026, 9:05:48 AM EST”.
- **`tests/smoke.spec.mjs`**: two regression tests —
  - unit: the formatter returns `12/26/2026, 9:05:48 AM EST` for `14:05:48Z` and
    `07/26/2026, 10:05:48 AM EDT` for the same UTC clock time in July (DST);
  - production: the live intro’s timestamp ends in `EST`/`EDT` and not `UTC`/`GMT`,
    skipping only the explicit “Live feed warming up” fallback.
- **`docs/run-70-jobs-timestamp-2026-12-26.md`** (this file) + `CHANGE-LOG.md`.

No data, D1, Worker config, dependency, or route change. The fix is text
formatting only; the Hub fetch and page structure are unchanged.

## Verification (real runs)

**Build:** `npm run build` passes.

**Local `npm run test:all`:** **97 passed, 6 skipped (production-only), 0 failed**
(smoke 43 incl. both new tests, mobile 3, a11y 20, directory 15, intake 2,
links 9, operations 5), exit 0.

**Deploy:** `npm run deploy` (build + `cf deploy`) → Worker
`b9bce2e6-7f83-4148-8524-87566479c214`; no static asset updates were needed,
the Worker script changed. The deploy reported “No updated asset files to
upload” and completed.

**Production probe (read-only):** `/jobs-training/` now renders
“updated 12/26/2026, 9:05:48 AM EST”. Before the deploy the same page showed
“2:05:48 PM” — the Hub’s `fetchedAt` was `2026-12-26T14:05:48.642Z` (14:05 UTC),
so the old output was exactly +5 hours. The page is not edge-cached
(no `cf-cache-status` header), so the fix is live immediately.

**Production full suite after deploy** (`BASE_URL=https://baseimpact.org
npm run test:all`): **103 passed, 0 failed, 0 skipped** (smoke 49 incl. both new
tests, mobile 3, a11y 20, directory 15, intake 2, links 9, operations 5),
exit 0.

**Mobile Lighthouse, post-deploy, `/jobs-training/`:** 0.99 / LCP 900ms /
TBT 110ms / CLS 0.001 — within budget. The formatter changes no markup size or
layout; the page remains 110 roles / 18 cards / “Showing 18 of 110”.

**Full-site a11y sweep:** `npm run test:a11y:all` — **70/70 pages clean**
(the change is a timestamp string; the sweep runs against the rebuilt preview).

**Data / stats (read-only):** `/api/stats` 229/14/24-7/`database`; remote D1
229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open
`res-1`; category groups sum 229. No data edits. `npm audit` 0.

**Git/blocker:** commit `3557dea` on `fix/jobs-timestamp-eastern`, fast-forward
merged to local `main` (**127 commits ahead of `origin/main`**). `git push origin
main` is blocked by the cron approval gate (no user present to approve a write
to the default branch); production already carries and verifies the fix, but a
human push is still required to sync the remote and let Actions/Dependabot run.

## Recommendations

1. Human-push `main` (127 ahead) so CI/Dependabot run; no further deploy needed
   for this change (it is live).
2. Keep the formatter test and the live EST/EDT test together if the Hub field
   or page copy changes; the production test skips only the honest fallback.
3. Data hygiene remains human: 8 never-verified candidates, 14 no-phone rows
   (13 with websites), `res-1`, and the `res-31`/`res-83` duplicate decision —
   no invented data.
4. Optional `TURNSTILE_SECRET`; optional `CRM_OPPORTUNITIES_URL` + Access tokens
   if the CRM feed should replace/add to the Workforce Hub.
5. `/directory/` SSR pagination watch only (0.92–0.93 / 1700 / 300–380 /
   0.003, within budget).
6. Manually sync the protected `AGENTS.md` (still names retired `*-mobile` IDs).

## Previous tasks

Still helpful — human push/Dependabot, data-hygiene worksheet, `res-1`/duplicate
review, Turnstile/CRM options, directory SSR pagination, manual `AGENTS.md`
sync. Retired — the “jobs feed timestamp shows UTC” gap (fixed and
regression-tested); run-69’s test-only deploy gate (this run had a source fix
and deployed).