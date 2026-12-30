# Run 65 — recurring verification; production link patch applied; 0 broken

**Date:** 2026-12-26 · **Scope:** recurring checks + production link repair · **Deploy:** none needed (data-only)

## What changed

- **Applied `docs/production-link-patch-2026-12-26.sql` to production D1**
  (`baseimpact-verify`): 12 statements, 14 rows written, bookmark
  `00000ce6-00000006-0000514d-b3498950bbaa9aee00079760c71a4609`. Covers all 28
  URL assignments across 14 listings (Titusville 2025 list x3, Christian Service
  Center, River Run, Love INC, FloridaJOBS/EmployFlorida, HUD, T-Mobile,
  Everyone On, APD apply page, Grace Pantry, ECLCCR&R candidate).
- **Applied `docs/production-link-patch-2026-12-26-followup.sql`** after reading
  the post-patch audit output: 2 rows / 4 field writes —
  - `res-job-2` (Goodwill Industries of Central Florida — Career Services):
    `goodwillcf.org` is NXDOMAIN. Re-pointed to `www.goodwillcfl.org/` and the
    organization's Paycom career portal (`/v4/ats/web.php/portal/<key>/career-page`, 200) for `service_url`.
  - `res-tech-1` (Xfinity Internet Essentials): `www.internetessentials.com` has
    no `www` SAN in its certificate (cert error for browsers). Re-pointed
    `service_url` to the apex `https://internetessentials.com/apply`, which has
    a valid certificate and serves the same page.
- **Docs:** marked both patch files applied with bookmarks, added the follow-up
  table to `docs/production-link-patch-checklist-2026-12-26.md`, and added this
  record plus a `CHANGE-LOG.md` entry.

No site code, content, or dependency changes. No deploy: the directory is SSR
from D1 at request time, and the live page already serves the new URLs.

## Verification (real runs)

**Link audit — `python3 scripts/audit-resource-links.py /tmp/audit-run65.csv`**

- **672 slots, 0 broken**, 0 error, 0 cert.
- 476 `ok`, 183 `blocked` (all HTTP 403 bot walls — not broken by design),
  13 `other-http` (all Facebook 400 "Bad Request").
- The 13 Facebook 400s are audit false positives: checked in headless Chromium,
  all three distinct URLs return **200** with real page titles
  ("A Grateful Mind International", "Pentecostal Church Of The Living God",
  and the group login wall). No data change needed.
- Before the patch the same audit reported **26 broken** slots; after,
  **0**.

**Coverage guard — `npm run check:link-patch`**

- `Broken slots: 0; patch assignments: 28` → **PASS: every broken slot is
  covered by the patch.**

**Row-level verification (production D1, read back after each write)**

- 14 patched rows: exactly the intended fields changed, nothing else touched.
- `res-job-2`: website/source `https://www.goodwillcfl.org/`, service
  `https://www.paycomonline.net/v4/ats/web.php/portal/32E954E2CDA35AB3EDFED87C404E3A85/career-page`.
- `res-tech-1`: service `https://internetessentials.com/apply`.
- Backup of all 14 pre-patch rows kept at `/tmp/backup-linkpatch-rows.pre.json`
  for rollback.

**Live site**

- `https://baseimpact.org/directory/` returns **200** (2.2 MB SSR HTML) and
  contains `goodwillcfl.org`, `internetessentials.com/apply` (apex), the Paycom
  career page, the Titusville 6092 list, the APD apply path, and the Grace
  pantry page. A grep for the four stale broken URLs (`.../View/4732`,
  `goodwillcf.org`, `www.internetessentials.com/apply`,
  `apd.myflorida.com/services/apply.htm`) returns **0** — the D1 patch is live
  immediately, no rebuild needed.

**Test suite**

- Local `npm run test:all` (build + preview): **89 passed, 6 skipped, 0 failed**,
  exit 0: smoke 40 (+6 production-only skips), a11y 18, directory 15, intake 2,
  links 9, operations 5. Build passes; `npm audit`: 0 vulnerabilities.
- Production `BASE_URL=https://baseimpact.org npm run test:all`: **95 passed,
  0 failed, 0 skipped** (smoke 46, a11y 18, directory 15, intake 2, links 9,
  operations 5), exit 0.

**Counts (unchanged, as expected for a URL-only patch)**

- `/api/stats`: `229 / 14 / 24-7 / database`.
- Remote D1: 229 resources, 0 pending help, 0 pending submissions, 1 open
  report (`res-1`), 0 test rows. Review queue: 8 never-verified candidates,
  14 no-phone rows (13 with websites), 1 duplicate group
  (`res-31`/`res-83`; strict check exits 1 pending human confirmation).

**Headers/redirects/sitemap:** unchanged (no code or deploy) — HSTS, CSP
report-only, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
referrer-policy, permissions-policy on `/`, `/directory/`, `/technology-access/`;
301s for `/jobs/`, `/lifeline/`, `/search/`; sitemap 70 URLs, no retired roots.

**Mobile Lighthouse:** not re-run this run (data-only change; performance input
unchanged). Last recorded median: `/` 0.99/1600/80/0,
`/directory/` 0.92/1700/310/0.003 (watch, within budget),
`/operations/` 0.99/900/110/0, `/jobs-training/` 0.99/900/120/0.001.

## Git

- Branch `data/production-link-patch-run65`, commit `83e8ab8`, ff-merged to
  local `main` (now 119 commits ahead of `origin/main`). **Push is blocked by
  the cron approval gate** (`git push` to the default branch needs a user
  present), so it is waiting for the user; no remote write was attempted.

## Recommendations

1. Human push `main` if the cron push gate blocks it, then check GitHub
   Dependabot/Actions alerts.
2. Data hygiene remains human: 8 candidates, 14 no-phone rows, `res-1`
   (no reporter contact), and the `res-31`/`res-83` duplicate decision.
3. Directory SSR pagination remains the performance watch item (TBT ~310ms,
   Lighthouse 0.92 on `/directory/`); optimize only if it stays above ~400ms.
4. Optional: `TURNSTILE_SECRET` (production has only `CONTACT_NOTIFY_TO`; the
   review-gated fallback is documented behavior) and optionally
   `CRM_OPPORTUNITIES_URL` + Access tokens instead of the Workforce Hub.
5. If APD rate-limits a future audit, retry after a pause — its 404s are block
   pages, not dead links (confirmed: browser gets "Apply for Services" 200).

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene
worksheet, `res-1`/`res-31`-`res-83` review, Turnstile/CRM options, and
directory SSR pagination. Retired — the "production link patch not applied"
assumption (it is applied and verified 0 broken), the separate run-58/run-59
SQL blocks (superseded by the consolidated file), and the
`res-job-2`/`res-tech-1` follow-ups (now fixed).
