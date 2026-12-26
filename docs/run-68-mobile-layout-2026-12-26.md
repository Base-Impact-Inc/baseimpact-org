# Run 68 — mobile layout fixes: scoped responsive grids + border-box; deployed

**Date:** 2026-12-26 · **Scope:** mobile overflow on `/jobs/resources/` and `/jobs/signup/`; legacy stylesheet · **Deploy:** yes

## What changed

- **`public/assets/css/style.css`** (legacy job pages):
  - Added the standard `*, *::before, *::after { box-sizing: border-box }` reset.
    The page loads this stylesheet instead of the main `global.css`, and its
    `w-full` inputs with horizontal padding were using `content-box`, so each
    input overflowed its 358px container by ~34px.
  - Removed the base `.md\:grid-cols-2` and `.lg\:grid-cols-3` rules that applied
    at every viewport width; both remain inside their `@media (min-width: 768px)`
    and `(min-width: 1024px)` blocks. `/jobs/resources/` was rendering three
    ~103px columns at 390px, squeezing its list items and causing ~31px of
    horizontal overflow.
- **`tests/mobile-layout.spec.mjs`** (new): 3 tests at a 390×844 viewport that
  fail if `/jobs/resources/` is not a single column / overflows, if any visible
  form control on `/jobs/signup/` leaves the viewport, or if the responsive grid
  utilities apply below their breakpoint.
- **`package.json`**: added `test:mobile` and included it in `test:all`.
- **`docs/run-68-mobile-layout-2026-12-26.md`** (this file) + a `CHANGE-LOG.md` entry.

No data, D1, Worker config, dependency, or route change. The deploy uploaded only
`/assets/css/style.css` (1 new/modified static asset; 156 already uploaded).

## Verification (real runs)

**Local `npm run test:all`: 94 passed, 0 failed, exit 0** (smoke 40, mobile 3,
a11y 20, directory 15, intake 2, links 9, operations 5). Build passes.

**Production full suite after deploy — `BASE_URL=https://baseimpact.org npm run test:all`**
**100 passed, 0 failed, 0 skipped, exit 0** (smoke 46, mobile 3, a11y 20, directory
15, intake 2, links 9, operations 5).

**Live at 390px (mobile viewport)**

- `/jobs/resources/`: grid is one track; `scrollWidth` 390 = `innerWidth`; 0 overflow
  (was 3 columns, 421px).
- `/jobs/signup/`: all visible form controls within 390px; page `scrollWidth` 390
  (was 408px).
- Full sitemap scan: **70/70 URLs, 0 horizontal-overflow offenders** (was 2:
  `/jobs/resources/` and `/jobs/signup/`).
- Live CSS (cache-busted): base grid rules absent, media-query rules present,
  `box-sizing: border-box` present.
- Mobile Lighthouse, 3-run median: `/jobs/resources/` **0.99 / 900ms / 100ms TBT / 0 CLS**;
  `/jobs/signup/` **0.98 / 900ms / 160ms / 0**; `/directory/` **0.93 / 1700ms / 300ms / 0.001**
  (known SSR-pagination watch, within budget).
- `/api/stats`: 229/14/24-7/database. Remote D1: 229 resources, 0 pending help,
  0 pending submissions, 0 test rows, 1 open report (`res-1`, unchanged). No data edits.
- `npm audit`: 0 vulnerabilities. `npm run check:link-patch`: PASS (28 assignments,
  0 broken slots). Duplicate guard: 1 known group (`res-31`/`res-83`), still
  awaiting human confirmation.
- Headers/redirects/sitemap: links suite 9/9 and production suite green; the deploy
  touched only the stylesheet, so headers/redirects/sitemap are unchanged.

**Deploy:** Worker `7f00d856-8684-4e8e-91db-60bc3d5276f6` (previous run-67
`76680bd0-b00a-480b-8adb-1820ab3a1175`), via `npm run deploy` (build + `cf deploy`).

## Git/blocker

- Commit `a262684` on `fix/mobile-layout-and-box-sizing`, ff-merged to local `main`
  (124 commits ahead of `origin/main`). This run record is a follow-up docs commit.
- **Push is blocked by the cron approval gate** (no user present to approve a write
  to the default branch); not retried by another route. Production already carries
  and verifies the fix. The user should push `main` when able, then check
  Actions/Dependabot.

## Recommendations

1. Human-push `main` so CI/Dependabot run; the local branch is ahead but the
   production deploy is already live.
2. Manually sync the protected `AGENTS.md` (still lists retired `*-mobile` IDs).
3. Data hygiene remains human: 8 candidates, 14 no-phone rows (13 with websites),
   open report `res-1`, and the `res-31`/`res-83` duplicate decision. No invented data.
4. Optional `TURNSTILE_SECRET` and optional `CRM_OPPORTUNITIES_URL` + Access tokens.
5. `/directory/` SSR pagination watch only (0.93 / 1700 / 300 / 0.001; within budget).

## Previous tasks

Still helpful — human push/Dependabot, `AGENTS.md` sync, data-hygiene worksheet,
`res-1`/duplicate review, Turnstile/CRM options, directory SSR pagination.
Retired — the `/jobs/resources/` 3-column mobile overflow and the `/jobs/signup/`
input overflow (both fixed and regression-tested), and the "legacy stylesheet lacks
border-box" gap.