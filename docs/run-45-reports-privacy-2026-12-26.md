# Run 45 — 2026-12-26 — reports contact redaction + `/reports/` CLS fix; deployed

**What changed:**

- `src/pages/api/report.ts`: the public GET no longer returns the reporter `email` column, and any email address inside a report's free-text `details` is replaced with `[contact redacted]` before the response. The structured field is still stored and still available to the review team through D1; it is simply not in the public representation.
- `src/pages/reports.astro`: removed the raw `Contact: <email>` render, added a bullet that reporter contact stays with the review team, and moved the static "How reports work" block above the dynamically loaded report list so loading reports no longer shifts the page below it.
- `tests/d1.spec.mjs`: new end-to-end test that posts a report carrying an email (in both the structured field and the free text) against the local D1 and asserts the GET drops the column and redacts the details.
- `tests/smoke.spec.mjs`: two production tests — `/api/report` must not contain an `email` key or any address, and `/reports/` must not render a raw contact and must carry the privacy note.

**Verification:**

- D1 harness (`scripts/test-d1.sh`): **8/8 pass**, including the new redaction test (posted `reporter@example.org` in both fields → the list has no `email` key, details contain `[contact redacted]`).
- Local `npm run test:all`: **76 passed, 0 failed, 5 skipped** (smoke 32; the skips are PROD-only by design).
- Production full suite `BASE_URL=https://baseimpact.org npm run test:all`: **81 passed, 0 failed, 0 skipped** (smoke 37 incl. both new reports tests, a11y 18, directory 14, intake 2, links 9, operations 1); exit 0.
- Build artifact: the worker bundle contains the redaction; the built `/reports/` HTML has the guidance block before `#reports-list` and no `Contact:` render.
- Deploy: `npm run deploy` (build + `cf deploy`) succeeded — Worker `0e4f78b7-1f2e-4855-afa2-edd927eb471a` (previous `70c91e53`; the directory lazy-Leaflet deploy was `f8892518`).
- Production probes: `/api/report` returns no `email` key; `/reports/` 200 with the privacy bullet and no `Contact:` render. The only address on the page is the organization's own `info@baseimpact.org` in its contact area, not a reporter's.
- Mobile Lighthouse, clean run with no parallel load (3-run median): `/reports/` **0.99 / LCP 900 / TBT 140 / CLS 0** (was 0.97 / 900 / 130 / **0.088** — the CLS failure is gone); home **1.00 / 1600 / 60 / 0**; directory **0.93 / 1700 / 290 / 0**. All within budget.
- D1 remote (read-only, no data edits): 229 resources, 0 pending help, 0 pending submissions, 0 test rows, 1 open report (`res-1`, null contact). The report row created by the new test was local only; the harness rebuilds local D1 each run.

**Git/blocker:** commit `6bc61f6` on `fix/reports-contact-privacy`, fast-forward merged to local `main` (**84 ahead, 0 behind**). `git push origin main` is blocked by the cron approval gate (no user present; not retried by another route), so the remote sync waits for a human. Production carries the change.

**Recommendations:**

1. Human-push `main` (84 commits) and let Actions/Dependabot run (`gh` is not installed here).
2. The `/reports/` privacy fix is in, but the page itself is still public and reachable by URL (it is not in the sitemap and has no `noindex`). If the review queue should be private rather than public-with-redaction, put it behind Cloudflare Access — that is the remaining human decision, not a code gap.
3. Resolve or document-close report #1 (`res-1`, no reporter contact since 2026-11-13).
4. Human decision on the two empty gig/marketplace boards (staff post real listings, or change `loadWorkBoard` to distinguish "table exists but empty" from "table missing").
5. Staff data entry for the eight never-verified candidates, or hold 033–040 through review/publish.
6. Human decisions on the two co-location pairs (`res-gas-brev-4`/`039`; whether `038` carries the co-location note).
7. Wishlist stock counts (19 `available: null`) or confirm intentional unstocked — the page already renders "Not reported" for null.
8. Optional `TURNSTILE_SECRET`; `CRM_OPPORTUNITIES_URL` only if the CRM feed is wanted instead of the Workforce Hub.
9. Directory SSR pagination stays on watch only: clean TBT is 290ms (previously 320ms), inside the 290–420ms band.

**Previous tasks:** still helpful — human push/Dependabot confirmation, the `/reports/` Access-vs-public decision (narrowed: redaction is done, Access remains a choice), the empty-boards decision, data entry for the 8 candidates, the co-location decisions, report #1, Turnstile/CRM options, directory SSR pagination (watch only). Retired — the `/reports/` "email may be exposed" gap (fixed and regression-tested end to end); the `/reports/` CLS failure (fixed by reordering static content above the dynamic list); the earlier assumption that the page's contact block was the only exposure path (the API column and free-text details were both covered); the idea that a docs-only run needed a deploy (this run had a real source change and deployed).

**Note on verification order:** the privacy fix was deployed and verified first, then the CLS reorder was built, deployed, and re-verified with a full production suite and Lighthouse, so both changes are live in the same Worker and the final suite covers the combined state.