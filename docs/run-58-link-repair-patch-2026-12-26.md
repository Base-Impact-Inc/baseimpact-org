# Run 58 — verified link repairs prepared (local D1 only); production data untouched — 2026-12-26

**What this run did**

- Re-ran the full production verification suite and the recurring checks (headers,
  redirects, sitemap, `/api/stats`, D1 counts, the Workforce Hub feed, mobile
  Lighthouse, `npm audit`).
- Re-audited published resource links against production D1: **21 broken 404
  slots across 12 listings and 10 URLs**. A further 52 rows returned HTTP 403
  (bot/firewall challenges), which is not evidence of a dead link.
- Researched and HTTP-verified replacements for 9 of the 10 dead URLs, then applied
  the resulting **20-slot patch to the local D1 only** and re-queried it to confirm
  the writes. **Production D1 was not modified** — a remote read still shows the old
  URLs on `res-99`, `res-tech-2` and `cand-findhelp-022`.
- No code/content deploy. The live Worker remains the run-57 build
  (`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`).

**Verification (real runs)**

- Build passes. Full production suite: **95 passed, 0 failed, 0 skipped**
  (smoke 46, a11y 18, directory 15, intake 2, links 9, operations 5).
- Headers intact (HSTS, CSP report-only, `X-Frame-Options: DENY`, referrer-policy,
  permissions-policy) on `/`, `/directory/`, `/technology-access/`, `/find-work/`,
  `/trade/`. Redirects: `/jobs/` → `/jobs-training/`, `/lifeline/` →
  `/id-and-phone/`, `/search/` → `/directory`. Sitemap index and `sitemap-0.xml`
  resolve; retired roots stay excluded (links test).
- `/api/stats`: **229 resources / 14 service types / 24-7 / `database`**.
  Remote D1: **229 resources, 0 pending help, 0 pending submissions, 1 open report
  (`res-1`), 0 real test rows**. (Two `%test%` hits are "TB testing" and "test
  items" — substring false positives, not test rows. The review script's 8
  never-verified candidates and 14 no-phone rows are unchanged.)
- Workforce Hub feed (`https://baseimpact.ai.studio/api/live-jobs`): HTTP 200,
  **110 jobs, 110 unique IDs, 0 missing title/organization/apply URL/pay summary**.
  Six title+organization groups (15 rows) look repeated, but they are distinct
  requisitions — different governmentjobs/SuccessFactors req IDs and, for Melbourne,
  different sites (Eau Gallie Civic Center vs Joe Davis Community Center). No
  dedupe applied; deduping would hide real postings.
- Mobile Lighthouse (3 runs, median): `/` **1.00 / 1600ms / 50ms / 0**;
  `/directory/` **0.92 / 1700ms / 300ms / 0.003** (known SSR-pagination watch);
  `/operations/` **0.97 / 1900ms / 110ms / 0**; `/jobs-training/` **0.99 / 900ms /
  110ms / 0.001**. Extra: `/find-work/` **0.99 / 900 / 110 / 0.001**,
  `/trade/` **0.99 / 900 / 120 / 0.001**, `/jobs/matches/` **0.99 / 900 / 100 / 0**,
  `/technology-access/` **0.98 / 2300 / 100 / 0**. All within budget.
- `npm audit --omit=dev`: 0 vulnerabilities.

## Link repair: verified replacements

The local patch sets these fields. Every new URL returned HTTP 200 with a browser
User-Agent and redirects followed.

| Listing | Field(s) now repaired | Old URL (404) | New URL (200) |
|---|---|---|---|
| `cand-findhelp-022` | website, service_url, source_url | `https://www.elcbrevard.org/p/103/resource-referral` | `https://elcbrevard.org/about/parents/resource-and-referral/` |
| `res-12`, `res-13`, `res-18` | service_url, source_url | `https://titusville.com/DocumentCenter/View/4732/Food-Pantries-List-North-Brevard-as-of-Oct-2024` | `https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025` |
| `res-58` | service_url, source_url | `https://www.christianservicecenter.org/downtownorlando` | `https://www.christianservicecenter.org/` |
| `res-99` | website, service_url, source_url | `https://www.riverrunchristian.com/find-help` | `https://www.riverrunchristian.com/findhelp` |
| `res-gas-brev-3` | service_url, source_url | `https://loveincbrevard.com/need-help` | `https://loveincbrevard.com/work/` |
| `res-job-1` | service_url | `https://floridajobs.org/job-seekers` | `https://www.employflorida.com/vosnet/guest.aspx?guesttype=IND&whereto=JOBSEEKER&plang=E` |
| `res-nat-4` | service_url | `https://www.hud.gov/renting` | `https://www.hud.gov/topics/rental_assistance` |
| `res-tech-2` | website, service_url, source_url | `https://www.t-mobile.com/brand/project-10million` | `https://www.t-mobile.com/brand/project-10-million` |
| `res-tech-4` | service_url | `https://www.everyoneon.org/get-connected` | `https://www.everyoneon.org/programs` |

