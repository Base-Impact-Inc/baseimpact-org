# Production link-patch checklist — 2026-12-26

**Status: APPLIED 2026-12-26.** All 28 assignments were written to production
D1 through `docs/production-link-patch-2026-12-26.sql` (12 statements, 14 rows
written, bookmark `00000ce6-00000006-0000514d-b3498950bbaa9aee00079760c71a4609`).
Post-patch link audit: **0 broken / 672 slots** (476 ok, 183 blocked 403 bot
walls, 13 Facebook 400s confirmed live in a real browser). The coverage guard
reports **PASS**. Follow-up corrections for `res-job-2` and `res-tech-1` are in
`docs/production-link-patch-2026-12-26-followup.sql` (2 rows, applied in the
same run). See `docs/run-65-recurring-verification-2026-12-26.md`.

If you use `wrangler` instead of normal data entry, do not wrap the statements in `BEGIN`/`COMMIT` (wrangler rejects explicit transactions). One statement per
row is intentional so a partial apply is easy to see.

## Updates (28 assignments across 14 listings)

| Listing ID          | Field         | Old URL (broken / blocked)                                                                        | New URL                                                                                               | Note                                                           |
| ------------------- | ------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `res-12`            | `service_url` | `https://titusville.com/DocumentCenter/View/4732/Food-Pantries-List-North-Brevard-as-of-Oct-2024` | `https://titusville.com/DocumentCenter/View/6092/Food-Pantries-List-North-Brevard-as-of-October-2025` | 2025 list replaces the Oct-2024 file                           |
| `res-12`            | `source_url`  | same old Titusville 4732 URL                                                                      | same 6092 URL                                                                                         | same replacement                                               |
| `res-13`            | `service_url` | same old Titusville 4732 URL                                                                      | same 6092 URL                                                                                         | 2025 list                                                      |
| `res-13`            | `source_url`  | same old Titusville 4732 URL                                                                      | same 6092 URL                                                                                         | same replacement                                               |
| `res-18`            | `service_url` | same old Titusville 4732 URL                                                                      | same 6092 URL                                                                                         | 2025 list                                                      |
| `res-18`            | `source_url`  | same old Titusville 4732 URL                                                                      | same 6092 URL                                                                                         | same replacement                                               |
| `res-58`            | `service_url` | `https://www.christianservicecenter.org/downtownorlando`                                          | `https://www.christianservicecenter.org/`                                                             | landing page                                                   |
| `res-58`            | `source_url`  | same old `/downtownorlando`                                                                       | `https://www.christianservicecenter.org/`                                                             | same replacement                                               |
| `res-99`            | `website`     | `https://www.riverrunchristian.com/find-help`                                                     | `https://www.riverrunchristian.com/findhelp`                                                          | no hyphen                                                      |
| `res-99`            | `service_url` | same old `/find-help`                                                                             | `https://www.riverrunchristian.com/findhelp`                                                          | same replacement                                               |
| `res-99`            | `source_url`  | same old `/find-help`                                                                             | `https://www.riverrunchristian.com/findhelp`                                                          | same replacement                                               |
| `res-gas-brev-3`    | `service_url` | `https://loveincbrevard.com/need-help`                                                            | `https://loveincbrevard.com/work/`                                                                    | apply/work page                                                |
| `res-gas-brev-3`    | `source_url`  | same old `/need-help`                                                                             | `https://loveincbrevard.com/work/`                                                                    | same replacement                                               |
| `res-job-1`         | `service_url` | `https://floridajobs.org/job-seekers`                                                             | `https://www.employflorida.com/vosnet/guest.aspx?guesttype=IND&whereto=JOBSEEKER&plang=E`             | FloridaJOBS now redirects to EmployFlorida                     |
| `res-nat-4`         | `service_url` | `https://www.hud.gov/renting`                                                                     | `https://www.hud.gov/topics/rental_assistance`                                                        | current HUD topic page                                         |
| `res-tech-2`        | `website`     | `https://www.t-mobile.com/brand/project-10million`                                                | `https://www.t-mobile.com/brand/project-10-million`                                                   | hyphenated slug                                                |
| `res-tech-2`        | `service_url` | same old `/project-10million`                                                                     | `https://www.t-mobile.com/brand/project-10-million`                                                   | same replacement                                               |
| `res-tech-2`        | `source_url`  | same old `/project-10million`                                                                     | `https://www.t-mobile.com/brand/project-10-million`                                                   | same replacement                                               |
| `res-tech-4`        | `service_url` | `https://www.everyoneon.org/get-connected`                                                        | `https://www.everyoneon.org/programs`                                                                 | programs page                                                  |
| `res-apd-1`         | `service_url` | `https://apd.myflorida.com/services/apply.htm`                                                    | `https://apd.myflorida.com/pathways-to-services/apply-for-services`                                   | current APD apply path                                         |
| `res-apd-1`         | `source_url`  | same old `/services/apply.htm`                                                                    | `https://apd.myflorida.com/pathways-to-services/apply-for-services`                                   | same replacement                                               |
| `cand-expand-012`   | `website`     | `https://apd.myflorida.com/customers/services/`                                                   | `https://apd.myflorida.com/pathways-to-services/apply-for-services`                                   | current APD services path                                      |
| `res-88`            | `website`     | `https://www.gracebrevard.org/grace-pantry`                                                       | `https://gracebrevard.org/ministries/grace-pantry`                                                    | canonical Grace pantry page                                    |
| `res-88`            | `service_url` | same old `/grace-pantry`                                                                          | `https://gracebrevard.org/ministries/grace-pantry`                                                    | same replacement                                               |
| `res-88`            | `source_url`  | same old `/grace-pantry`                                                                          | `https://gracebrevard.org/ministries/grace-pantry`                                                    | same replacement                                               |
| `cand-findhelp-022` | `website`     | `https://www.elcbrevard.org/p/103/resource-referral`                                              | `https://elcbrevard.org/about/parents/resource-and-referral/`                                         | 404; coalition CCR&R page                                      |
| `cand-findhelp-022` | `service_url` | 403 bot wall (not a 404)                                                                          | `https://elcbrevard.org/about/parents/resource-and-referral/`                                         | intentional replacement; clears double-encoded findhelp params |
| `cand-findhelp-022` | `source_url`  | 403 bot wall (not a 404)                                                                          | `https://elcbrevard.org/about/parents/resource-and-referral/`                                         | same replacement                                               |

