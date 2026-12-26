# Run 60 — recurring verification; production link patch still pending; no data or code deploy — 2026-12-26

**What this run did**

- Re-ran the full local suite (`npm run test:all`) and the full production suite
  (`BASE_URL=https://baseimpact.org npm run test:all`), including the six
  production-only smoke tests.
- Re-audited production and local D1 links. Confirmed the 26 broken production
  slots are exactly the union of the run-58 (20 slots / 10 URLs) and run-59
  (6 slots / 3 URLs) patches, and that the corrected tool reclassifies
  `res-mil-2` `source_url` as OK (200) — so no extra repair is needed there.
- Re-verified headers/redirects/sitemap, `/api/stats` + `/api/resources` + D1
  counts/review queue, the duplicate check, the CRM feed, the `/workforce/` and
  `/find-work/` CTAs, the `/operations` device-local copy, the Turnstile secret
  list, `npm audit`, and mobile Lighthouse.
- **No production data writes. No code/content deploy.** The live Worker remains
  the run-57 build (`c46c4553-2a56-482f-b0f5-b92b9f8f15d4`). Added a
  `test:prod` npm script (test-only) and this record.

## Verification (real runs)

**Local full suite** (`npm run test:all`): **89 passed, 6 skipped, 0 failed**,
exit 0 — smoke 40 passed / 6 skipped (the skips are production-only tests by
design), a11y 18, directory 15, intake 2, links 9, operations 5.

**Production full suite** (`BASE_URL=https://baseimpact.org npm run test:all`):
**95 passed, 0 failed, 0 skipped**, exit 0 — smoke 46, a11y 18, directory 15,
intake 2, links 9, operations 5. One one-off flake in the first production run
(map-library request count: expected 4, received 6) passed 3/3 in isolation and
15/15 on re-run, and the clean full suite passed 95/0/0; it is not a code
regression.

