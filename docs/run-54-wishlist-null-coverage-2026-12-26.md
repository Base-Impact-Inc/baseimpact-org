# Run 54 — regression guards for wishlist NULL stock counts; all suites green, push still blocked

**Date:** 2026-12-26 · **Source:** test-only change on `hermes/wishlist-null-coverage`, fast-forward merged to local `main`
**Deployed:** none. The live Worker is unchanged (last deploy `86cc4738-3c09-4cd7-867a-e5e47c3514cf` from run 51). This run adds no site code, D1, Worker config, dependency, or data change — production already renders the behavior the tests now lock in.

## What changed

- `tests/smoke.spec.mjs`: two new regression tests beside the existing wishlist
  stock test:
  - **"wishlist shows Not reported when inventory rows exist but counts are NULL"** —
    mocks `/api/wishlist-status` with 19 inventory rows, every `available: null`
    (the exact production shape, last observed 2026-12-21) and asserts the page
    shows `Not reported` / `Staff update pending` and never `In stock` /
    `Out of stock`. The pre-existing test mocks an **empty** inventory, so it did
    not cover a NULL inside a real row — the gap that would let a future refactor
    render `0` or a stock claim.
  - **"wishlist shows In stock when a count is present"** — two rows with
    `available: 5` and `0`, asserting the positive path still renders the real
    count and the correct label, so the page cannot flatten everything to
    "Not reported" once staff enter counts.
- `docs/run-54-wishlist-null-coverage-2026-12-26.md` (new) + `docs/CHANGE-LOG.md` entry.

## Why

The wishlist inventory table is staff-entered (`migrations/0009_wishlist_engagement.sql`
inserts `item_id`/`needed` only and explicitly leaves `available` NULL "so the page
does not present invented stock as real"). Production `/api/wishlist-status` returns
19 inventory rows, all `available: null`, plus 1 giveaway. The old test proved the
empty-API path only; the NULL-in-a-row path was untested and is the state the
public page is actually in. No data was edited and no count was invented.

## Verification (real runs)

- New tests pass against production: 3/3 wishlist tests (including the two new ones).
- Full production suite `BASE_URL=https://baseimpact.org npm run test:all`: **92 passed, 0 failed, 0 skipped**
  (smoke 43 incl. the 2 new, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0.
- `/api/wishlist-status` on production: 19 inventory rows, 19 with `available: null`,
  1 giveaway — unchanged, no writes.
- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`.
- D1 remote: 229 resources, 0 test rows, 0 pending help, 0 pending submissions,
  1 open report (`res-1`), 14 no-phone (13 with websites), 8 never-verified.
  No data edits. `npm run check:data-duplicates:strict` still reports the single
  known `res-31`/`res-83` group (human canonical decision pending).
- `npm audit` (prod + dev): 0.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY,
  RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`,
  `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap 70 URLs
  all 200, retired roots absent.
- `/jobs-training/`: 110 Hub roles, 18 rendered ("Showing 18 of 110"); Hub API
  returns 110 jobs with `fetchedAt`; `CRM_OPPORTUNITIES_URL` unset.
  `/workforce/` and `/find-work` 200, both CTA to `/jobs-training`.
- `/operations/`: SSR PIN shell, distribution/Google Sheets exports and JSON round
  trip pass, no PIN material in exports.
- Mobile Lighthouse (`npm run perf:lighthouse`, 4 URLs × 3 runs, exit 0):
  `/` **0.99 / 1600 / 80 / 0**; `/directory/` **0.92 / 1700 / 300 / 0.001**;
  `/operations/` **0.99 / 900 / 100 / 0**; `/jobs-training/` **0.99 / 900 / 120 / 0.001** —
  all within budget. `/directory/` holds its known SSR band (0.92–0.93, TBT
  280–340ms); the other three are at/near 1.00.

## Git/blocker

- Commit `246f099` on `hermes/wishlist-null-coverage`, fast-forward merged to local `main`.
- `git push origin main` is blocked by the cron approval gate (no user present; not retried).
  Remote sync, Actions, and Dependabot wait for a human. Local `main` remains ahead of
  `origin/main`; no deploy was run (test/docs only, and production already carries the behavior).

## Recommendations

1. Human-push `main` so Actions/Dependabot run (the only hard blocker).
2. Resolve `res-31`/`res-83` with a human canonical decision (see
   `docs/data-hygiene-2026-12-25.md` §7), then rerun `check:data-duplicates:strict`.
3. Data hygiene stays human: 8 never-verified candidates, 14 no-phone rows, open
   report `res-1`. The worksheet has ready source contacts (`res-24` 407-905-9500
   ext. 2, `res-27` 321-241-6800); `res-20` is a personal cell, `res-70` only an
   Orlando line, `res-8` none. Use the review queue/211 CLI — do not write directly
   to D1. `res-tech-6` (502) and `res-findhelp-1` (bot challenge) as before.
4. Wishlist stock counts: all 19 rows are intentionally NULL per migration 0009;
   either staff enter counts or the inventory stays intentionally unstocked. The
   page shows "Staff update pending" either way.
5. Optional real `TURNSTILE_SECRET`; the review-gated fallback is still production
   (intake 2/2). `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted instead of
   the Workforce Hub.
6. Directory SSR pagination stays on watch (TBT 280–340ms, Lighthouse 0.92–0.93;
   within budget).

## Previous tasks

Still helpful — human push/Dependabot, the data-hygiene worksheet, report #1,
wishlist stock counts (now covered by tests, but the underlying data decision is
still human), Turnstile/CRM options, directory SSR pagination (watch). Retired —
the "wishlist NULL path untested" gap (closed this run with the two tests);
the "operations exports untested" gap (run 52); the `/operations/` client-rendered
empty shell / CLS 0.122 (run 51); the static Leaflet payload (run 23); the
`/reports/` email exposure (run 45).