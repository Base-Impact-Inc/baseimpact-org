# Base Impact — website

Workforce, technology, and practical help resources for Brevard, Volusia, and Orange County, Florida.
The resource directory at `/directory` reads a live Cloudflare D1 database, sorts by distance,
and offers search, ZIP/GPS lookup, filters, a List/Map toggle, saved items, and print/CSV export.

Live site: **https://baseimpact.org** (the only production domain).

## Quick start

Requires Node >= 22.23.4 (`.node-version` is 26.12.1). If your node is older:

```sh
export PATH=/home/eric/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH
npm install
npm run dev        # http://localhost:4321
```

In dev, D1 bindings are unavailable, so the directory falls back to bundled snapshot data.

<<<<<<< HEAD
The bundled seed (`scripts/seed-resources.mjs`) covers the `resources` table only.
The wishlist tables (`wishlist_inventory`, `wishlist_giveaways`) exist in remote D1
and are not seeded locally, so `/api/wishlist-status` and `/api/wishlist-vote` return
500 in local dev/preview until those tables exist in your local D1. That is local-only:
production returns 200 (19 inventory rows, 0 with a staff-entered count, 1 giveaway).
Check the live endpoints before treating a local 500 as a regression.
=======
## Workforce, grants, and the AI incubator

- `/workforce` — day work, temp labor, temp agencies, job-search help, and a job-source index.
- `/work-sources` — 39 sources with search and filters: day labor, temp agencies, job boards, and career help.
- `/programs` — the nine current programs, including the AI Business Incubator pilot.
- `/programs/ai-business-incubator` — the six-week small-business AI incubator pilot.
- `/grants` — grant search starters, program summaries, and funder-facing impact notes for Base Impact Inc.
>>>>>>> origin/main

## Commands

| Command                             | Action                                                |
| ----------------------------------- | ----------------------------------------------------- |
| `npm run dev`                       | Local dev server at localhost:4321                    |
| `npm run build`                     | Build to `dist/` — must pass before deploying         |
| `npm run preview`                   | Preview the built site locally                        |
| `npm run db:seed` / `db:seed:local` | Seed resource data to remote / local D1               |
| `npm run db:import-third-party`     | Import provider-sourced resources (verify rows first) |

## Deploying

`baseimpact.org` is served by the Cloudflare **Worker** `baseimpact-org`. After a successful
build, `npx wrangler deploy` publishes it. Pushing to `main` does not deploy production, and
`wrangler pages deploy` only updates preview URLs. See `docs/ASTRO-CLOUDFLARE-SPEC.md`.

## Project layout

```
src/pages/         routes (directory.astro is SSR; API routes under api/)
src/components/    Astro components (DirectoryApp, ResourceCard, …)
src/layouts/       Base layout
src/lib/resources/ data, loading (D1), processing, types
src/content/       posts, photos, events (content collections)
public/            static assets, images, /js/directory.js, /js/report.js
migrations/        D1 schema migrations
docs/              specs, change log, design + a11y research
legal/             nonprofit governance and grant documents
```

## Documentation

- **AGENTS.md** — instructions for coding agents (build/deploy/verify rules)
- **README.md** — this file (human quickstart)
- **CONTRIBUTING.md** — how to contribute
- **PRD.md / PRODUCT.md / STRATEGIC-DIRECTION.md** — product and strategy
- **docs/ASTRO-CLOUDFLARE-SPEC.md** — build → verify → deploy gate, D1 rules
- **docs/CHANGE-LOG.md** — changes and verification of fixes
- **MISSION-NOTES.md** — plain-language goals, wants, wishlist, tasks, and ideas
- **docs/directory-database.md** — directory DB schema and seeding
- **docs/design-recommendations.md** — design research and motion rules
- **docs/impact-log.md** — impact stories told and pending
- **docs/accessibility-compliance-report.md** — accessibility baseline
- **legal/** — bylaws, policies, grants, board records

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
