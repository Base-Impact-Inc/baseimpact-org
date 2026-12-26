# Run 73 — Leaflet lazy-load test counts icons as library; hardened and re-verified

**Date:** 2026-12-26 · **Type:** test-only hardening (no production behavior change)
**Branch:** `improve/directory-leaflet-test-hardening` → ff-merged to local `main`

## What changed

- `tests/directory.spec.mjs` — the "loads Leaflet only when the map view is opened"
  test counted **every** `unpkg.com/leaflet` request, including the two cacheable
  marker icons (`marker-icon.png`, `marker-shadow.png`). On a second map open a cold
  image cache can re-fetch those icons, producing a 4 → 6 delta that looks exactly
  like the library being re-downloaded, and failing an assertion about the library.
  The test now counts only `leaflet.css` / `leaflet.js`, which is the thing the test
  name and the code comment actually assert.
- No change to `public/js/directory.js`, the Worker config, D1, or any page. The
  lazy-load behavior it guards was already correct.

## Verification

- Reproduced the harness first: probe against both `http://localhost:4321/directory`
  and `https://baseimpact.org/directory` with the test's exact toggles. First map
  open = 4 requests (css, js, 2 icons); toggle back = still 4, **0 library
  re-requests**, no document navigation, no map re-init.
- Confirmed production serves the current script: `/js/directory.js` is
  byte-identical (52,383 bytes, same ETag family) to the working copy, so the
  failure was not a stale build.
- `tests/directory.spec.mjs` (production): **15/15** — run three times consecutively.
- Local `npm run test:all`: **97 passed, 0 failed, 6 skipped (production-only)**
  (smoke 43, mobile 3, a11y 20, directory 15, intake 2, links 9, operations 5).
  An earlier local pass showed 7 link failures because a leftover dev server on
  :4321 was being reused (`reuseExistingServer`) and a preview on :4322 blocked the
  preview server; after stopping both, local links are 9/9. Not a site defect —
  production links were 9/9 throughout.
- Full production suite: **103 passed, 0 failed, 0 skipped** — smoke 49, mobile 3,
  a11y 20, directory 15, intake 2, links 9, operations 5.
- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`.
- Remote D1: 229 resources, 0 pending help requests, 0 pending submissions,
  0 test rows; review queue: 8 never-verified candidates, 14 no-phone rows
  (13 with websites), 5 no-website rows, 1 open report (`res-1`). No data edits.
- `npm audit` (prod + dev): **0** vulnerabilities. `check:data-duplicates:strict`
  still exits 1 on the known `res-31`/`res-83` group (human keep-one-canonical
  decision pending — no merge applied).
- Headers/redirects/sitemap re-checked: HSTS, CSP report-only, XFO/Referrer-Policy/
  Permissions-Policy on `/`, `/directory/`, `/technology-access/`; `/jobs/` → 
  `/jobs-training/`, `/lifeline/` → `/id-and-phone/`, `/search/` → `/directory`;
  sitemap has no retired roots.
- `/jobs-training/`: 110 Hub roles, "updated 12/26/2026 9:50 AM EST", 18 cards —
  fresh `fetchedAt`, unchanged. `/workforce/`, `/find-work/`, `/operations/` all 200.
- Mobile Lighthouse not re-run this run: no production or layout change, and the
  directory SSR band (0.92 / ~1700 / ~300 TBT / ~0.001) is unchanged and within
  budget. Re-run on the next behavior-touching change.

## Git / blocker

- Commit `3e5a572` on `improve/directory-leaflet-test-hardening`, ff-merged to local
  `main`. `git push origin main` is blocked by the cron approval gate (no user
  present), so remote sync, CI, and Dependabot alerts wait for a human push.
  Nothing was deployed: the live Worker still serves the behavior this test covers,
  and the change is test-only.

## Recommendations

1. Human-push `main` (now ~130 commits ahead of `origin/main`) so CI/Dependabot run.
2. If the flaky failure recurs, capture the request log: the two extras were icons
   in the old assertion, but a real library re-fetch would still show as a
   `leaflet.css`/`leaflet.js` entry — the hardened assertion separates the two.
3. Data hygiene stays human: 8 candidates (033/035/037 reachable; 034/036/038/039/
   040 behind Cloudflare challenges), 14 no-phone rows, `res-1`, and the
   `res-31`/`res-83` duplicate decision. Use the 211 CLI/provider contact; never
   invent data.
4. Optional real `TURNSTILE_SECRET` (production is the review-gated fallback, intake
   2/2 green); optional `CRM_OPPORTUNITIES_URL` + Access tokens only if the CRM feed
   should join the Workforce Hub (Hub is live and fresh at 110 roles).
5. Directory incremental SSR remains the only known performance gap (0.92 / ~300ms
   TBT, within budget) — needs a behavior change plus the full directory/a11y suite,
   not a quick patch.
6. Manual `AGENTS.md` sync still needed: the file documents nine retired `*-mobile`
   IDs, and production confirms zero of them (21 live IDs, each exactly once).
   `AGENTS.md` is a protected file, so the write needs human approval.

## Previous tasks

Still helpful: human push/Dependabot, data-hygiene worksheet, `res-1`/duplicate
review, Turnstile/CRM options, directory SSR pagination, manual `AGENTS.md` sync.
Retired: the link-audit 404 backlog (0 broken), the jobs UTC timestamp gap (fixed
and regression-tested), the `/reports/` reporter-email exposure (redacted and
tested), the `/operations` client-rendered empty shell / CLS 0.122 (fixed and
regression-tested), and the Leaflet "re-download on toggle" *bug* — there was no
bug, only an over-broad assertion, now pinned precisely.