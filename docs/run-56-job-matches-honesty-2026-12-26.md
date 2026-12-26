# Run 56 — /jobs/matches/ honesty fix; deployed f273ed2d — 2026-12-26

**What changed**

- `src/pages/jobs/matches.astro`: the page claimed "Based on the talents and skills you
  registered, here are job opportunities that match your profile", then ran a simulated
  1-second delay and rendered a static "No matches yet" card. Automated matching is not
  switched on and there is no profile store, so that was a fabricated promise. Replaced
  it with a static, JS-free explain-the-steps page:
  - intro states automated matching is not switched on and the page does not show
    profile-tied matches;
  - three steps: create/update a talent profile at `/jobs/signup/` (reviewed before use),
    browse live roles/free trainings at `/jobs-training/`, and start a Workforce Hub
    partner-board profile (external, new tab);
  - a "Where the live jobs are" block explaining the board/employer applications;
  - a contact path (`/contact`, mailto) for a human review;
  - links to `/jobs/resources/` and `/directory/`; canonical/OG/Twitter meta updated to
    the new title "Job Matches — Base Impact".
- `src/pages/jobs/index.astro`: aligned the landing copy with the reality ("see live roles
  and trainings", "Talent profiles reviewed before they're used for matching",
  "See how matching works and browse live roles"). Note: `/jobs/` 301-redirects to
  `/jobs-training/` via `public/_redirects`, so this file is not served in production; the
  edit keeps the source consistent if the redirect ever changes.
- `tests/smoke.spec.mjs`: new "matches page does not invent matches and points to live
  jobs" test (no "No matches yet", no simulated fetch, no profile-match claim, links to
  live jobs/signup/Hub, canonical present); updated the legacy metadata test title.

**Deployed:** `npm run deploy` succeeded — Worker version
`f273ed2d-9ec6-4236-b20b-4c1892f01dd7`; two static assets
(`/jobs/index.html`, `/jobs/matches/index.html`). Production `/jobs/matches/` serves the
new page (cache-bust query); `/jobs/` still 301 → `/jobs-training/`; `/jobs/matches/` is
still in the sitemap with the new canonical.

**Verification (real runs)**

- Build passes; `dist/` contains the new copy and no "No matches yet".
- Focused preview tests: 2 passed (new honesty test + legacy metadata test).
- Production full suite: **95 passed, 0 failed, 0 skipped** (smoke 46, a11y 18, directory
  15, intake 2, links 9, operations 5), exit 0.
- Accessibility sweep: **70/70 pages clean** (exit 0).
- Mobile Lighthouse `/jobs/matches/`: **0.99 / 900ms / 100ms TBT / 0 CLS**, within budget.
- Headers unchanged on `/jobs/matches/`: HSTS, CSP report-only, XFO/DENY, RP/PP.
- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`.
- D1 remote: 229 resources, 0 test rows, 0 pending help, 0 pending submissions, 1 open
  report — unchanged; no production data was read-modified or written this run.
- `npm audit --omit=dev`: 0 vulnerabilities.
- `/jobs-training/` still renders the live Workforce Hub feed (110 roles, 18 cards,
  timestamp current); `CRM_OPPORTUNITIES_URL` unset (optional CRM feed).

**Git/blocker:** commit `546836a` on `fix/job-matches-honesty`, fast-forward merged to
local `main` (now 107 commits ahead of `origin/main`). `git push origin main` is blocked
by the cron approval gate (no user; not retried), so remote sync, Actions, and Dependabot
wait for a human. The production content is already live via `cf deploy`.

**Recommendations**

1. Human-push `main` so Actions/Dependabot run — the only hard blocker.
2. If a real matching feature is wanted, add a `talent_profiles` store/queue and an
   explicit matching job; until then this page correctly explains the manual path.
3. Data hygiene stays human: 8 never-verified candidates, 14 no-phone rows (13 with
   websites), open report `res-1`, and the known `res-31`/`res-83` duplicate. Use the
   review queue/211 CLI; the worksheet has source contacts. Do not invent data.
4. Optional `TURNSTILE_SECRET` (widget now on `/jobs/signup/` too); `CRM_OPPORTUNITIES_URL`
   only if the CRM feed is wanted. Directory SSR pagination stays on watch (TBT 280–350ms,
   Lighthouse 0.91–0.93).
5. `/jobs/index.astro` is dead code behind the `/jobs/` 301; either delete it or repoint
   the redirect deliberately — leaving it updated-but-unserved is harmless but confusing.

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene worksheet,
report #1, wishlist stock counts (now test-covered; data decision still human),
Turnstile/CRM options, directory SSR pagination. Retired — run 55's stub recommendation
(closed this run with an honest page); run 54 wishlist NULL gap; run 52 operations
exports; run 51 `/operations/` shell/CLS; run 23 static Leaflet; run 45 `/reports/` email
exposure; the undefined signup handler (run 55).