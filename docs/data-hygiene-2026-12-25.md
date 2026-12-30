# Data-hygiene review worksheet — 2026-12-25 (read-only)

Source: production D1 (`baseimpact-verify`), read-only query. **No rows were edited,
merged, or published in this run.** Use this worksheet to work the queue; publish
through the normal review/data-entry process, not by direct D1 edits.

Current backlog: **8 never-verified candidates** (`cand-expand-033`–`040`) and
**14 rows with no phone** (13 have a website). There is **1 open resource report**
(#1, `res-1`, `[other]`, since 2026-11-13, no details/email) — it needs a reporter
contact and a human decision; it is not a test row and was left untouched.
Reach counts in sections 4–6 predate section 9; for the candidates, use section 9's
recheck (3/8 HTTP 200, 5/8 Cloudflare 403 challenges).

## 1. Never-verified candidates (`last_verified` is null)

| ID              | Name                                                                                                                | Website                                                                                                   | Mobile-only | Review note / possible duplicate                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| cand-expand-033 | Work Experience \| Brevard Achievement Center                                                                       | https://www.bacemploy.com                                                                                 | no          | No BAC row found by name search. Verify the program/contact with BAC, then publish as a distinct entry or merge into an existing BAC record.                                                                |
| cand-expand-034 | Employment Preparation \| CareerSource Brevard–Flagler–Volusia – Titusville Site                                    | https://careersourcebfv.com/contact/career-centers/titusville-career-center/                              | no          | Possible duplicate of `res-brevard-100` (CareerSource Brevard Flagler Volusia) and `res-gas-brev-4` (transportation assistance). Confirm whether a distinct Titusville location is needed; otherwise merge. |
| cand-expand-035 | Veteran Employment Programs \| Employ Florida Veterans Portal                                                       | https://www.employflorida.com/vosnet/Default.aspx                                                         | yes         | Statewide VOSNET portal, mobile-only. Verify VOSNET eligibility/scope; keep as a mobile-only entry or merge into `res-brevard-100`.                                                                         |
| cand-expand-036 | Veteran Employment Programs \| CareerSource … – Military Family Employment Advocacy Program                         | https://www.careersourcebfv.com/job-seekers/special-programs/military-family-employment-advocacy-program/ | no          | Program page of the same CareerSource organization. Possible duplicate of `res-brevard-100`; verify and merge unless it is a distinct service.                                                              |
| cand-expand-037 | Veteran Employment Programs \| U.S. Department of Veterans Affairs – VA Homeless Prevention and Employment Programs | https://www.va.gov/                                                                                       | no          | `res-37`/`res-38`/`res-39` cover Brevard veteran services. Verify the VA program page and dedupe/merge rather than publishing a near-duplicate.                                                             |
| cand-expand-038 | Job Search/Placement \| CareerSource … – The Firehouse Talent Hub – Cocoa                                           | https://careersourcebfv.com/contact/career-centers/firehouse/                                             | no          | Possible location entry under `res-brevard-100`. Verify the hub’s current contact/location; keep only if distinct.                                                                                          |
| cand-expand-039 | Job Search/Placement \| CareerSource … – Palm Bay Site                                                              | https://careersourcebfv.com/contact/career-centers/palm-bay-career-center/                                | no          | Same as 038: possible duplicate/location under `res-brevard-100`; verify and merge if not distinct.                                                                                                         |
| cand-expand-040 | Employment Preparation \| CareerSource … – Eastern Florida State College Talent Hub – Cocoa                         | https://careersourcebfv.com/contact/career-centers/efsc/                                                  | no          | No EFSC row found by name search. Verify the EFSC talent hub; publish if distinct, otherwise merge with the CareerSource entry.                                                                             |

Notes: with a browser User-Agent all eight candidate URLs return HTTP 200
(72–131 KB). Plain `curl` got 403 from some `careersourcebfv.com` pages (bot/WAF
challenge), which is not evidence the pages are dead; open them in a browser or use
the 211 CLI before deciding. A 200 is only a reachability signal, not verification —
do not mark any row verified from a status code alone.

## 2. Rows with no phone (14: 9 mobile-only, 5 non-mobile)

Mobile-only rows have no phone by design — verify the `mobile_only` flag, not a number.

| ID             | Name                                              | Website                                  | Mobile-only | Verification path                                                                                                                                 |
| -------------- | ------------------------------------------------- | ---------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| res-113        | Space Coast Basket Brigade of Hope                | https://form.jotform.com/262777346285167 | yes         | Mobile-only; confirm the form/contact route is current.                                                                                           |
| res-22         | Streetside Showers                                | https://streetsideshowersfl.com/         | yes         | Mobile-only; confirm shower locations/route.                                                                                                      |
| res-31         | Brevard Homeless Coalition                        | https://brevardhomelesscoalition.org/    | yes         | Mobile-only; confirm coalition contact/route.                                                                                                     |
| res-54         | God’s Bathhouse                                   | https://godsbathhouse.org/               | yes         | Mobile-only; confirm hours/route.                                                                                                                 |
| res-findhelp-1 | findhelp.org — Find Local Assistance Programs     | https://www.findhelp.org/                | yes         | Aggregator; mobile-only. Confirm the listing still resolves (403 to curl is a bot challenge).                                                     |
| res-nat-6      | Benefits.gov — Find Federal & State Benefits      | https://www.benefits.gov/                | yes         | Government aggregator; mobile-only. Confirm the page resolves.                                                                                    |
| res-tech-6     | World Computer Exchange                           | https://worldcomputerexchange.org/       | yes         | Mobile-only; confirm donation/reuse route.                                                                                                        |
| res-tech-7     | PCs for People                                    | https://www.pcsforpeople.org/            | yes         | Mobile-only; confirm nonprofit/device route.                                                                                                      |
| res-tech-8     | Compudopt                                         | https://www.compudopt.org/               | yes         | Mobile-only; confirm program route.                                                                                                               |
| res-20         | Hummingbird Pantry                                | https://www.hummingbirdpantry.org/       | no          | Check the site’s contact/form for a phone, or call; then set `phone`/`last_verified`.                                                             |
| res-24         | Matthew’s Hope Ministries                         | https://www.matthewshopeministries.org/  | no          | Check the site’s contact page/form for a phone, or call; then update.                                                                             |
| res-27         | Family Promise Space Coast                        | https://www.fpspacecoast.org/            | no          | Check the site’s contact/need-help page for a phone, or call; then update.                                                                        |
| res-70         | Homeless Services Network — Coordinated Entry Hub | https://www.hsncfl.org/                  | no          | Check the site’s help/coordinated-entry page for a phone, or call; then update.                                                                   |
| res-8          | Under The Bridge Ministries                       | (none)                                   | no          | No website; use the source page `https://www.hopenb.org/services/homelessness-care/` or the 211 CLI to obtain a current phone/route, then update. |

Of the 5 non-mobile rows, 4 have websites (`res-20`, `res-24`, `res-27`, `res-70`);
`res-8` has none. Do not invent a number for any of them.

## 3. How to verify / record

1. Use the 211 Brevard CLI (`211` / the existing CLI helper) or the organization’s official
   phone/website. A website contact form is acceptable only if it gives a current phone
   or a clear contact route; a challenge/403 is not verification.
2. Update `last_verified` only after the contact is made. Use the normal data-entry/review
   process; do not edit production D1 directly.
3. For near-duplicates (especially 034/036/037/038/039), check the existing verified
   entries first. Merge or mark duplicate in the review queue; do not publish a second
   entry for the same service/place without a distinct reason.
4. Leave report #1 for human review; do not delete or edit it. If the reporter cannot be
   reached, document the close decision with the date and reason.

## 4. Reach check (read-only, 2026-12-25)

All 21 listed URLs were fetched once with a browser User-Agent and a 12s timeout. No data was written.

- 19 return HTTP 200: all 8 candidates plus 11 of the 13 no-phone rows that have a website.
- `res-findhelp-1` (findhelp.org) returns 403 "Attention Required!" (Cloudflare bot challenge) — expected for an aggregator; not evidence the listing is dead.
- `res-tech-6` (worldcomputerexchange.org) returns 502 Bad Gateway, confirmed twice (including a browser UA) — likely offline or its edge is failing. Keep it listed but flag for follow-up before relying on it; do not delete it or invent a replacement.
- No phone numbers were extractable from the static HTML of the no-phone rows (their sites are JS-rendered or use forms), so the 14 no-phone flags remain unconfirmed; contact is still required per section 3.
- A 200 is only a reachability signal, not verification: no row was marked `last_verified` and no data was changed.

## 5. Status after this run

- 8 candidates, 14 no-phone rows, 1 open report: unchanged (read-only). Reach check above (19/21 HTTP 200; findhelp 403 bot challenge; worldcomputerexchange 502, likely offline).
- 0 pending help requests, 0 pending provider submissions, 0 test rows in D1.
- `/api/stats`: 229 resources, 14 service types, 24/7, `database`; D1 229.
- Nineteenth run: still read-only for data (no edits, merges, or `last_verified` changes). The only production content change was the verified wishlist item 20 (NOAA weather radio), which is not a resource row.
- Twentieth run: still read-only (no data edits). New observation: `/api/wishlist-status` returns 19 inventory rows, all with `available: null` (staff-entered counts pending), plus 1 giveaway; the wishlist module has 20 items. The page shows "Staff update pending" for untracked counts. Operational data only — no rows were edited.

## 6. Status after the twenty-third run (2026-12-25)

- Backlog unchanged and read-only: **8 never-verified candidates** (`cand-expand-033`–`040`), **14 rows with no phone** (13 with websites), and **1 open resource report** (#1, `res-1`, `[other]`, since 2026-11-13, no details/email). Still 0 pending help requests, 0 pending provider submissions, and 0 test rows in D1. No rows were edited, merged, or published.
- Reach check unchanged: 19 of 21 listed URLs return HTTP 200; `res-findhelp-1` is a Cloudflare bot challenge (403), and `res-tech-6` returns 502 (likely offline). A 200 is only a reachability signal, not verification.
- `/api/wishlist-status` still returns 19 inventory rows with `available: null` plus 1 giveaway; the wishlist page has 20 items. Staff-entered stock counts are pending, or the inventory table is intentionally unstocked — operational data only, no rows were changed.

## 7. Duplicate check (added the twenty-fifth run, 2026-12-25)

Read-only check of all **229** resources for exact **normalized name + domain** duplicates. Different names sharing a domain are not flagged — 27 domains are shared by different-named entries (branch offices, program pages, parent/program) and are legitimate.

**One group found:**

| IDs | Name | Domain | Notes |
| --- | --- | --- | --- |
| `res-31`, `res-83` | Brevard Homeless Coalition | brevardhomelesscoalition.org | `res-31` is mobile-only with no phone, last verified 2026-09-26. `res-83` has (321) 285-6640, last verified 2026-11-01. This may be one entry with a mobile-only variant or a true duplicate. A human decides which is canonical; no rows were edited. |

Commands:

```bash
npm run check:data-duplicates             # report only, exit 0
npm run check:data-duplicates:strict      # exit 1 if any duplicate exists (currently 1)
```

The checker is `scripts/check-duplicates.mjs`; it uses `--json` for machine output and never writes to D1. It is intentionally not in `test:all` so the full suite stays green while the one known item waits for human review; use `--strict` as the merge/retire gate. After a human resolves `res-31`/`res-83`, re-run strict and it should report "No exact duplicates found."

## 8. Link-audit refresh (added the twenty-ninth run, 2026-12-25)

`python3 scripts/audit-resource-links.py docs/resource-link-audit.csv` was re-run
read-only against production D1: **229 rows, 672 URL slots, 402 unique URLs** —
442 OK, 183 blocked (403/429 bot walls, mostly findhelp.org, not broken),
13 other HTTP (400/405, mostly Facebook pages and findhelp HEAD requests, not
treated as broken), 28 broken 404 slots across **14 unique URLs**, and 6
network-error slots across **5 unique URLs**. The previous snapshot had 10
unique broken URLs; four are new (the three `apd.myflorida.com` paths and
`gracebrevard.org/grace-pantry`).

Unique 404 URLs and the rows that point at them:

| URL | Rows |
| --- | --- |
| `apd.myflorida.com/` | `res-apd-1` |
| `apd.myflorida.com/customers/services/` | `cand-expand-012` |
| `apd.myflorida.com/services/apply.htm` | `res-apd-1` (2 slots) |
| `floridajobs.org/job-seekers` | `res-job-1` |
| `installations.militaryonesource.mil/.../naval-air-station-jacksonville/.../financial-assistance` | `res-mil-2` |
| `loveincbrevard.com/need-help` | `res-gas-brev-3` (2 slots) |
| `titusville.com/DocumentCenter/View/4732/Food-Pantries-List-North-Brevard-as-of-Oct-2024` | `res-12`, `res-13`, `res-18` (6 slots) |
| `www.christianservicecenter.org/downtownorlando` | `res-58` (2 slots) |
| `www.elcbrevard.org/p/103/resource-referral` | `cand-findhelp-022` |
| `www.everyoneon.org/get-connected` | `res-tech-4` |
| `www.gracebrevard.org/grace-pantry` | `res-88` (3 slots) |
| `www.hud.gov/renting` | `res-nat-4` |
| `www.riverrunchristian.com/find-help` | `res-99` (3 slots) |
| `www.t-mobile.com/brand/project-10million` | `res-tech-2` (3 slots) |

Unique network errors (DNS/SSL, retest before calling them dead):
`goodwillcf.org/` and `goodwillcf.org/work-with-us/job-opportunities/` (`res-job-2`),
`internetessentials.com/apply` (`res-tech-1`), and both `princeofpeaceormond.com`
paths (`res-57`).

No rows were edited, merged, or republished. These are repair targets for the
normal data-entry/review process; do not invent replacement URLs. `res-tech-6`
(World Computer Exchange) remains 502 per the earlier check. The committed
row-level CSV is the previous snapshot; re-running the script refreshes it, but
bot-wall classifications (183 blocked) can fluctuate between runs, so treat
per-row statuses as a snapshot, not a verdict.

## 9. Candidate re-check with a Chrome UA (added the thirty-first run, 2026-12-25)

Re-fetched the 8 never-verified candidates with a Chrome User-Agent and a 25s
timeout (read-only; no data written). Results differ from the blanket
"all eight return 200" note in section 4 because Cloudflare's bot management is
inconsistent per request:

| ID | HTTP | Title / result | Note |
| --- | --- | --- | --- |
| `cand-expand-033` | 200 | BAC — persons with disabilities employment and training | Reachable; still needs contact/program verification before `last_verified`. |
| `cand-expand-034` | 403 | Cloudflare "Attention Required!" | WAF challenge, not evidence the Titusville page is dead. |
| `cand-expand-035` | 200 | Employ Florida (VOSNET) | Reachable; statewide portal, mobile-only by design. |
| `cand-expand-036` | 403 | Cloudflare "Attention Required!" | WAF challenge on the Military Family EAP page. |
| `cand-expand-037` | 200 | VA.gov Home | Reachable, but the row points at the VA homepage, not the specific homeless-prevention/employment program. Review should use the program page, not the homepage. |
| `cand-expand-038` | 403 | Cloudflare "Attention Required!" | WAF challenge on the Firehouse Talent Hub page. |
| `cand-expand-039` | 403 | Cloudflare "Attention Required!" | WAF challenge on the Palm Bay page. |
| `cand-expand-040` | 403 | Cloudflare "Attention Required!" | WAF challenge on the EFSC Talent Hub page. |

3/8 reachable (200), 5/8 behind a Cloudflare challenge (403). A 200 is still not
verification; the 403s are not dead links. No `last_verified` values or rows were
changed. The review queue should open 033/035/037 in a browser (or use the 211
CLI) and decide 034/036/038/039/040 from the org's own contact route; for 037,
replace the homepage with the specific program page when the entry is verified.

## 10. Contact recheck and candidate reachability — 2026-12-25 (late evening, read-only)

Re-checked the five non-mobile no-phone rows and the 8 candidates directly against
their official pages. No rows were edited, merged, or marked verified.

### 10.1 Phone/contact findings

| ID | Name | Finding | Source | Recommended entry |
| --- | --- | --- | --- | --- |
| res-24 | Matthew's Hope Ministries | Main line **407-905-9500**, ext. 1 (Winter Garden) / ext. 2 (Cocoa). The directory address is Cocoa, so ext. 2 is the match. | matthewshopeministries.org contact page (administrative offices list) | Ready for staff data entry: `407-905-9500` (ext. 2 for the Cocoa row). |
| res-27 | Family Promise Space Coast | **321-241-6800** — "Call or Text" to make an appointment. | fpspacecoast.org/needhelp | Ready for staff data entry: `321-241-6800` (note call/text). |
| res-20 | Hummingbird Pantry | **843-478-2753**, published as a "Cell Number ... PLEASE TEXT." It is a personal cell, not a published main line. | hummingbirdpantry.org/contact | Verify with staff/program whether a text-only cell is appropriate before entering; do not present it as a general office line. |
| res-70 | Homeless Services Network — Coordinated Entry Hub | Only **(407) 893-0133** found, described as the Orlando mailing/media line. It is not confirmed as the Brevard coordinated-entry line. | hsncfl.org help/contact page | Keep `phone` blank until staff confirm the correct Brevard/coordinated-entry line. |
| res-8 | Under The Bridge Ministries | No phone in the hopenb.org homelessness-care page (JS/form-based). | hopenb.org/services/homelessness-care/ | Keep blank; use the 211 Brevard CLI or the source page's contact route. |

### 10.2 Candidate reachability recheck

All eight `cand-expand-033`–`040` URLs returned **HTTP 200** with a Chrome User-Agent
on this recheck (bacemploy.com, the five careersourcebfv.com pages, employflorida.com,
and va.gov). The 403s in section 9 were transient Cloudflare/WAF challenges, not dead
links. Reachability remains only a signal: no candidate was marked `last_verified` or
published, and the duplicate/merge decisions in sections 1, 7, and 9 still need human
review (especially 034/036/038/039 as possible CareerSource locations and 037 as a
possible VA-program duplicate).

### 10.3 Status

- No D1 edits: `resources`, `help_requests`, and `resource_submissions` unchanged
  (229 resources, 0 pending help, 0 pending submissions, 0 test rows).
- The three phones above are verified source contacts, not verified directory records:
  staff must enter them through the normal data-entry/review process and set
  `last_verified` after entry.
- The duplicate pair remains `res-31` (mobile-only, no phone, verified 2026-09-26) and
  `res-83` (phone `(321) 285-6640`, verified 2026-11-01). A human should decide which
  is canonical; `res-83` currently carries the phone and the later verification date,
  but no row was retired or merged.

### 10.4 Candidate content verification (2026-12-26, read-only)

Reachability (section 10.2) is not verification: a page can load and still carry stale
contact data. This pass read each candidate's **source record** — the 211brevard.org
search page named in `source_url` — and compared its published address and phone with
the stored row. All eight source pages returned HTTP 200 with a Chrome User-Agent.

| ID | Source-stated address | Source phone(s) | Stored address / phone | Result |
| --- | --- | --- | --- | --- |
| cand-expand-033 | 1845 Cogswell Street, Rockledge, FL 32955 | 321-632-8610 | same | Confirmed on the provider site itself (bacemploy.com): same street address and main line. |
| cand-expand-034 | 3880 South Washington Avenue, Suite 214, Titusville, FL 32780 | (321) 504-7600 | same | Source record matches. Provider page is Cloudflare-403 to scripted fetches, so the page itself is unconfirmed. |
| cand-expand-035 | No street address (statewide VOSNET portal) | (800) 438-4128 | same | Source record matches; the statewide/portal nature is consistent with the row. |
| cand-expand-036 | 842 Falcon Avenue, Building 722B, Patrick Air Force Base, FL 32925 | (321) 394-0517 **and** 321-394-0553 | Address matches; only the first line is stored | Address matches. A second published line (321-394-0553) exists and is not stored — staff may add it as a second contact rather than overwrite the main line. |
| cand-expand-037 | 2900 Veterans Way, Viera VA Clinic — Homeless Discovery II, Viera, FL 32940 | (321) 637-3788 **and** 877-424-3838 | Address matches; only the first line is stored | Address matches. `877-424-3838` is the national VA line, not a Brevard local; keep it out of `phone` unless a note explains it. |
| cand-expand-038 | 114 First Street, **Family Promise of Brevard**, Cocoa, FL 32922 | (321) 504-7600 | same | Source matches, but the address belongs to a co-located partner organization, not a Firehouse-branded street address. Users searching for the hub may not recognize it; recommend a note ("co-located with Family Promise of Brevard, 114 First Street, Cocoa") rather than a bare address. |
| cand-expand-039 | 5275 Babcock Street Northeast, Country Club Plaza Suite 8B, Palm Bay, FL 32905 | (321) 504-7600 | same | Source matches and the address/phone are **identical to `res-gas-brev-4`** (the same Palm Bay office, whose row is the transportation-assistance program). This is a co-located pair, not a same-name duplicate; the `check:data-duplicates` script does not flag it by design. A human should decide whether both rows earn their place. |
| cand-expand-040 | 1519 Clearlake Road, Building 3, Room 274, Cocoa, FL 32922 | (321) 504-7600 | same | Source record matches. Provider page is Cloudflare-403 to scripted fetches. |

Two further notes from the same pass:

- The five `careersourcebfv.com` pages return **HTTP 403 "Attention Required!"** to
  scripted requests with a Chrome UA (Cloudflare managed challenge). They are not dead;
  a human or a JS-capable browser must confirm the page copy. The 211 records are
  internally consistent with each other and with the stored rows, which is the strongest
  evidence available without browser access.
- `cand-expand-033`'s provider site also publishes a second line, 321-631-8207, and a
  malformed link (`http://bacempoy...`). Neither is stored; the malformed link is a site
  defect worth reporting to the provider, not a directory change.

No row was edited, merged, marked verified, or published in this pass.

### 10.5 Public exposure of the eight unverified rows (2026-12-26)

A follow-up question was whether `last_verified IS NULL` hides a row from the public
directory. It does not: `GET /api/resources?limit=300` returns **229 rows**,
including `cand-expand-033`–`040`, and the directory read path serves the same D1
rows. So all eight are live and searchable today, with `cost: "See source listing"`,
empty `services`, and "Call for hours" hours.

That sentinel is used by **exactly these eight rows** — no verified row carries
`See source listing`. By contrast, 54 rows use `Call for hours` for hours and 106
have an empty `services` array, so thin fields are an accepted pattern for
phone-based and portal entries; the cost sentinel is specific to this cluster.

The content itself checks out (section 10.4), so the rows are not wrong — they are
unconfirmed and publicly thin, which is the actual risk: a person searching for
food or shelter work sees "See source listing" instead of a cost. Three options,
all requiring a human decision through the normal review/data-entry path:

1. **Preferred** — staff verify each row, enter a real cost/eligibility note, set
   `last_verified`. The source records in 10.4 give them the exact addresses and
   main lines to start from.
2. Hold the eight back from the directory until entered, using the existing
   review/publish path rather than a raw delete.
3. Leave them live; the data matches the source of record.

No row was hidden, edited, or published in this pass, and the 54 `Call for hours`
/ 106 empty-`services` rows were deliberately left alone.

## 11. Public `/reports/` exposure — reporter email/details (2026-12-26, read-only)

Finding: `/reports/` is in the sitemap and has no `noindex`, and it is a public
page that fetches `/api/report?status=...` and renders every row's
`resource_name`, `issue_type`, `status`, `created_at`, `details`, and `email`
(`src/pages/reports.astro`; the GET in `src/pages/api/report.ts` does
`SELECT * FROM resource_reports`). The API returns all reports, including any
reporter-supplied email or free-text details, with no auth or redaction. Today
the only row (#1, `res-1`) has `email: null` and `details: null`, so no personal
data is exposed right now. The risk is latent: the next report that includes a
contact email or sensitive details would be publicly indexed.

Options for a human decision:

1. **If reports are confidential** — put `/reports/` and the GET behind
   Cloudflare Access (or an admin token), remove `/reports/` from the sitemap,
   and keep a redacted public view only if the org wants transparency.
2. **If public transparency is intended** — redact `email` (and consider
   `details`) in the public API/page, keep the full record in an internal view,
   and add a copy note asking reporters not to include SSNs, medical details, or
   home addresses.
3. **Keep as is** — only if the org intends public reporter contact info; add a
   privacy note and monitor.

No rows were edited and no deploy was made for this observation; it needs a
product/privacy decision before any code change.

## 12. Link audit tool corrected + 3 more dead URLs repaired locally — 2026-12-26 (run 59)

The old HEAD-only audit misreported HEAD quirks, and the run-58 record's
21-slot/10-URL summary did not carry three real dead URLs into its patch.
`scripts/audit-resource-links.py` now supports `--local`, falls back from HEAD
404/410/5xx to GET, and treats a 200 that lands on `/404` as a broken soft-404.

- Corrected local audit **before** the run-59 patch: **6 broken / 3 URLs**
  (`res-apd-1` apply x2, `cand-expand-012` APD customers x1, `res-88` grace
  pantry x3). The old HEAD-only audit showed 14/6, including 8 false positives
  (Titusville 6092 x6, `res-mil-2` `source_url` x1).
- Local D1 patch (3 rows / 6 fields) applied; **production untouched**.
- After the patch: immediate re-run 3/1 (the new APD apply URL was rate-limited
  to a 315-byte 404); after a 90s wait and re-run: **0 broken / 0 URLs**
  (470 ok, 183 blocked, 6 error, 13 other-http).
- HTTP: APD apply page **200 / 176,226 bytes** (also 200 twice before the
  rate-limit window); Grace pantry **200 / 492,124 bytes**, title "Grace Pantry ·
  Grace Life Church", content confirms Mondays 9:00am / Simon Cole / Rockledge.
  Old APD `/services/apply.htm`, `/customers/services/`, and
  `gracebrevard.org/grace-pantry` are 404.
- Production patch: the run-58 block plus this 6-field block (see
  `docs/run-59-link-audit-tool-and-repairs-2026-12-26.md`). Remote D1 still has
  the old URLs on `res-apd-1`, `cand-expand-012`, and `res-88`.
- Backlog unchanged: 8 never-verified candidates, 14 no-phone rows, 1 open
  report (`res-1`). No production data was edited.

## 13. `/reports/` reporter-contact exposure — resolved (run 69, 2026-12-26)

Section 11 above is **superseded**. `src/pages/api/report.ts` drops the `email`
column from every public representation (`const reports = (result.results || [])
.map(({ email, details, ...rest }) => ...)`) and redacts email patterns inside
free-text `details` with `[contact redacted]`. Smoke tests 36 and 37
("public report API never exposes reporter contact details" and "/reports page
never renders a raw reporter contact") assert this against production, and
`/reports/` copy already states that reporter names and contact details stay
with the review team and are never shown on the page.

- No data was edited; report #1 (`res-1`) remains open and untouched.
- Recommendation 11.1–11.3 is retired: no Access restriction or redaction code
  change is needed for the current exposure. If reports ever become
  confidential, revisit only that decision; the current design assumes public
  transparency with redacted reporter contact details.

## 14. Link audit re-run — 2026-12-26 (recurring check)

`python3 scripts/audit-resource-links.py docs/resource-link-audit.csv` was
re-run read-only against production D1. This supersedes the 28 broken 404 slots
across 14 unique URLs listed in section 8 (and the run-59 local-patch notes in
section 12): the production link patch is live, and the fresh audit finds **no
broken resource URLs**.

- 229 rows, 672 URL slots, 399 unique URLs — all 399 checked.
- **476 ok**, **183 blocked** (403/429 bot walls, mostly findhelp.org), **13
  other-http** (400/405, mostly Facebook pages and findhelp HEAD; not treated
  as broken).
- **0 broken (404/410), 0 server (5xx), 0 cert, 0 network, 0 redirect, 0
  error.**
- The refreshed CSV differs from the committed snapshot by one `res-apd-1`
  row losing its stale "GET fallback" note (the re-run fetched it directly).
  No resource data was edited, merged, or published.
- Backlog unchanged: 8 never-verified candidates, 14 rows with no phone
  (13 with a website), 1 open resource report (`res-1`); 0 pending help,
  0 pending submissions, 0 test rows. `check:data-duplicates:strict` still
  exits 1 with the known `res-31`/`res-83` group — a human decision is still
  pending.

A 200 is only a reachability signal, not verification. The 183 bot-wall rows
and 13 other-HTTP rows remain a snapshot, not a verdict; the 0 broken result
is the actionable part.
