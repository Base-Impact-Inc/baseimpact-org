# Run 61 — audit tool accuracy (public-DNS fallback, TLS cert class); refresh; no deploy — 2026-12-26

**What this run did**

- Improved `scripts/audit-resource-links.py`: when the local resolver fails with
  NXDOMAIN or a temporary DNS failure, retry through 1.1.1.1/8.8.8.8 and connect
  to the public IP while keeping the original hostname for SNI/certificate
  verification. Added a distinct `cert` classification for TLS hostname/CN
  mismatches (check the host, not reachability) and documented both behaviors.
  This is a read-only audit tool; it does not touch the site or D1.
- Re-ran the production and local link audits and regenerated
  `docs/resource-link-audit.csv` (the committed CSV was stale at 669 slots; this
  refresh has 672).
- Re-ran the full local and production suites, the built-preview link tests,
  mobile Lighthouse, `/api/stats`, the review queue, the CRM feed, and
  headers/redirects/sitemap.
- No production D1 writes, no code/content deploy. The live Worker remains the
  run-57 build (`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`).

**Verification (real runs)**

- Local `npm run test:all`: **89 passed, 6 skipped, 0 failed**, exit 0 — smoke
  40 + 6 production-only skips, a11y 18, directory 15, intake 2, links 9,
  operations 5.
- Production `npm run test:prod` (`BASE_URL=https://baseimpact.org`): **95 passed,
  0 failed, 0 skipped**, exit 0 — smoke 46, a11y 18, directory 15, intake 2,
  links 9, operations 5.
- `npm run test:links` (built preview): **9/9** passed, including the sitemap
  internal-link sweep.
- Headers/redirects/sitemap: HSTS, CSP report-only, `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy` and `Permissions-Policy`
  present on `/`, `/directory/`, `/technology-access/`; `/jobs/` →
  `/jobs-training/`, `/lifeline/` → `/id-and-phone/`, `/search/` →
  `/directory`, `/sitemap.xml` → `/sitemap-index.xml` (301). The 70-URL sitemap
  sweep from run 60 remains clean.
- `/api/stats`: **229 resources / 14 service types / 24-7 / `database`**.
- Review script: **0** pending help, **0** pending provider submissions, 8
  never-verified candidates, 14 no-phone rows (13 with a website), 1 open report
  (`res-1`), 0 test rows, 1 duplicate group (`res-31`/`res-83`). Unchanged.
- CRM: Workforce Hub `/api/live-jobs` — **110 jobs, 0 trainings, 110 unique IDs,
  0 missing** title/organizationName/applyUrl/paySummary, 0 sample/date-less
  listings, `fetchedAt` 2026-12-26T11:46:23.919Z. Live `/jobs-training/` shows
  110 open roles, updated 11:46. `/workforce/` and `/find-work/` 200 with the
  expected CTAs.
- Mobile Lighthouse (3 runs, median): `/` **0.99 / 1600ms / 70ms / 0**;
  `/directory/` **0.94 / 1700ms / 270ms / 0.001**; `/operations/` **0.97 /
  1900ms / 110ms / 0**; `/jobs-training/` **0.99 / 900ms / 100ms / 0**. All
  within budget (0.85 / 3500 / 900 / 0.05). `/directory/` improved from
  0.92/320 in run 60; it is still the only page below the 1.00 aspiration.

**Link audit (production D1, read-only)**

- 672 slots / 402 unique URLs — **445 ok, 184 blocked (403/429 bot walls),
  26 broken (12 unique URLs), 13 other-http, 3 error, 1 cert**.
