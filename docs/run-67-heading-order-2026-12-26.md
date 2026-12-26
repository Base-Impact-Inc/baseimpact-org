# Run 67 — `/jobs/resources/` heading-order fix (h1 → h3) and a11y coverage; deployed

**Date:** 2026-12-26 · **Scope:** `/jobs/resources/` semantics + a11y regression coverage · **Deploy:** yes

## What changed

- **`src/pages/jobs/resources.astro`** — the three section titles (`Training & Skills`,
  `Job Boards`, `Support Services`) were `h3` directly under the page `h1`, skipping `h2`.
  They are now `h2`. The visible markup/classes are unchanged (`text-xl font-bold mb-4`),
  so layout is identical; only the semantic outline is correct. The ampersand is written
  as `&amp;` in the source (renders as `&`).
- **`tests/a11y.spec.mjs`**:
  - `/jobs/resources/` added to the WCAG 2.1 AA page sweep (axe).
  - New regression test `job resources heading order is sequential (h1 then h2s)` that fails
    if any heading level skips, so this cannot regress silently.
- **`docs/run-67-heading-order-2026-12-26.md`** (this file) + a `CHANGE-LOG.md` entry.

No data, D1, Worker config, dependency, or route change. Only `/jobs/resources/index.html`
re-uploaded on deploy.

## Verification (real runs)

**Local `npm run test:all`: 91 passed, 6 skipped, 0 failed, exit 0**
(smoke 40, a11y 20, directory 15, intake 2, links 9, operations 5; the 6 skips are
production-only tests on the local server).

**Production full suite after deploy — `BASE_URL=https://baseimpact.org npm run test:all`**
**97 passed, 0 failed, 0 skipped, exit 0** (smoke 46, a11y 20, directory 15, intake 2,
links 9, operations 5). Build passes.

**Live `/jobs/resources/` (cache-busted)**

- axe: **0 violations** (was 1 `heading-order`, moderate).
- Headings: `H1 Job Search Resources` → `H2 Training & Skills` → `H2 Job Boards` →
  `H2 Support Services` — no skips.
- Copy intact: all three section labels still render, page 200.
- Mobile Lighthouse, 3-run median: **performance 1.00, LCP 900ms, TBT 90ms, CLS 0** — within budget.

**Site/data checks**

- `/api/stats`: 229 / 14 / 24-7 / `database`.
- Remote D1: 229 resources, 0 pending help, 0 pending submissions, 0 test rows,
  1 open report (`res-1`, unchanged). No production data edited.
- Sitemap 70 URLs, all live 200; headers/redirects intact (HSTS, CSP report-only,
  XFO DENY, nosniff, RP/PP on `/`, `/directory/`, `/technology-access/`, plus
  `/api/stats`, `/jobs-training/`, `/operations/`); 301s for `/jobs/`, `/lifeline/`, `/search/`.
- `npm audit` 0 (prod + dev). `npm run check:link-patch` PASS.
- Live `/jobs-training/` still 110 roles (18 shown) from the Workforce Hub.

**Deploy:** Worker `76680bd0-b00a-480b-8adb-1820ab3a1175` (previous
`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`, run 57). Only `/jobs/resources/index.html` was a new/modified asset.

**Git/blocker:** commit `d60255f` on `fix/jobs-resources-heading-order`, ff-merged to local
`main` (**122 commits ahead of `origin/main`**). `git push origin main` is blocked by the
cron approval gate (no user present to approve a default-branch write) — left for the
human. Production already carries and verifies the fix.

**Correction to run-66:** run-66's record said the live Worker was run-51
`86cc4738…`. That was stale. Live was run-57 `c46c4553…` before this deploy
(confirmed by the run-57 `Sample` badges, the jobs transit/SNAP flags, the `/operations`
Backup/restore card, and the run-56 `/jobs/matches/` honesty copy). Run 58–66 were
docs/tests/D1-patch only, so this is the next deploy after run 57.

**Recommendations:** (1) human-push `main` (122 ahead) so CI/Dependabot run; (2) manually
sync the protected `AGENTS.md` ID list; (3) data hygiene remains human — 8 candidates,
14 no-phone rows, `res-1`, and the `res-31`/`res-83` duplicate decision; (4) optional
`TURNSTILE_SECRET` (review-gated fallback is production) and optional CRM
`CRM_OPPORTUNITIES_URL`/Access tokens; (5) keep the `/directory/` SSR pagination watch
(TBT ~300ms, Lighthouse 0.93 — within budget).

**Previous tasks:** still helpful — human push/Dependabot, `AGENTS.md` sync, the
data-hygiene worksheet (`res-1`/duplicate review), Turnstile/CRM options, directory SSR
pagination. Retired — the `/jobs/resources/` heading-order violation (fixed + regression
tested) and run-66's stale "live is run-51" note (corrected here).