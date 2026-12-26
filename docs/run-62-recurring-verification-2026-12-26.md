# Run 62 — recurring verification; local link patch intact; production still needs the 12-URL patch — 2026-12-26

**What this run did**

- Re-ran the full local suite (`npm run test:all`) and the recurring read-only
  checks: headers/redirects/sitemap, `/api/stats`, remote D1 counts/categories,
  the review queue, the Workforce Hub feed, `/workforce/`, `/find-work/`,
  `/operations/`, `npm audit`, and mobile Lighthouse.
- Re-audited every resource URL against **production D1** (read-only) and against
  the **local D1** snapshot that carries the run-58/run-59 patch.
- No source, content, or D1 change. No deploy. The live Worker remains the
  run-57 build (`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`).

**Verification (real runs)**

- Local `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 —
  smoke 40 + 6 production-only skips, a11y 18, directory 15, intake 2, links 9,
  operations 5.
- The full production suite was green in run 61 (**95 passed, 0 failed, 0
  skipped**). This run used the local suite to avoid production test writes;
  production D1 still has **0 pending help, 0 pending submissions, 0 test rows**.
- Headers/redirects/sitemap intact: HSTS, CSP report-only, `X-Frame-Options:
  DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy` on `/`, `/directory/`, `/technology-access/`; 301s for
  `/jobs/` → `/jobs-training/`, `/lifeline/` → `/id-and-phone/`,
  `/search/` → `/directory`, `/sitemap.xml` → `/sitemap-index.xml`. The 9/9
  built-preview links test (including the 70-URL sitemap sweep) passes.
- `/api/stats`: **229 resources / 14 service types / 24-7 / `database`**.
  Remote D1: **229 resources**; categories 127 Charity Free Services, 60 Food
  Banks, 25 Shelters & Housing, 9 Gas & Transportation, 4 Showers & Hygiene,
  2 Shelters, 2 Churches & Faith-Based (sums to 229). 155 `our-org` + 74
  `third-party` (66 findhelp.org, 8 211brevard.org).
- Review queue: **0 pending help, 0 pending provider submissions**, 8
  never-verified candidates, 14 no-phone rows (5 non-mobile, 4 with a website,
  1 without), 1 open report (`res-1`), 0 test rows, 1 duplicate group
  (`res-31`/`res-83`).
- CRM: Workforce Hub `/api/live-jobs` — **110 jobs, 0 trainings, 110 unique
  IDs, 0 missing** title/organizationName/applyUrl/paySummary, 0
  sample/date-less listings, `fetchedAt` 2026-12-26T12:10:51Z. Live
  `/jobs-training/` 200 with 110 roles and the Workforce Hub / Find work CTAs;
  `/workforce/` and `/find-work/` 200 with the expected CTAs; `/operations/`
  200 with export controls.
- `npm audit`: **0 vulnerabilities**.
- Mobile Lighthouse (budget 0.85 / 3500ms / 900ms / 0.05): `/` **1.00 / 1600 / 50 / 0**; `/directory/` **0.90 / 1700 / 390 / 0.001**;
  `/operations/` **0.98 / 900 / 160 / 0**; `/jobs-training/` **0.99 / 900 /
  110 / 0.001**.
  All within budget. `/directory/` remains the only page below the 1.00
  aspiration; TBT moved 270 → 390ms run to run (well under the 900ms budget), so it
  is a variance/watch item, not a new failure.

**Link audit — production D1 (read-only)**

- 672 slots / 402 unique: **444 ok, 185 blocked (403 bot walls), 26 broken,
  13 other-http, 3 error, 1 cert**.
- The **26 broken slots are 12 URLs**, exactly the run-58 + run-59 patch set:
  `apd.myflorida.com/services/apply.htm`, `apd.myflorida.com/customers/services/`
  (candidate-ID row that is a published listing), `floridajobs.org/job-seekers`,
  `loveincbrevard.com/need-help`, the Titusville 2024 PDF (6 slots),
  `www.christianservicecenter.org/downtownorlando`,
  `www.elcbrevard.org/p/103/resource-referral` (candidate-ID published row),
  `www.everyoneon.org/get-connected`, `www.gracebrevard.org/grace-pantry` (3),
  `www.hud.gov/renting`, `www.riverrunchristian.com/find-help` (3),
  `www.t-mobile.com/brand/project-10million` (3).
- **Local D1 audit: 0 broken.** 672 slots / 399 unique — 473 ok, 182 blocked,
  0 broken, 13 other-http, 3 error, 1 cert. The run-58/run-59 replacements are
  intact; the only local errors are the known DNS/TLS data-entry rows below.
- Separate data-entry corrections (not 404s): `res-job-2` still uses
  `goodwillcf.org` (NXDOMAIN, 3 slots) → `goodwillcfl.org`;
  `res-tech-1` `service_url` is `www.internetessentials.com/apply`, which fails
  TLS hostname verification (Comcast cert is apex-only) → use the Xfinity page
  or the apex without `www`.

**Blockers**

- Human must apply the run-58 + run-59 patch to **production D1** (12 URLs /
  26 slots) through normal data entry; production is untouched. After it, re-run
  the production audit and expect 0 broken (retry APD if the rate limit returns).
- Human must push `main`; 116 commits are ahead of `origin/main`, and the cron
  push gate blocks automatic pushes. Actions/Dependabot have not run.
- Data hygiene remains human: 8 never-verified candidates, 5 non-mobile rows
  with no phone (4 with a website), `res-1`, and the `res-31`/`res-83` duplicate.
- Optional: set `TURNSTILE_SECRET` (production has only `CONTACT_NOTIFY_TO`; the
  review-gated fallback is the documented production behavior per
  `docs/ASTRO-CLOUDFLARE-SPEC.md` §6b), and optionally configure
  `CRM_OPPORTUNITIES_URL` + Access tokens if the CRM feed is wanted instead of
  the Workforce Hub.

**Recommendations**

1. Apply the production 12-URL patch, then re-run
   `python3 scripts/audit-resource-links.py docs/resource-link-audit.csv` and
   expect 0 broken (retry APD after a pause if it rate-limits).
2. Push `main` and let Actions/Dependabot run; check the alerts it reports.
3. Enter the `res-job-2` → `goodwillcfl.org` and `res-tech-1` → Xfinity/apex
   corrections, then re-audit.
4. Re-run the local APD audit after a pause; the local 0-broken result includes
   APD's rate-limit window, so a transient 404 does not mean a dead link.
5. Directory SSR pagination remains the performance watch item (TBT 390ms this
   run, 900ms budget); optimize only if it stays above ~400ms across runs.
6. Data hygiene / Turnstile / CRM options unchanged from run 61.

**Previous tasks:** still helpful — human push/Dependabot, the production 12-URL
patch, `res-job-2`/`res-tech-1` corrections, the data-hygiene worksheet,
Turnstile/CRM options, and directory SSR pagination. Retired — the idea that the
local APD 404s were new breakage (the local patch is 0 broken; APD rate limits
are transient), and the stale 669-row CSV (refreshed in run 61).