- The 12 broken URLs are exactly the run-58 + run-59 production patch set:
  `apd.myflorida.com/customers/services/` (cand-expand-012 website),
  `apd.myflorida.com/services/apply.htm` (res-apd-1 service/source),
  `floridajobs.org/job-seekers`, `loveincbrevard.com/need-help`,
  `titusville.com/.../Food-Pantries-List-North-Brevard-as-of-Oct-2024` (6 slots),
  `www.christianservicecenter.org/downtownorlando`,
  `www.elcbrevard.org/p/103/resource-referral`,
  `www.everyoneon.org/get-connected`,
  `www.gracebrevard.org/grace-pantry` (3 slots), `www.hud.gov/renting`,
  `www.riverrunchristian.com/find-help` (3 slots),
  `www.t-mobile.com/brand/project-10million` (3 slots).
- `res-mil-2` `source_url` is now **OK 200** (the corrected audit confirms it;
  its earlier 404 was transient/soft).
- The CSV refresh also reclassified 208 common rows, mostly findhelp 429→403
  (bot-wall snapshot noise) and ok↔blocked bot-wall fluctuations. The broken set
  is the same 12 URLs; `res-mil-2` moved 404→200.
- Three data-entry corrections are now unambiguous:
  - `res-job-2` uses `goodwillcf.org`, which has **no public A record**
    (NXDOMAIN). The listing is Goodwill Industries of Central Florida; the
    correct host is `goodwillcfl.org` (e.g. `/services`, 200; job board
    `jobs.goodwillcfl.org`). Replace all three `goodwillcf.org` slots.
  - `res-tech-1` `service_url` is `www.internetessentials.com/apply`, which
    fails TLS hostname verification (Comcast cert is for the apex). The current
    entry is the Xfinity page; use the Xfinity URL or the apex without `www`.
  - `res-57` (`princeofpeaceormond.com`) is **OK 200** via the public-DNS
    fallback — the sandbox resolver, not the site, was failing.

**Local audit (read-only)**

- 672 slots — **469 ok, 182 blocked, 4 broken, 13 other-http, 3 error, 1 cert**.
- The 4 broken slots are all `apd.myflorida.com/pathways-to-services/apply-for-services`
  (res-apd-1 service/source, cand-expand-012 website). This is the known APD
  315-byte block page/rate limit documented in run 59, not a dead link: the
  URL returned 200 when repaired and APD is returning 404 block pages under
  load. Re-run the local audit after a pause; do not patch these as broken.

**Blockers**

- Human must apply the run-58 + run-59 production D1 patch (26 slots / 12 URLs)
  through the normal data-entry/review path; production was not modified. After
  applying, re-run `python3 scripts/audit-resource-links.py
  docs/resource-link-audit.csv` and expect 0 broken (retry APD if rate-limited).
- Human must push `main` so Actions/Dependabot run; the cron push gate blocked
  the last push. Local `main` is ahead of `origin/main`.
- Data hygiene stays human: 8 candidates, 14 no-phone rows, `res-1`, and the
  `res-31`/`res-83` duplicate decision. Use the review queue/211 CLI; do not
  invent data.

**Recommendations**

1. Apply the run-58 + run-59 production patch, then re-run the corrected remote
   audit; expect 0 broken.
2. Push `main`; check GitHub Dependabot alerts after the push.
3. Correct `res-job-2` to `goodwillcfl.org` and `res-tech-1` to the Xfinity/apex
   URL through data entry, then re-audit; both should leave the error/cert lists.
4. Re-run the local audit after a pause to confirm the 4 APD 404s clear; they
   are the documented block page, not new breakage.
5. Directory SSR pagination remains the performance watch item (TBT 270ms,
   0.94); consider server-side/incremental rendering if it stays above ~400ms.
6. Data hygiene, Turnstile and CRM options are unchanged (see run 60).

**Previous tasks:** still helpful — human push/Dependabot, production link patch,
`res-job-2`/`res-tech-1` corrections, data-hygiene worksheet, report #1,
Turnstile/CRM options, directory SSR pagination, `/jobs/index.astro` dead-code
decision. Retired — run 60's "6 DNS/TLS errors" framing (now 3 error + 1 cert;
`res-57` confirmed OK), the idea that the local APD 404s were new breakage
(known APD block page), and the stale 669-row audit CSV (refreshed to 672).