# Run 66 — recurring verification; directory contract docs synced; no code/data change

**Date:** 2026-12-26 · **Scope:** recurring checks + stale directory-contract docs · **Deploy:** none (docs only)

## What changed

- **`docs/ASTRO-CLOUDFLARE-SPEC.md`** synced to the verified single-grid contract. Section 4
  still described the removed dual desktop/mobile structure and told agents to keep
  `load-more-mobile` at 1 — both stale since commit `073aaea` (run 50). It now points to
  `docs/directory-contract.md`, lists the 36 IDs the client queries (each exactly once), and
  pins the nine retired `*-mobile` IDs to 0. The "Keep both grids in sync" rule is replaced
  with "One grid."
- **`AGENTS.md` could not be edited automatically** — it is a protected agent-instruction file
  and the write was blocked without an interactive approver. It still lists the old two-grid
  IDs. Recommended manual update (or approval) so future agents don't reintroduce the retired
  IDs; the spec and `docs/directory-contract.md` are now correct.
- Added `docs/run-66-recurring-verification-2026-12-26.md` and a `CHANGE-LOG.md` entry.

No site code, content, D1, Worker config, dependency, or data change. No deploy: the live
Worker remains run-51 `86cc4738-3c09-4cd7-867a-e5e47c3514cf`; the directory is SSR from D1,
so the run-65 URL patches are already live.

## Verification (real runs)

**Full production suite — `BASE_URL=https://baseimpact.org npm run test:all`**
**95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18, directory 15, intake 2, links 9, operations 5), exit 0. The links suite builds and serves the preview, so the build passes.

**Directory contract — live `/directory/` HTML (2.2 MB SSR)**

- 36 core IDs the client queries: each exactly **once**.
- 9 retired `*-mobile` IDs: each **absent** (0).
- `tests/directory.spec.mjs` "single-grid contract" passes (15/15 directory suite).

**Data / review queue**

- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`.
- Remote D1: 229 resources; **0 pending help**, **0 pending submissions**, **0 test rows**.
- `resource_reports`: 1 open row — id 1, `res-1`, `issue_type: other`, no details/email,
  created 2026-11-13 23:13:14. Still the human `res-1` item; not auto-closed.
- Category groups sum to 229: Charity Free Services 127, Food Banks 60, Shelters & Housing 25,
  Gas & Transportation Assistance 9, Showers & Hygiene 4, Shelters 2, Churches & Faith-Based 2.
- Review queue: 8 never-verified candidates (`cand-expand-033`–`040`), 14 no-phone rows
  (13 with websites), 1 duplicate group (`res-31`/`res-83`; strict exits 1 pending confirmation).

**CRM / jobs feed**

- Workforce Hub `https://baseimpact.ai.studio/api/live-jobs`: **110 jobs, 0 trainings**,
  all 110 have an HTTP `applyUrl` and `requiredSkills`; `fetchedAt` 2026-12-26T12:58:16Z.
- `/jobs-training/` renders **110 open roles**; `CRM_OPPORTUNITIES_URL` unset (Workforce Hub
  is the live source). `/workforce/` and `/find-work` both 200.

**Site checks**

- Sitemap: 70 URLs, all **200**; `sitemap-index.xml` valid; `robots.txt` allows `/` and lists
  the sitemap; no retired roots.
- Headers/redirects on `/`, `/directory/`, `/technology-access/`: HSTS, CSP report-only,
  XFO DENY, nosniff, referrer-policy, permissions-policy all present; 301s for
  `/jobs/`→`/jobs-training/`, `/lifeline/`→`/id-and-phone/`, `/search/`→`/directory`.
- `/operations/` 200 (device-local PIN shell; no shared backend — the runbook covers the
  hosted/Airtable/Sheets path and the minimum schema).
- `npm audit` (prod + dev): 0 vulnerabilities.

**Mobile Lighthouse (4 URLs × 3 runs, median)**

| URL | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| `/` | 0.99 | 1600ms | 70ms | 0 |
| `/directory/` | 0.93 | 1700ms | 300ms | 0.003 |
| `/operations/` | 0.99 | 900ms | 110ms | 0 |
| `/jobs-training/` | 0.99 | 900ms | 100ms | 0.001 |

All within budget. `/directory/` holds its known SSR band (0.93, TBT ~300ms); the other three
are at/near 1.00. Full-site a11y sweep was 70/70 clean at run 52 and no page code changed
since; this run re-ran the 18-test a11y suite (18/18).

**Git/blocker:** committed on `docs/directory-contract-sync-run66` and ff-merged to local
`main` (**121 commits ahead of `origin/main`**). `git push origin main` is **blocked by the
cron approval gate** (no user present to approve a write to the default branch) — not retried
by another route. Full suite is green, so only the push approval is outstanding.

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) manually update
`AGENTS.md`'s directory ID list (protected file) or grant approval to edit it; (3) data
hygiene remains human — 8 candidates, 14 no-phone rows, open report `res-1`, and the
`res-31`/`res-83` duplicate decision; (4) optional real `TURNSTILE_SECRET` and optional
`CRM_OPPORTUNITIES_URL` + Access tokens instead of the Workforce Hub; (5) directory SSR
pagination stays on watch (TBT ~300ms, Lighthouse 0.93).

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene worksheet,
`res-1`/`res-31`-`res-83` review, Turnstile/CRM options, directory SSR pagination, and the
manual `AGENTS.md` sync. Retired — the "dual desktop/mobile directory structure" description
in the spec (now corrected); the separate run-58/run-59 SQL blocks (superseded); the
`res-job-2`/`res-tech-1` follow-ups (fixed in run 65).