- Headers intact (HSTS, CSP report-only, `X-Frame-Options: DENY`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy`) on `/`, `/directory/`,
  `/technology-access/`, `/jobs-training/`, `/operations/`, `/workforce/`,
  `/find-work/`.
- Redirects: `/jobs/` → `/jobs-training/`, `/lifeline/` → `/id-and-phone/`,
  `/search/` → `/directory` (301). `/find-work` and `/workforce` serve 200 with
  and without the trailing slash (no redirect; the no-slash forms are functional
  but non-canonical).
- Sitemap: 70 URLs, all HTTP 200; retired roots excluded;
  `/sitemap.xml` 301 → `/sitemap-index.xml`; `robots.txt` allows `/` and lists
  the sitemap.
- `/api/stats`: **229 resources / 14 service types / 24-7 / `database`**.
  `/api/resources?limit=1` total 229.
- Remote D1: 229 resources; 8 with `last_verified` null (`cand-expand-033`–`040`);
  14 with no phone (13 with a website); 5 with no website; 76 mobile-only;
  74 imported rows. **0** pending `help_requests`, **0** `resource_submissions`,
  **0** `TDD%` test rows in help_requests/resource_submissions/contact_messages,
  1 open report (`res-1`), 2 device requests, 0 volunteer signups.
  `rate_limits` has 28 rows, newest 2026-12-26 03:58 (before this run); no test
  entries. The intake tests insert and delete their rows/rate-limit counters in
  `finally`, and the clean run left none behind.
- Review script (`node scripts/review-submissions.mjs`): 0 pending help, 0 pending
  provider submissions, 8 never-verified candidates, 14 no-phone rows (13 with a
  website), 1 open report (`res-1`).
- Duplicate check (`npm run check:data-duplicates`): **1 group** — `res-31` /
  `res-83` (Brevard Homeless Coalition, same domain). Human canonical/decision
  pending; the strict checker exits 1 by design.
- CRM feed: live `/jobs-training/` shows **110 open roles**, updated
  12/26/2026 11:22:46 AM. Workforce Hub `/api/live-jobs`: HTTP 200, **110 jobs,
  0 trainings, 110 unique IDs, 0 missing title/organization/apply URL/pay
  summary**, `fetchedAt` 2026-12-26T11:22:46.055Z. Cards render
  `organizationName`; `/workforce/` and `/find-work/` are 200 and link to
  `/jobs-training/` and the Workforce Hub profile; `/jobs-training/` carries the
  `/workforce/` CTAs.
- Link audit (production D1, corrected tool): 672 slots / 402 unique URLs —
  **442 ok, 185 blocked (403 bot walls), 26 broken (12 unique URLs), 6 error
  (DNS/TLS: `res-57`, `res-job-2`, `res-tech-1`), 13 other-http**. The 26 broken
  slots are exactly the run-58 20 + run-59 6. `res-mil-2` `source_url` is **OK
  200** (militaryonesource); its `website`/`service_url` are 403 military
  firewall challenges, not dead links. Local D1: **0 broken** (470 ok / 183
  blocked / 6 error / 13 other-http, per the run-59 re-run).
- Turnstile: `wrangler secret list` shows only `CONTACT_NOTIFY_TO`; there is no
  `TURNSTILE_SECRET`, so the **review-gated fallback is the live production
  behavior** (documented in `docs/ASTRO-CLOUDFLARE-SPEC.md` §6b). No secret was
  added or changed.
- `npm audit` (full and `--omit=dev`): **0 vulnerabilities**.
- Mobile Lighthouse (3 runs, median): `/` **1.00 / 1600ms / 60ms / 0**;
  `/directory/` **0.92 / 1700ms / 320ms / 0.003**; `/operations/` **0.95 /
  2000ms / 180ms / 0**; `/jobs-training/` **0.93 / 900ms / 330ms / 0.001**.
  All within budget (0.85 performance / 3500ms LCP / 900ms TBT / 0.05 CLS).
  `/directory/` and `/jobs-training/` are below the 1.00 aspiration; the directory
  SSR pagination remains the performance watch item (TBT ~320ms).
- `/operations` page and `docs/distribution-runbook.md` both state the MVP is
  device-local (localStorage, not sent to a server) and describe the hosted
  backend/spreadsheet path for a shared multi-staff list. No change needed.

## Production link patch status (reviewed, NOT applied)

The 26 broken production slots map to the run-58 block (9 listings / 20 slots)
and the run-59 block (3 rows / 6 fields). Apply **run-58 first, then run-59**,
through the normal data-entry/review process — not by direct production D1 edit.
After applying, re-run:

```bash
python3 scripts/audit-resource-links.py docs/resource-link-audit.csv
```

Expect **0 broken** (retry APD if rate-limited; the APD site intermittently
returns a 315-byte block page 404). `res-mil-2` needs no `source_url` repair —
the corrected audit shows it returning 200; its 403s are military firewall
challenges.

## Recommendations

1. Human applies the run-58 + run-59 production D1 patch, then re-runs the
   corrected remote audit; expect 0 broken.
2. Human-push `main` (local main is 112 commits ahead of `origin/main`; the cron
   push gate blocked the last push) so Actions/Dependabot run, then check GitHub
   Dependabot alerts.
3. Review the 6 DNS/TLS errors (`res-57`, `res-job-2`, `res-tech-1`) and the 13
   other-http slots separately; they are not 404s and were not patched.
4. Directory SSR pagination remains the performance watch item (TBT ~320ms,
   Lighthouse 0.92); consider server-side/incremental rendering if it stays above
   ~400ms.
5. Data hygiene stays a human task: 8 never-verified candidates, 14 no-phone
   rows (13 with websites), open report `res-1`, and the `res-31`/`res-83`
   duplicate decision. Use the review queue/211 CLI; do not invent data.
6. Optional `TURNSTILE_SECRET` for real verification instead of the review-gated
   fallback; optionally `CRM_OPPORTUNITIES_URL` + Access tokens if the CRM feed
   is wanted (the Workforce Hub `/api/live-jobs` feed is live at 110 roles).

## Previous tasks

Still helpful — human push/Dependabot, the production link patch, the
data-hygiene worksheet, report #1, Turnstile/CRM options, directory SSR
pagination, and the `/jobs/index.astro` dead-code decision.

Retired — the run-58 note that `res-mil-2` `source_url` is the only open 404
(corrected audit shows it 200); the run-59 "3 broken / 1 URL" transient APD
rate-limit (resolved by retry); treating the one-off production map-library
failure as a regression (3/3 isolated, 15/15 re-run, 95/0/0 clean).