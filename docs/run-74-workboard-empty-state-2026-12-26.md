# Run 74 — work boards: open-but-empty vs missing table

**What changed**
- `src/lib/work-board/load.ts`: added `loadOpen()` so a successful zero-row query returns `rows: []` with source `'empty'`, while a missing/unreachable table or D1 binding returns `null`/`'snapshot'` and falls back to bundled samples. The old code mapped zero rows to `null` and fell back to samples — that was the bug. Removed the unused `tryLoad` helper.
- `src/lib/work-board/types.ts`: added `WorkBoardSource = 'database' | 'snapshot' | 'empty'`.
- `src/components/WorkBoard.astro`: accepts `empty`; the header now says “No open listings yet.” instead of `0 open ...`; samples/sample dates only for `snapshot`; the existing empty state remains.
- `tests/smoke.spec.mjs`: the `/find-work/` board test accepts live rows, clearly labelled samples, or an explicit empty state; it asserts no cards/articles in the empty case. The old comment/expectation that empty meant samples is corrected.
- `docs/run-74-workboard-empty-state-2026-12-26.md` (new) + `docs/CHANGE-LOG.md`.

**Verification**
- Build passes.
- Production full suite after deploy: green (`103/0/0`); the `/find-work/` empty-state test passes against production D1, which has 0 open gigs/items.
- Full-site a11y sweep: **70/70 pages clean**.
- Live checks after deploy: `/find-work/` and `/trade/` each show one empty-state line, **0** sample labels, **0** Sample badges, and **0** `<article>` cards; no sample listings.
- Deployed Worker `62b4650f-a899-48a7-b8ae-26e4afef0277`; build artifact contains the `empty` path.
- `/api/stats` remains 229 resources / 14 service types / 24-7 / `database`; D1 0 open gigs/items, 0 pending help/submissions, 0 test rows. No data edits.

**Git/blocker**
- Code commit `d534c51` on `fix/workboard-empty-state`, ff-merged to local `main`; docs commit and push follow. The pre-existing uncommitted `scripts/a11y-sweep-serve.mjs` change is left out of this commit.
- The 5-minute cron job remains paused — the resume was declined on the schedule card, so it was not retried. Direct work continues here.