## Follow-up (run-65, 2026-12-26)

Two rows were still wrong after the patch above and are fixed in
`docs/production-link-patch-2026-12-26-followup.sql` (2 rows, applied):

| Listing ID   | Field                   | Old value                                                | New value                                                                                         | Why                                                                                                                                                                       |
| ------------ | ----------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `res-job-2`  | `website`, `source_url` | `https://goodwillcf.org/`                                | `https://www.goodwillcfl.org/`                                                                    | `goodwillcf.org` is NXDOMAIN; the organization's canonical domain is `goodwillcfl.org` (200)                                                                              |
| `res-job-2`  | `service_url`           | `https://goodwillcf.org/work-with-us/job-opportunities/` | `https://www.paycomonline.net/v4/ats/web.php/portal/32E954E2CDA35AB3EDFED87C404E3A85/career-page` | The job-opportunities path 404s on the new domain; openings are posted on the organization's Paycom career portal (200, lands on the career page)                         |
| `res-tech-1` | `service_url`           | `https://www.internetessentials.com/apply`               | `https://internetessentials.com/apply`                                                            | The `www` host has no `www` SAN in its certificate, so browsers throw a cert error; the apex host serves the same page with a valid certificate (403 to bots, not broken) |

## After applying

1. Re-run the production link audit:
   `python3 scripts/audit-resource-links.py docs/resource-link-audit.csv`
2. Re-run the coverage guard:
   `npm run check:link-patch`
3. Expect **0 broken** and a PASS. APD may rate-limit automated requests; a
   transient 315-byte 404 block page is not a dead link — retry after a pause.
4. Spot-check the new URLs in a browser with a normal UA before publishing the
   patch. The Titusville 6092 and Grace pantry pages were HTTP-verified in
   runs 58–59; APD and a few others are intermittently rate-limited.

## Data-entry notes

- Do not add a listing for `cand-findhelp-022` twice. It is a candidate that
  clears the old double-encoded `%2526` / `%2528` parameters; the new coalition
  page is the actual service the row describes.
- If the normal data-entry UI rejects a URL that the browser accepts (trailing
  slash, query string, hyphen), prefer the browser-confirmed URL and note the
  discrepancy in the review/change log.
- This checklist does not authorize a direct production D1 edit. Use the normal
  review/approval path so the change is auditable.
