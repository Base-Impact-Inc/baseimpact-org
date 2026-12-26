# Run 48 — 2026-12-26 — Dorothy Day band image optimization; deployed and verified

**What changed:**

- Added `public/assets/dorothy-day-band.webp` — 1600x1067, 176,752 bytes,
  center-cropped to the band's 3:2 frame, quality 75. `/grants/`, `/guide/`,
  and `/impact/` previously shared a 1920x1200 (358,326 bytes) photo in that
  band. The new file is 51% smaller and the same framing (the CSS already
  center-cropped the 4:3 original to 3:2 with `object-fit: cover`).
- The original stays in place for the two story-post thumbnails
  (`moving-elderly-neighbor-new-home.md` and `family-seeking-shelter-rent-funds.md`),
  which need the larger/portrait-friendly source.
- `tests/smoke.spec.mjs`: new test pins `/grants/`, `/guide/`, and `/impact/` to
  the new band asset and asserts the original is not referenced on those pages;
  it also checks the asset serves `200 image/webp`.

**Verification (real runs):**

- `npm run build` passes. `npm run deploy` (build + `cf deploy`) → Worker
  `2d2b9dc3-2fff-4c20-a74e-a3ac9c48773b` (previous `31ff48a6`). Uploaded the
  three page HTML files plus the new WebP; 153 assets already present.
- Production full suite: smoke **40/40** (incl. the new test), a11y **18/18**,
  directory **14/14**, intake **2/2**, operations **1/1**, links **9/9** —
  **84 passed, 0 failed, 0 skipped**.
- Built preview smoke: 34 passed, 6 skipped (PROD-only by design, incl. the new
  test). Preview intake was not meaningful: `astro preview` lacks the production
  D1/Turnstile bindings and returned 500; production intake is 2/2.
- Production Lighthouse (3-run median, clean):
  - `/grants/` **0.99 / LCP 2300 / TBT 50 / CLS 0** (was 0.93 / 3200 / 80 / 0)
  - `/guide/` **0.99 / LCP 2200 / TBT 60 / CLS 0** (was 0.93 / 3200 / 60 / 0)
  - `/impact/` **0.99 / LCP 2200 / TBT 60 / CLS 0** (was 0.93 / 3200 / 50 / 0)
  All within budget; the shared 358KB image is gone from the three band pages.
- `/api/stats` 229/14/24-7/`database`; D1 remote 229 resources, 0 pending help,
  0 pending submissions, 0 test rows. No data edits.
- The three built pages reference `dorothy-day-band.webp`; the original still
  serves for the post thumbnails.

**Git/blocker:** commit `ce54aa0` on `main` (fast-forward from
`perf/dorothy-day-band-image`), with this record committed on top.
`git push origin main` is blocked by the cron approval gate (no user present;
not retried by another route), so the remote sync and any CI/Dependabot run wait
for a human. Production carries and verifies the change. Local `main` is ahead
of `origin/main`; the exact count changes with each record commit, so it is not
tracked here.

**Recommendations:**

1. Human-push `main` (93 commits ahead of `origin/main`) and let
   Actions/Dependabot run (`gh` is not installed here).
2. Optional: `/contact/` and `/how-to-help/` still use a 1800x4000 portrait
   (204KB) in the 3:2 band; Lighthouse says 0.97/0.95 with LCP 2600, within
   budget, but a center-cropped band variant could shave that if desired. The
   crop may cut content at the top/bottom, so it needs a visual check.
3. The 14 dead resource URLs from the link audit remain manual review targets.
   Per the standing rule, production D1 was not edited; staff should update
   `service_url`/`source_url` (and `website` where the whole row is dead) through
   the normal data-entry/review process.
4. `/operations/` CLS 0.122 remains pre-existing (device-local PIN-gated tool).
5. Resolve or document-close report #1 (`res-1`, no reporter contact since
   2026-11-13).
6. Human decisions on the two empty gig/marketplace boards, staff data entry for
   the 8 never-verified candidates, the two co-location pairs, and the 5
   non-mobile no-phone rows (4 have websites).
7. Wishlist stock counts (19 `available: null`) or confirm intentional unstocked.
8. Optional `TURNSTILE_SECRET`; `CRM_OPPORTUNITIES_URL` only if the CRM feed is
   wanted instead of the Workforce Hub.
9. Directory SSR pagination stays on watch only: clean TBT 280ms (inside the
   previously recorded 290–420ms band; not worse). The directory remains the
   heaviest page.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the
`/operations/` shell-render CLS fix, report #1, the empty-boards decision, data
entry for the 8 candidates, the co-location decisions, wishlist stock counts,
Turnstile/CRM options, and directory SSR pagination (watch only; TBT 280ms
clean). Retired — the 358KB Dorothy Day image on `/grants/`, `/guide/`, and
`/impact/` (replaced by the 177KB 3:2 variant; the original remains for the two
post thumbnails); the picture-band CLS/LCP work from run 47 stays regression-tested.