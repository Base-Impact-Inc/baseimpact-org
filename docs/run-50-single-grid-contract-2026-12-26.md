# Run 50 — 2026-12-26 — single directory grid: remove dead mobile lookup, pin the contract; deployed

**What changed:**

- `public/js/directory.js`: removed the `clearAllFiltersBtnMobile` lookup for
  `#clear-all-filters-mobile`, an ID that exists nowhere in the template (always
  `null`). The mobile filter sheet reuses `#clear-all-filters`; the dead lookup
  is gone and the single listener stays where it was. No behavior change.
- `tests/directory.spec.mjs`: new "single-grid contract" test — every core ID the
  client queries renders exactly once, the nine retired `*-mobile` grid/list/map
  IDs are absent, and `#clear-all-filters` is attached.
- `docs/directory-contract.md` (new): the verified single-grid contract, the full
  client-queried ID list, the runtime transit-panel IDs, and the rule that the
  mobile layout is the same grid under responsive CSS.
- `docs/CHANGE-LOG.md`: this record + the forty-eighth/fiftieth status lines.

**Verification (real runs):**

- `npm run build` passes. Local `npm run test:all`: **80 passed, 0 failed, 4
  skipped** (smoke 35, a11y 18, directory 15 incl. the new test, intake 2,
  links 9, operations 1).
- Production full suite before and after deploy: **86 passed, 0 failed, 0 skipped**
  (smoke 41, a11y 18, directory 15, intake 2, links 9, operations 1).
- `npm run deploy` (build + `cf deploy`) → Worker
  `1e6682a3-25d3-4e83-b7a2-68aa3e43d988` (previous `2d2b9dc3`); only
  `/js/directory.js` was re-uploaded. Live asset re-fetched: 0
  `clearAllFiltersBtnMobile` references, 1 `clearAllFiltersBtn` listener.
- `/api/stats`: 229 resources, 14 service groups, 24/7, `database`. D1 remote:
  229 resources, 0 pending help, 0 pending submissions, 1 open report (`res-1`).
  No data edits. `/jobs-training/` and `/operations/` 200.
- Mobile Lighthouse, clean 3-run median: home **1.00 / LCP 1600 / TBT 60 / CLS 0**;
  directory **0.93 / 1700 / 290 / 0.003** (unchanged; the JS cleanup is
  behavior-neutral). Directory remains the only page below 1.00, TBT inside the
  250–310ms band.
- `npm audit --omit=dev`: 0.

**Git/blocker:** commit `073aaea` on `fix/single-grid-contract`, fast-forward
merged to local `main`; `git push origin main` is blocked by the cron approval
gate (no user present), so the remote sync waits for a human. Production carries
and verifies the change.

**Recommendations:** (1) human-push `main` so Actions/Dependabot run; (2) a human
should update the stale ID list in `AGENTS.md` (it still names the retired
`*-mobile` grid IDs and the two-grid rule) — that file is protected from
automated writes; `docs/directory-contract.md` carries the verified contract
until then; (3) directory SSR pagination stays on watch (TBT 290ms, 0.93);
(4) data hygiene: 8 never-verified candidates, 14 no-phone rows, open report
`res-1` — human review, no invented data; (5) `/operations/` CLS 0.122
(server-render the PIN/setup shell); (6) Turnstile/CRM options; (7) wishlist
stock counts or confirm intentional.

**Previous tasks:** still helpful — human push/Dependabot, the `AGENTS.md` contract
correction (blocked: protected file), data entry for the 8 candidates, the
co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination
(watch), `/operations/` shell-render CLS, wishlist stock counts. Retired — the
dead `#clear-all-filters-mobile` lookup (removed, regression-tested); the stale
two-grid contract in the old docs (superseded by `docs/directory-contract.md`).