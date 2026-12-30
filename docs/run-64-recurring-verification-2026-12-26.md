# Run 64 — recurring verification; production patch still pending, push still blocked — 2026-12-26

**What this run did**

- Re-ran the full local suite and the production checks without changing site
  content or D1 data.
- Added a human-readable application checklist for the consolidated production
  link patch (`docs/production-link-patch-checklist-2026-12-26.md`): all 28
  assignments across 14 listings, old vs new URLs, data-entry notes, and the
  post-apply audit/guard commands. The SQL file remains authoritative.
- Confirmed the production patch is **still not applied**: production D1 still
  returns the old broken URLs for `res-12/13/18` (Titusville 4732),
  `res-58`, `res-99`, `res-gas-brev-3`, `res-job-1`, `res-nat-4`, `res-tech-2`,
  `res-tech-4`, `res-apd-1`, `cand-expand-012`, `res-88`, and
  `cand-findhelp-022`.
- Confirmed the cron push gate still blocks `git push origin main`; the merge
  stays local and the user must push.

**Verification (real runs)**

- Local `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 —
  smoke 40 + 6 production-only skips, a11y 18, directory 15, intake 2,
  links 9, operations 5. Build passes; working tree clean.
- Link-patch guard: **PASS** — 26 broken slots, 28 patch assignments, 2
  intentional `cand-findhelp-022` service/source entries (old URLs are 403 bot
  walls, but the patch still replaces them with the CCR&R page).
- Fresh production link audit (read-only, run 63 baseline): 672 slots /
  402 unique — **447 ok, 182 blocked, 26 broken, 13 other-http, 3 error,
  1 cert**. The 26 broken slots are the same 12 URLs; production D1 reads
  confirm the patch is not applied yet.
- Local D1 audit remains **0 broken** with the local run-58/run-59 patch
  applied (APD rate-limit window excluded; a transient 404 is not new breakage).
- Accessibility sweep: **70/70 pages clean** (exit 0).
- Headers/redirects/sitemap intact: HSTS, CSP report-only, `X-Frame-Options:
  DENY`, `X-Content-Type-Options: nosniff`, referrer-policy, permissions-policy
  on `/`, `/directory/`, `/technology-access/`; 301s for `/jobs/`,
  `/lifeline/`, `/search/`; sitemap index and `sitemap-0.xml` serve 200 with
  70 URLs and no retired `/jobs/`, `/lifeline/`, or `/search/` roots.
- `/api/stats`: **229 / 14 / 24-7 / `database`**. Remote D1: **229** resources,
  **0 pending help**, **0 pending submissions**, **1 open report** (`res-1`),
  **0 test rows**.
- Review queue: 8 never-verified candidates (`cand-expand-033`–`040`), 14
  no-phone rows (13 with a website), 1 open report (`res-1`, no reporter
  contact), 1 duplicate group (`res-31`/`res-83`; strict check exits 1 by
  design pending human confirmation).
- CRM: Workforce Hub `/api/live-jobs` **110 jobs, 0 trainings, 110 unique IDs,
  0 missing required fields** (`id`, `title`, `organizationName`,
  `applyUrl`, `city` all present); `/jobs-training/` 200 with 110 roles and
  the expected CTAs; `/workforce/`, `/find-work/`, `/operations/` 200.
- Mobile Lighthouse (3 runs, median): `/` 0.99 / 1600ms / 80ms / 0;
  `/directory/` 0.92 / 1700ms / 310ms / 0.003 (watch, within the 0.85/3500/900/0.05
  budget); `/operations/` 0.99 / 900ms / 110ms / 0;
  `/jobs-training/` 0.99 / 900ms / 120ms / 0.001.
- `npm audit`: **0 vulnerabilities**.

**Blockers**

- Human: apply `docs/production-link-patch-2026-12-26.sql` (with the new
  checklist) through the normal data-entry/review process, then re-run the
  audit and `npm run check:link-patch`; expect 0 broken / PASS. APD may
  rate-limit; retry after a pause.
- Human: push `main` (now 118 commits ahead of `origin/main`); Actions/Dependabot
  have not run. The cron gate blocks automatic pushes.
- Human data hygiene: 8 candidates, 14 no-phone rows, `res-1`, and the
  `res-31`/`res-83` duplicate decision.
- Optional: `TURNSTILE_SECRET` (production has only `CONTACT_NOTIFY_TO`;
  review-gated fallback is documented) and optionally
  `CRM_OPPORTUNITIES_URL` + Access tokens instead of the Workforce Hub.

**Recommendations**

1. Apply `docs/production-link-patch-2026-12-26.sql` using the new checklist as
   the row-by-row guide, then re-run the audit and `npm run check:link-patch`.
2. Push `main` so CI/Dependabot run; check the alerts it reports.
3. Enter the `res-job-2` → `goodwillcfl.org` and `res-tech-1` → Xfinity/apex
   corrections (DNS/TLS data-entry rows, not 404s), then re-audit.
4. Resolve the `res-31`/`res-83` duplicate: keep one canonical row, retire or
   merge the other after confirmation.
5. Directory SSR pagination remains the performance watch item (TBT 310ms,
   Lighthouse 0.92 vs a 900ms/0.85 budget); optimize only if it stays above
   ~400ms across runs.
6. Data hygiene / Turnstile / CRM options unchanged from run 63.

**Previous tasks:** still helpful — human push/Dependabot, the production
12-URL patch (now with a checklist and coverage guard), `res-job-2`/
`res-tech-1`, the data-hygiene worksheet, Turnstile/CRM options, and directory
SSR pagination. Retired — the idea that the production patch was applied (it
is not; production D1 still has the old URLs), and any separate run-58/run-59
SQL blocks (superseded by the consolidated file).