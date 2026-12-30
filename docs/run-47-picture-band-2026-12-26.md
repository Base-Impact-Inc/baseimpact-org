# Run 47 — 2026-12-26 — picture band layout stability + eager band images; deployed

**What changed:**

- `src/styles/global.css`: `.picture-band` now reserves a 3:2 box (capped at
  `40vh`) with `position: relative`, and the image is `position: absolute;
  inset: 0` inside it. Previously the band's height came from the lazy image,
  so when a photo decoded the page jumped up ~22px at the top and ~77px on
  mobile (`/wishlist/` measured CLS 0.056; `/technology-access/` LCP 3600ms).
  The reserved box is now independent of the photo's aspect ratio and decode
  timing. All 18 picture-band pages use this component; 17 of them newly load
  eagerly (the 18th, `/apply/`, already did).
- 17 pages: the band image is now `loading="eager" fetchpriority="high"`
  (impact, partners, connect, guide, how-to-help, ai-hardware-campaign,
  wishlist, contact, donate, about, financials, volunteer, programs,
  technology-access, grants, purpose, join). `/apply/` was already eager.
  The band is the first content after the header on every one of these pages,
  so eager/high priority is correct rather than speculative.
- Five pages swap to band-optimized WebP variants:
  - `food-pantry-volunteers-band.webp` — 1600x722, 77,430 bytes (was the
    2400x1083, 153,478-byte original) on `/wishlist/`, `/donate/`,
    `/programs/`, `/financials/`.
  - `device-repair-tech-band.webp` — 1152x768 center-cropped to the band's
    3:2 frame, 150,094 bytes (was the 1152x1536 portrait, 243,810 bytes) on
    `/technology-access/`.
  The originals remain in use for other pages (`/`, `/programs/resource-guide/`,
  etc.), where a larger/cropped rendition may still be appropriate.
- `tests/smoke.spec.mjs`: new regression test blocks the band WebP, asserts the
  band is exactly the reserved 3:2 box (capped 40vh) before the image loads,
  and asserts the height is unchanged after it loads. Verified it fails on the
  old CSS: `/wishlist/` at 390x844 measured 161.5px instead of the reserved
  238.7px (the ~77px shift), so the test guards the actual regression.

**Verification:**

- `npm run build` passes; deploy succeeded.
- Local `npm run test:all` (dev): **77 passed, 0 failed, 6 skipped** —
  smoke 33 (incl. the new test), a11y 18, directory 14, intake 2, links 9,
  operations 1.
- Built preview (`BASE_URL=http://localhost:4321`): smoke + a11y + directory
  **65 passed, 0 failed, 6 skipped** (the skips are PROD-only tests by design).
- Production `BASE_URL=https://baseimpact.org npm run test:all`: smoke **39/39**
  (incl. the new picture-band test), a11y **18/18**, directory **14/14**,
  intake **2/2**, operations **1/1**, links **9/9** — **83 passed, 0 failed,
  0 skipped**.
- D1 harness `scripts/test-d1.sh`: **10/10** (unchanged; no D1 edits in this run).
- Deploy: `npm run deploy` (build + `cf deploy`) → Worker
  `31ff48a6-4933-4b32-ac42-cba39957d67b` (previous `77e9b6af`). New static
  assets: the two band WebP variants; the worker script + CSS bundle updated.
- Production Lighthouse (3-run median, clean run):
  - `/wishlist/` **0.99 / LCP 1900 / TBT 70 / CLS 0** (was 0.98 / 2300 / 60 /
    **0.056**)
  - `/technology-access/` **0.98 / LCP 2300 / TBT 100 / CLS 0** (was 0.90 /
    3600 / 110 / **0.034**)
  - `/donate/` **0.98 / LCP 2000 / TBT 70 / CLS 0**; `/programs/` **1.00 /
    LCP 1700 / TBT 60 / CLS 0**
  - home **1.00 / 1600 / 50 / 0**; directory **0.93 / 1700 / 280 / 0.001**
  All within budget; both previously failing pages are at CLS 0.
- New assets serve `200 image/webp` at 77,430 and 150,094 bytes with normal
  cache headers. Build artifact: the four band pages' built HTML references the
  `-band.webp` files, and the built CSS contains the `aspect-ratio` rule.
- `/api/stats` 229/14/24-7/`database`; D1 remote 229 resources, 0 pending help,
  0 pending submissions, 0 test rows, 1 open report. Review script: 0 pending,
  8 never-verified candidates, 14 no-phone rows, 1 open report. No data edits.
- `/jobs-training/`: 110 roles from the Workforce Hub, 18 rendered ("Showing
  18 of 110"); `CRM_OPPORTUNITIES_URL` unset; `/workforce/` 200 (307 from
  `/workforce`), `/find-work/` 200.
- `npm audit` 0 (local + prod).

**Git/blocker:** commit `05e139e` on
`perf/picture-band-layout-stability`, fast-forward merged to local `main`
(**88 ahead, 0 behind** of `origin/main`). `git push origin main` is blocked
by the cron approval gate (no user present; not retried by another route), so
the remote sync and any CI/Dependabot run wait for a human. Production carries
and verifies the change.

**Recommendations:**

1. Human-push `main` (88 commits) and let Actions/Dependabot run (`gh` is not
   installed here).
2. `/operations/` CLS 0.122 is unchanged and pre-existing (client-rendered
   app shell into an empty `#ops-app`, internal PIN-gated staff tool). Fixing
   it means server-rendering the PIN/setup shell with one source of truth the
   client reuses; low risk if done that way. Not a regression from this run.
3. Resolve or document-close report #1 (`res-1`, no reporter contact since
   2026-11-13).
4. Human decision on the two empty gig/marketplace boards (staff post real
   listings, or distinguish "table exists but empty" from "table missing").
5. Staff data entry for the eight never-verified candidates, or hold 033–040
   through review/publish.
6. Human decisions on the two co-location pairs (`res-gas-brev-4`/`039`;
   whether `038` carries the co-location note).
7. Wishlist stock counts (19 `available: null`) or confirm intentional
   unstocked — the page renders "Not reported" for null.
8. Optional `TURNSTILE_SECRET`; `CRM_OPPORTUNITIES_URL` only if the CRM feed
   is wanted instead of the Workforce Hub.
9. Directory SSR pagination stays on watch only: clean TBT is now 280ms
   (inside the 290–420ms band from prior records; not worse). The directory is
   still the heaviest page.
10. The new smoke test pins the 3:2 band contract. If a future band needs a
    different aspect ratio or cap, update the CSS and this test together; the
    test intentionally fails on the old self-sizing CSS.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the
`/operations/` shell-render CLS fix, report #1, the empty-boards decision,
data entry for the 8 candidates, the co-location decisions, wishlist stock
counts, Turnstile/CRM options, and directory SSR pagination (watch only;
TBT 280ms clean). Retired — the picture-band CLS failure on `/wishlist/`
(0.056 → 0) and the `/technology-access/` LCP (3600 → 2300), now
regression-tested with a test that fails on the old CSS; the oversized
2400x1083/1152x1536 band images on those five pages (replaced with 1600x722 /
1152x768 variants; originals retained for other page uses). The `/operations/`
CLS remains a separate known item, not a regression.