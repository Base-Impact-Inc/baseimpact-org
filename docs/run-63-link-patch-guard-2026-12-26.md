# Run 63 — consolidated production link patch + coverage guard; push still blocked — 2026-12-26

**What this run did**

- Found a real gap in the documented production patch: the run-58 SQL block
  listed `cand-findhelp-022` in its table but omitted the `UPDATE` statement,
  so applying only the run-58 + run-59 blocks would have left one published
  listing broken (its `website` still 404s).
- Added `docs/production-link-patch-2026-12-26.sql`: all 12 `UPDATE` statements
  (26 broken slots + the two blocked `cand-findhelp-022` service/source URLs),
  with the missing `cand-findhelp-022` statement included and a post-apply
  verification command.
- Added `scripts/check-production-link-patch.py`, which parses the patch and a
  link-audit CSV and fails if any slot classified `broken` is not covered.
  Added `npm run check:link-patch` and a CI step in the build job so an
  incomplete patch cannot merge silently.
- No site content, code, or D1 change. No deploy. The live Worker remains the
  run-57 build (`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`).

**Verification (real runs)**

- Local `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 —
  smoke 40 + 6 production-only skips, a11y 18, directory 15, intake 2,
  links 9, operations 5. Build passes; `git diff --check` clean.
- Link-patch guard: **PASS** on the committed audit and the new patch —
  26 broken slots, 28 assignments, 2 intentional entries for
  `cand-findhelp-022` service/source (those old URLs are 403 bot walls, not
  404s, but the patch still replaces them with the CCR&R page).
- Control: the same checker against the old run-58 block (without the
  `cand-findhelp-022` statement) **FAILS with 1 uncovered slot** —
  `cand-findhelp-022 website` — proving the guard catches the gap that existed.
- Production link audit (read-only, fresh): 672 slots / 402 unique —
  **447 ok, 182 blocked, 26 broken, 13 other-http, 3 error, 1 cert**. The
  26 broken slots are the same 12 URLs as runs 58–59. Local D1 audit remains
  **0 broken** with the run-58/run-59 patch applied locally.
- Accessibility sweep: **70/70 pages clean** (exit 0). The sweep's transient
  `/api/wishlist-vote` and `/api/wishlist-status` 500s returned **200** on
  direct curl immediately after, so they were not a persistent failure.
- Headers/redirects/sitemap intact: HSTS, CSP report-only, `X-Frame-Options:
  DENY`, `X-Content-Type-Options: nosniff`, referrer-policy, permissions-policy
  on `/`, `/directory/`, `/technology-access/`; 301s for `/jobs/`,
  `/lifeline/`, `/search/`, `/sitemap.xml`; sitemap excludes retired roots
  (links 9/9 in the built preview).
- `/api/stats`: **229 / 14 / 24-7 / `database`**. Remote D1: **229** resources
  (127 Charity Free Services, 60 Food Banks, 25 Shelters & Housing, 9 Gas &
  Transportation, 4 Showers & Hygiene, 2 Shelters, 2 Churches & Faith-Based);
  **0 pending help, 0 pending submissions, 1 open report** (`res-1`), 0 test
  rows.
- Review queue: 8 never-verified candidates (`cand-expand-033`–`040`), 14
  no-phone rows (13 with a website), 1 open report, 1 duplicate group
  (`res-31`/`res-83`). `check:data-duplicates` reports the same known group
  and recommends human confirmation before merging/retiring.
- CRM: Workforce Hub `/api/live-jobs` **110 jobs, 0 trainings, 110 unique
  IDs, 0 missing required fields**; `/jobs-training/` 200 with 110 roles and
  the expected CTAs; `/workforce/`, `/find-work/`, `/operations/` 200 with
  expected content/export controls.
- `npm audit`: **0 vulnerabilities**.

**Blockers**

- Human must apply the consolidated production patch through the normal
  data-entry/review process (the file is a reviewed reference, not an
  automatic production edit). After it, re-run the audit and the checker;
  expect **0 broken**. APD may rate-limit; retry after a pause.
- Human must push `main`; the cron push gate blocks automatic pushes. This
  run adds the patch/SQL/checker/CI files on top of the existing 116-commit
  gap.
- Data hygiene remains human: 8 candidates, 14 no-phone rows, `res-1`, and
  the `res-31`/`res-83` duplicate decision.
- Optional: `TURNSTILE_SECRET` (production has only `CONTACT_NOTIFY_TO`; the
  review-gated fallback is the documented production behavior per
  `docs/ASTRO-CLOUDFLARE-SPEC.md` §6b), and optionally
  `CRM_OPPORTUNITIES_URL` + Access tokens instead of the Workforce Hub.

**Recommendations**

1. Apply `docs/production-link-patch-2026-12-26.sql` through normal data
   entry, then re-run the audit and
   `npm run check:link-patch`; expect 0 broken and a PASS.
2. Push `main` so CI/Dependabot run; check the alerts it reports. The push
   gate blocks automated pushes from cron.
3. Enter the `res-job-2` → `goodwillcfl.org` and `res-tech-1` → Xfinity/apex
   corrections (DNS/TLS data-entry rows, not 404s), then re-audit.
4. Re-run the local APD audit after a pause; the local 0-broken result
   includes APD's rate-limit window, so a transient 404 is not new breakage.
5. Directory SSR pagination remains the performance watch item (TBT 390ms
   this run vs a 900ms budget); optimize only if it stays above ~400ms
   across runs.
6. Data hygiene / Turnstile / CRM options unchanged from run 62.

**Previous tasks:** still helpful — human push/Dependabot, the production
12-URL patch (now consolidated and guarded), `res-job-2`/`res-tech-1`
corrections, the data-hygiene worksheet, Turnstile/CRM options, and directory
SSR pagination. Retired — the idea that the run-58 SQL block was complete
(it omitted `cand-findhelp-022`), and the transient wishlist API 500s in the
a11y sweep (both returned 200 on direct curl). The old separate run-58/run-59
SQL blocks are superseded by the consolidated file.