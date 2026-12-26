# Run 57 — sample gig/marketplace cards no longer show stale posted dates; deployed c46c4553 — 2026-12-26

**What changed**

- `src/components/WorkBoard.astro`: when the board is serving bundled samples
  (`source === 'snapshot'`), each card now shows a small **Sample** badge instead
  of `Posted 2026-01-12/14/15`. The samples were clearly labelled as samples in
  the header, but their old created dates read like real, year-old listings on
  `/find-work/` and `/trade/`. Live rows still show their real `Posted` date.
- `tests/smoke.spec.mjs`: extended the existing find-work board test. When samples
  are shown it now asserts zero `Posted YYYY-MM-DD` strings and that a `Sample`
  badge is visible; when live rows are shown it still asserts the sample label is
  absent. No new test count (the existing test was strengthened).

**Deployed:** `npm run deploy` — Worker version
`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`. Production `/find-work/` and `/trade/`
serve the new markup (cache-bust checked): three `Sample` badges, zero `Posted
YYYY-MM-DD` strings, header still says "Showing sample listings until live postings
are loaded."

**Verification (real runs)**

- Build passes; production HTML contains the new badges and no sample posted dates.
- Production full suite: **95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18,
  directory 15, intake 2, links 9, operations 5), exit 0. The extended
  find-work assertion is inside the 46.
- Accessibility sweep: **70/70 pages clean** (exit 0).
- Mobile Lighthouse: `/` **1.00 / 1600ms / 60ms TBT / 0 CLS**;
  `/jobs/matches/` **0.99 / 900ms / 100ms / 0**;
  `/directory/` **0.93 / 1700ms / 260ms / 0.003** (known SSR-pagination watch);
  `/jobs-training/` **0.94–0.99 / 900ms / 150–270ms / 0.001** (run-to-run
  variance). All within budget.
- Headers/CSP/XFO/RP/PP unchanged on `/`, `/directory/`, `/technology-access/`;
  `/jobs/` 301 → `/jobs-training/`, `/lifeline/` → `/id-and-phone/`,
  `/search/` → `/directory`; sitemap excludes retired roots and includes
  `/jobs/matches/`.
- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`. D1 remote:
  229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`),
  0 rows matching `%test%` — unchanged; no production data written this run.
- `npm audit --omit=dev`: 0 vulnerabilities.
- Preview-runtime note: `test:all` against `localhost:4321` fails the two intake
  tests with HTTP 500 because `astro preview` does not expose the D1 binding;
  the same suite against production passes 2/2. This is an environment artifact,
  not a regression from this change (the intake routes are untouched).

**Git/blocker:** commit on `fix/workboard-sample-dates`, fast-forward merged to
local `main` (now 110 commits ahead of `origin/main`). `git push origin main` is
blocked by the cron approval gate (no user; not retried), so remote sync, Actions,
and Dependabot wait for a human. Production content is live via `cf deploy`.

**Recommendations**

1. Human-push `main` so Actions/Dependabot run — the only hard blocker.
2. Data hygiene stays human: 8 never-verified candidates (`cand-expand-033`–`040`),
   14 no-phone rows (13 with websites), open report `res-1`, known `res-31`/
   `res-83` duplicate. Use the review queue/211 CLI; do not invent data.
3. Optional `TURNSTILE_SECRET` (real verification instead of the review-gated
   fallback) and `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted; the
   Workforce Hub `/api/live-jobs` feed is live (110 open roles).
4. Directory SSR pagination remains the performance watch item (TBT 260ms,
   Lighthouse 0.93); server-side/incremental rendering is the next step if it
   stays above ~400ms.
5. Decide whether to delete the now-unreachable `src/pages/jobs/index.astro` or
   repoint the `/jobs/` redirect deliberately. Leaving it updated-but-unserved
   is harmless but confusing.

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet,
report #1, Turnstile/CRM options, directory SSR pagination, the `/jobs/index.astro`
dead-code decision. Retired — run 56's `/jobs/matches/` stub recommendation
(closed with an honest page); run 55 signup handler; run 54 wishlist NULL gap;
run 52 operations exports; run 51 `/operations/` shell/CLS; run 23 static Leaflet;
run 45 `/reports/` email exposure.
