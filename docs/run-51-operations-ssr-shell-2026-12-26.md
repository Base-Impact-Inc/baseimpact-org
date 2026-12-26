# Run 51 — `/operations` server-rendered PIN shell (CLS 0.122 → 0.001)

**Date:** 2026-12-26 · **Source commit:** `aaee863` (`fix/operations-pin-shell-cls`, fast-forward merged to local `main`)
**Deployed:** Worker `86cc4738-3c09-4cd7-867a-e5e47c3514cf` (previous `1e6682a3-25d3-4e83-b7a2-68aa3e43d988`)

## What changed

- `src/pages/operations.astro`: the PIN setup card is now server-rendered inside `#ops-app` as the first paint, using the same markup `pinSetupHtml()` builds. The old code left `#ops-app` empty and replaced it with the form after parse, which pushed the privacy section down (Lighthouse CLS 0.122).
- `src/pages/operations.astro` (script): extracted `bindPinSetup()` and changed `render()` to reuse an existing `#pin-form` instead of replacing the shell. The submit handler is bound once (`data-bound`) and the PIN flow, unlock flow, and clear-all path are unchanged.
- `tests/operations.spec.mjs`: three new tests — the initial HTML carries the static card and the form works from the first paint (sets a PIN and reaches `#checkin-form`); an invalid PIN shows the message without leaving the shell; and with JavaScript disabled the inert shell is hidden and the explanatory message shown.
- `docs/run-51-operations-ssr-shell-2026-12-26.md` (this file) + `docs/CHANGE-LOG.md`.

No data, D1, Worker config, dependency, or route changes. The only uploaded assets were `/operations/index.html` and its script chunk.

## Verification (real runs)

- `npm run build` passes.
- Local `npm run test:all`: **83 passed, 0 failed, 6 skipped** (smoke 35 with dev-server sitemap skips; a11y 18; directory 15; intake 2; links 9; operations 4 incl. the three new tests).
- Production full suite after deploy: **89 passed, 0 failed, 0 skipped** (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 4).
- Mobile Lighthouse, production `/operations/`, 3-run median: **performance 0.99, LCP 900ms, TBT 110ms, CLS 0.001** — was 0.95 / 900ms / 100ms / **0.122** (budget fail). The budget now passes.
- Production HTML check: `/operations/` contains the static first-paint card and `#pin-form`; the functional test confirms the form is bound and works (the script chunk is minified, so the function name is not greppable there).
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`. D1 remote: 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 8 never-verified, 14 no-phone, 1 open report. No data edits.
- Headers/redirects/sitemap unchanged and good: HSTS, CSP report-only, XFO/DENY, RP/PP on `/`, `/directory/`, `/technology-access/`; `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory` (301); sitemap 70 URLs all 200, retired roots absent.
- `/jobs-training/`: 110 open roles from the Workforce Hub, 18 rendered ("Showing 18 of 110"); `/workforce/` and `/find-work/` 200. `CRM_OPPORTUNITIES_URL` unset.
- `/operations` export/import round trip still passes (the new tests use a clean context and do not alter the existing one).
- `npm audit --omit=dev`: 0.

## Git / blocker

- Committed as `aaee863` on `fix/operations-pin-shell-cls`, fast-forward merged to local `main`. `git push origin main` is blocked by the cron approval gate (no user present), so the remote sync and any CI/Dependabot run wait for a human. Production already carries and verifies the change.

## Recommendations

1. Human-push `main` so Actions/Dependabot run (unchanged blocker).
2. `/operations/` CLS is fixed and regression-tested; keep the no-JS fallback and the SSR shell if the page is edited further.
3. Data hygiene is unchanged and still a human task: 8 never-verified candidates, 14 no-phone rows (13 with websites), open report `res-1` — verify via the 211 CLI/official sites, no invented data; `res-tech-6` (502) and the `res-findhelp-1` bot-challenge false alarm as before.
4. Wishlist stock counts (19 `available: null`) or confirm the inventory is intentionally unstocked.
5. `TURNSTILE_SECRET` is still unset in production; the review-gated fallback is the live behavior (intake 2/2).
6. Directory SSR pagination remains on watch (TBT 290ms, Lighthouse 0.93); not worth a risky render rewrite at this band.
7. `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted instead of the Workforce Hub.

## Previous tasks

Still helpful — human push/Dependabot, the data-hygiene worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory SSR pagination (watch). Retired — the `/operations/` client-rendered empty shell that caused CLS 0.122 (now server-rendered and regression-tested); the earlier "operations CLS 0.122" recommendation (superseded by this run).