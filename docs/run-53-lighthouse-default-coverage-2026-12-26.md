# Run 53 — Lighthouse defaults cover `/operations/` and `/jobs-training/`

**Date:** 2026-12-26 · **Source:** tooling-only change on `hermes/lighthouse-default-coverage`, fast-forward merged to local `main`
**Deployed:** none. The live Worker remains `86cc4738-3c09-4cd7-867a-e5e47c3514cf` from run 51; this run changes the standing Lighthouse command's default URL list and docs, so production is unchanged.

## What changed

- `scripts/lighthouse-runner.mjs`: `DEFAULT_URLS` now includes
  `https://baseimpact.org/operations/` and `https://baseimpact.org/jobs-training/`
  (previously the homepage and `/directory/` only). The header comment was updated;
  explicit URL arguments still override the defaults.
- `docs/CHANGE-LOG.md`: this record.
- No site code, D1, Worker config, dependency, or data change.

Why: the recurring check tracks `/operations/` and the jobs feed, but the default
`npm run perf:lighthouse` only measured the homepage and the directory. Both new pages
pass the existing budgets (performance ≥ 0.85, LCP ≤ 3.5 s, TBT ≤ 900 ms, CLS ≤ 0.05),
so the default command stays green and the two tracked pages get standing coverage.

## Verification (real runs)

- `npm run perf:lighthouse` with the new defaults (4 URLs × 3 runs, exit 0):
  - `/` **0.99 / LCP 1600ms / TBT 80ms / CLS 0**
  - `/directory/` **0.93 / 1700ms / 280ms / 0.003**
  - `/operations/` **0.98 / 1900ms / 110ms / 0**
  - `/jobs-training/` **0.99 / 900ms / 120ms / 0.001**
  - All within budget.
- `/operations/` LCP reads 1900ms in this combined 4-URL run but **900ms** in an
  isolated re-run (0.99 / 900 / 130 / 0.001). The combined value is a warm/contention
  artifact of sequential Lighthouse runs, not a regression; it is inside budget either
  way. The same pattern appeared for `/operations/` in run 52.
- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **90 passed,
  0 failed, 0 skipped** (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 5).
- Local `npm run test:all`: **84 passed, 0 failed, 6 skipped** (smoke 35 with dev-server
  sitemap skips; a11y 18; directory 15; intake 2; links 9; operations 5).
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`.
- D1 remote: 229 resources, **0 test rows**, 14 no-phone (13 with websites), 8
  never-verified, **1 open report** (`res-1`, no reporter contact), 0 pending help,
  0 pending submissions. No data edits.
- `npm audit` (prod + dev): **0** vulnerabilities.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY,
  RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`,
  `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap 70 URLs all 200,
  retired roots absent.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered
  (“Showing 18 of 110”); the Hub API returns 110 jobs with `fetchedAt`;
  `CRM_OPPORTUNITIES_URL` unset. `/workforce/` and `/find-work` 200 and both CTA to
  `/jobs-training`.
- `/operations/`: device-local MVP; SSR PIN shell, attendance/distribution/sheets exports
  and the JSON round trip pass; no PIN material in any export.

## Git / blocker

- Commit on `hermes/lighthouse-default-coverage`, fast-forward merged to local `main`.
  `git push origin main` is blocked by the cron approval gate (no user present; not retried
  by another route), so remote sync, CI, and Dependabot wait for a human. Local `main` is
  ahead of `origin/main`; no deploy was run because the change is tooling/docs only and
  production already carries every behavior it covers.

## Recommendations

1. Human-push `main` so Actions/Dependabot run (the only hard blocker).
2. Resolve the `res-31`/`res-83` duplicate with a human canonical decision, then rerun
   `check:data-duplicates:strict` green.
3. Data hygiene remains human work: 8 never-verified candidates, 14 no-phone rows, open
   report `res-1`. The worksheet has source contacts ready for staff entry
   (`res-24` 407-905-9500 ext. 2 for Cocoa; `res-27` 321-241-6800; `res-20` is a personal
   cell — confirm; `res-70` only an Orlando line; `res-8` none). Do not write them to D1
   directly; use the review queue/CLI. `res-tech-6` (502) and `res-findhelp-1` (bot
   challenge) as before.
4. Wishlist stock counts (19 `available: null`) or confirm the inventory is intentionally
   unstocked.
5. Optional real `TURNSTILE_SECRET`; the review-gated fallback is still production
   (intake 2/2). `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted instead of the
   Workforce Hub.
6. Directory SSR pagination stays on watch (TBT 280–340ms, Lighthouse 0.92–0.93; within
   budget). Keep the `/operations` export test on any future export/import change.

## Previous tasks

Still helpful — human push/Dependabot, the data-hygiene worksheet, report #1, wishlist
stock counts, Turnstile/CRM options, directory SSR pagination (watch). Retired — the
“operations exports untested” gap (covered by the run 52 distribution/sheets test); the
`/operations/` client-rendered empty shell / CLS 0.122 (fixed and regression-tested in run
51); the static Leaflet payload on the directory (lazy-loaded in run 23); the
`/reports/` email exposure (redacted and regression-tested in run 45).