Notes:

- `cand-findhelp-022` is a **published** listing, not just a candidate. Its old
  `service_url`/`source_url` were also double-encoded (`%2526`, `%2528`); the patch
  replaces all three fields with the coalition's CCR&R page, which is the actual
  service the row describes.
- `res-mil-2` `source_url` (the long militaryonesource.mil URL) is still 404 and is
  intentionally not patched: the card uses `service_url`
  (`cnrse.cnic.navy.mil/...`), which returns 403 to curl — a military firewall/bot
  challenge, not a 404. A replacement for the source URL still needs a human check.
- `res-12` website and `res-mil-2` website/service_url return 403 to curl
  (`holyspiritmims.com`, `cnrse.cnic.navy.mil`) — bot challenges, not dead links.
- 403 is not 404: the 52 other 403 rows (mostly 211/search and partner sites) were
  left alone.

## Production patch (reviewed, NOT applied)

Apply through the normal data-entry/review process, not by direct production D1
edit. After applying, re-run the link audit; the 20 slots above should clear and
`res-mil-2` `source_url` should remain the only open 404.

```sql
UPDATE resources
SET service_url = 'https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025',
    source_url = 'https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025'
WHERE id IN ('res-12', 'res-13', 'res-18');

UPDATE resources
SET service_url = 'https://www.christianservicecenter.org/',
    source_url = 'https://www.christianservicecenter.org/'
WHERE id = 'res-58';

UPDATE resources
SET website = 'https://www.riverrunchristian.com/findhelp',
    service_url = 'https://www.riverrunchristian.com/findhelp',
    source_url = 'https://www.riverrunchristian.com/findhelp'
WHERE id = 'res-99';

UPDATE resources
SET service_url = 'https://loveincbrevard.com/work/',
    source_url = 'https://loveincbrevard.com/work/'
WHERE id = 'res-gas-brev-3';

UPDATE resources
SET service_url = 'https://www.employflorida.com/vosnet/guest.aspx?guesttype=IND&whereto=JOBSEEKER&plang=E'
WHERE id = 'res-job-1';

UPDATE resources
SET service_url = 'https://www.hud.gov/topics/rental_assistance'
WHERE id = 'res-nat-4';

UPDATE resources
SET website = 'https://www.t-mobile.com/brand/project-10-million',
    service_url = 'https://www.t-mobile.com/brand/project-10-million',
    source_url = 'https://www.t-mobile.com/brand/project-10-million'
WHERE id = 'res-tech-2';

UPDATE resources
SET service_url = 'https://www.everyoneon.org/programs'
WHERE id = 'res-tech-4';

UPDATE resources
SET website = 'https://elcbrevard.org/about/parents/resource-and-referral/',
    service_url = 'https://elcbrevard.org/about/parents/resource-and-referral/',
    source_url = 'https://elcbrevard.org/about/parents/resource-and-referral/'
WHERE id = 'cand-findhelp-022';
```

## Data hygiene (unchanged, read-only)

- 8 never-verified candidates: `cand-expand-033`–`040`.
- 14 rows with no phone (13 have a website): `res-113`, `res-20`, `res-22`,
  `res-24`, `res-27`, `res-31`, `res-54`, `res-70`, `res-8`, `res-findhelp-1`,
  `res-nat-6`, `res-tech-6`, `res-tech-7`, `res-tech-8`.
- 1 open resource report: `res-1` (`[other]`, since 2026-11-13, no details/email) —
  needs a reporter contact and a human decision; left untouched.

## Recommendations

1. Apply the 20-slot patch through the normal data-entry path, then re-run
   `scripts/audit-resource-links.py`; expect `res-mil-2` `source_url` to remain the
   only open 404.
2. Trace a live replacement for `res-mil-2`'s militaryonesource source URL.
3. Human-push `main` so CI/Dependabot run — the repo is still 110 commits ahead of
   `origin/main` and the cron push gate blocks automated pushes.
4. Directory SSR pagination remains the performance watch item (TBT 300ms,
   Lighthouse 0.92); consider server-side/incremental rendering if it stays above
   ~400ms TBT.
5. Optional `TURNSTILE_SECRET` for real verification instead of the review-gated
   fallback; `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted (the Workforce
   Hub `/api/live-jobs` feed is live at 110 roles).

**Previous tasks:** still helpful — human push/Dependabot, data-hygiene worksheet,
this link repair, report #1, Turnstile/CRM options, directory SSR pagination, and
the `/jobs/index.astro` dead-code decision. Retired — run 56 `/jobs/matches/` stub
(closed with an honest page), run 55 signup handler, run 54 wishlist NULL gap,
run 52 operations exports, run 51 `/operations/` shell/CLS, run 23 static Leaflet,
run 45 `/reports/` email exposure.