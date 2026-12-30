# Run 55 — talent signup wiring and legacy job-page metadata — 2026-12-26

**What changed**

- `/jobs/signup/` called an undefined `handleSubmit(event)`, so clicking
  "Register Talent Profile" threw a `ReferenceError` and discarded the profile.
  Replaced it with a client handler that:
  - builds a plain-text profile summary (name, email, phone, job/employer,
    location, talents, skills, trades, availability, preferences, public flag)
    and posts it to the existing review-gated `/api/contact` endpoint — the same
    channel as `/contact` — with `name` mapped from `fullName`;
  - includes the site's Turnstile widget, so the form also works when the real
    `TURNSTILE_SECRET` is set;
  - shows an accessible `role="status"`/`role="alert"` confirmation (or the
    server's message), disables the button after a successful submit so the
    single-use Turnstile token cannot be replayed, and falls back to
    `info@baseimpact.org` on network failure;
  - adds a `<noscript>` note with the mailto fallback (the structured fields
    need JavaScript; the plain contact form remains the no-JS path).
- Added canonical + Open Graph/Twitter meta to the three legacy Job-Connect
  pages (`/jobs/matches/`, `/jobs/resources/`, `/jobs/signup/`), which were the
  only sitemap pages missing `og:title`.
- `tests/smoke.spec.mjs`: two regression tests —
  - "talent signup submits a profile summary to /api/contact and confirms
    inline" (intercepts `/api/contact`, so it never writes to production;
    asserts one multipart POST containing the summary, the talents, and the
    email, and no full-page navigation);
  - "legacy job pages expose canonical and Open Graph metadata".

**Deployed:** `npm run deploy` succeeded (build + `cf deploy`), Worker version
`24a69fac-8bd0-4abd-b213-3bb2171d8778`; only the three static job-page assets
were uploaded. Production `/jobs/signup/`, `/jobs/matches/`, and
`/jobs/resources/` serve the new markup (verified with a cache-bust query).

**Verification (real runs)**

- Build passes; built artifact contains the handler string, `id="talent-form"`,
  the Turnstile marker, and `og:title`/canonical on all three pages.
- New tests against production: 3 passed (the two new plus the existing legacy
  job pages test).
- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`:
  **94 passed, 0 failed, 0 skipped** (smoke 45, a11y 18, directory 15, intake 2,
  links 9, operations 5), exit 0.
- Live endpoint check: a Playwright `form` POST to `/api/contact` with a
  talent-shaped payload returned `200 {"ok":true}` and exactly one
  `contact_messages` row; the test deleted its message and its
  `rate_limits` row in `finally`, leaving 0 `TDD%` messages and the pre-existing
  rate-limit rows only. (An earlier harness variant sent JSON and got 500 —
  the endpoint expects form data, which the browser's `FormData` supplies; the
  corrected `form:` post passed.)
- Accessibility sweep after the change: **70/70 pages clean**, exit 0.
- Mobile Lighthouse `/jobs/signup/`: **0.99 / 900 / 90 / 0**, within budget.
- Headers unchanged: HSTS, CSP report-only, XFO/DENY, RP/PP on all three job
  pages (the form posts to `/api/contact`, allowed by `form-action 'self'`).
- `/api/stats`: 229 resources / 14 service types / 24-7 / `database`.
- D1 remote: 229 resources, 0 test rows, 0 pending help, 0 pending
  submissions. No production data was edited beyond the cleaned-up test row
  and its rate-limit counter above.

**Git/blocker:** commit `ae7a86d` on `hermes/talent-signup-wiring`, fast-forward
merged to local `main`. `git push origin main` is blocked by the cron approval
gate (no user; not retried), so remote sync/CI/Dependabot wait for a human.
Local `main` is ahead of `origin/main`; no further deploy was run.

**Recommendations**

1. Human-push `main` so Actions/Dependabot run — the only hard blocker.
2. `/jobs/matches/` is still a stub: it always renders "No matches yet" after a
   1s delay and does not read a talent profile. Either wire it to the same
   review queue/profile store or retire it from nav/sitemap; do not leave it
   implying personalized matches. (Not changed this run — needs the profile
   store decision.)
3. If `contact_messages` review becomes crowded, add a dedicated
   `talent_profiles` table/queue and migrate these rows; for now the contact
   channel is the reviewed path, consistent with `/contact`.
4. Data hygiene stays human: 8 never-verified candidates, 14 no-phone rows,
   open report `res-1`, and the known `res-31`/`res-83` duplicate. Worksheet
   has ready source contacts; use the review queue/211 CLI, not direct D1 writes.
5. Wishlist stock: 19 intentional NULLs per migration 0009; staff entry or
   confirm unstocked. The page shows "Staff update pending" either way.
6. Optional real `TURNSTILE_SECRET` (the widget is now on the signup form too);
   the review-gated fallback remains production. `CRM_OPPORTUNITIES_URL` only
   if the CRM feed is wanted instead of the Workforce Hub.
7. Directory SSR pagination stays on watch (TBT 280–340ms, Lighthouse
   0.92–0.93; within budget).

**Previous tasks:** still helpful — human push/Dependabot, the data-hygiene
worksheet, report #1, wishlist stock counts, Turnstile/CRM options, directory
SSR pagination (watch). Retired — the "wishlist NULL path untested" gap (run
54); the "operations exports untested" gap (run 52); the `/operations/`
client-rendered empty shell / CLS 0.122 (run 51); the static Leaflet payload
(run 23); the `/reports/` email exposure (run 45); the "signup form calls an
undefined handler" defect (fixed and regression-tested this run).