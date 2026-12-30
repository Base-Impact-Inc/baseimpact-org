# Run 69 — jobs-page feed regression test; `/reports/` privacy note confirmed stale

**Date:** 2026-12-26 · **Scope:** CRM/Workforce Hub feed wiring test; data-hygiene
record accuracy · **Deploy:** no (test/docs-only; `dist/` unchanged)

## What changed

- **`tests/smoke.spec.mjs`** — added
  `jobs page renders the Workforce Hub feed with real cards or an honest fallback`.
  It asserts `/jobs-training/` returns 200, contains no `undefined`/`NaN`, and
  then either (a) finds the "Live jobs from the Workforce Hub" section, checks
  that its intro count equals `min(total, 18)` `.lp-card` elements, and that the
  first/last cards have a non-empty `h3` and an `Apply` link to the employer's
  site, or (b) falls back to asserting the explicit "Live feed warming up"
  notice. This locks in the CRM-fetch failure tolerance (`fetchJson` returns
  `null` on any non-200/exception, so a broken `CRM_OPPORTUNITIES_URL` or
  unreachable hub must degrade to the fallback rather than a half-rendered page).
- **`docs/run-69-jobs-feed-test-2026-12-26.md`** (this file) + a `CHANGE-LOG.md`
  entry.
- **`docs/data-hygiene-2026-12-25.md`** — appended section 13: section 11's
  "`/reports/` exposes reporter emails" finding is superseded by the redaction
  implemented in `src/pages/api/report.ts` (drops the `email` column and
  redacts email patterns inside `details`), covered by smoke tests 36–37.
  Recorded so the old recommendation is not re-run.

No production code, data, D1, Worker config, dependency, or route change. The
deployed Worker is unchanged, so there was nothing to deploy; the build is
unchanged apart from the test file (not shipped).

## Verification (real runs)

**New test (production, `BASE_URL=https://baseimpact.org`):**
`1 passed` — `/jobs-training/` shows the Workforce Hub feed; the intro count
matches the card count and the first/last cards have a title and an `Apply`
link.

**Local `npm run test:all`:** result recorded below after the run.

## CRM feed check (read-only)

- `/jobs-training/` SSR renders live cards from
  `https://baseimpact.ai.studio/api/live-jobs` (verified titles present in the
  HTML, e.g. "Recreation Worker PT", "Heavy Eqmt Oper I"). Live feed JSON shape:
  `jobs[]` with `id/title/organizationName/city/brevardZone/workType/paySummary/
  scheduleSummary/transitAccessible/transitNote/requiredSkills/snapQualifying/
  applyUrl/sourceTitle/postedRecency/pubDateMs` plus `cached/fetchedAt`.
- `CRM_OPPORTUNITIES_URL` is **not** set in `wrangler.jsonc` or `.env`, so the
  optional CRM branch is inactive in production; the page runs on the Hub default.
  `CRM_ACCESS_CLIENT_ID/SECRET` are likewise unset, so no Cloudflare Access
  headers are sent. The CRM branch is failure-tolerant by construction.
- `/workforce/` and `/find-work` CTAs are present on `/`, and `/workforce/` is
  the canonical trailing-slash link (links suite 9/9).

## Data / stats (read-only)

- `/api/stats`: 229 resources, 14 service types, 24/7, `database`.
- Remote D1: 229 resources, 0 pending help, 0 pending submissions, 0 test rows,
  1 open report (`res-1`, unchanged). No data edits.
- Backlog unchanged: 8 never-verified candidates (`cand-expand-033`–`040`),
  14 no-phone rows (13 with websites), `res-31`/`res-83` duplicate decision
  pending, `res-tech-6` still 502 (likely offline). No invented data.

## Lighthouse (mobile, 3-run median)

`/` 1.00 / 1600ms / 50ms / 0 · `/directory/` 0.92 / 1700ms / 310ms / 0.003 ·
`/operations/` 0.99 / 900ms / 100ms / 0 · `/jobs-training/` 0.99 / 900ms / 110ms / 0.001. All within budget; `/directory/` remains the only watch (SSR pagination, within budget).

## Blockers / recommendations

1. Push still gated by the cron approval gate (`approvals.cron_mode`); local
   `main` remains ahead of `origin/main`. Production is unaffected by this
   test-only commit.
2. Human-push `main` so CI/Dependabot run.
3. Data hygiene remains human: the 8 candidates, 14 no-phone rows, the
   `res-31`/`res-83` merge decision, and the `res-1` report review.
4. Optional `TURNSTILE_SECRET`; optional `CRM_OPPORTUNITIES_URL` + Access tokens
   if the CRM feed should replace/add to the Workforce Hub.
5. `/directory/` SSR pagination watch only.

**Retired:** the `/reports/` reporter-email exposure finding (section 11) —
redaction is implemented and covered by tests; no action needed.