# Astro + Cloudflare Deployment Spec (Base Impact)

Single source of truth for how this site is built, verified, and published. Read this before
editing `src/`, running a build, or deploying. Violating these rules is what caused the
2026-11-26 directory outage (source edited, stale `dist/` deployed, wrong project targeted).

## 0. Domain (authoritative)

- **`baseimpact.org` is the ONLY production domain for this site.**
- `www.baseimpact.org` redirects to it. No other domains are attached to this site.
- Verify production changes against `https://baseimpact.org/...` with a cache-bust query
  (`?v=<timestamp>`). Do **not** verify against `*.pages.dev` preview URLs — those are stale
  or 404 and will give false readings.

## 1. The build → deploy → verify gate (never skip a step)

An edit to `src/` is **not** a deployed change. `wrangler pages deploy dist/client` uploads
whatever is already in `dist/`. If you did not rebuild, you deploy stale code.

```
1. npm run build                       # must pass; Node >= 22.23.4 on PATH
2. grep the BUILT output for your marker (NOT just the source):
     grep -c "<marker>" dist/server/chunks/directory_*.mjs   # SSR/prerender=false pages
     grep -c "<marker>" dist/client/_astro/*.js              # client scripts
     grep -c "<marker>" dist/client/<page>/index.html         # static pages
   If the marker is absent, the build did not include your change. Stop.
3. commit + push (git pull --rebase origin main first; never force-push)
4. wait for the git-connected project's Production deploy on main
5. curl https://baseimpact.org/<page>?v=<ts> and grep for the SAME marker
6. only then report done
```

Build timestamp check (quick stale-build detector):

```bash
stat -c '%y' src/components/DirectoryApp.astro   # source edit time
stat -c '%y' dist/server/chunks/directory_*.mjs   # built artifact time
```

**The artifact must be newer than the source.** If it isn't, you are about to deploy old code.

## 2. Node toolchain

Astro 7 hard-gates on Node >= 22.23.4. System node is older. Prepend for every npm/astro command:

```bash
export PATH=/home/eric/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH
```

## 3. Production target: Cloudflare Worker (NOT Pages)

`baseimpact.org` and `www.baseimpact.org` are **custom domains on the Worker**
`baseimpact-org` (verified via Cloudflare API `workers/scripts/baseimpact-org/domains`).
The two Pages projects (`baseimpact-org`, `baseimpact-org-git`) only serve
`*.pages.dev` preview URLs and do **not** update the custom domain.

**Release procedure (only correct path):**

```bash
npm run build
npx wrangler deploy            # deploys the baseimpact-org Worker -> baseimpact.org
curl -s 'https://baseimpact.org/directory/?v=<ts>' | grep '<marker>'
```

Git push to `main` is for version control and the Pages CI; it does **not** deploy the Worker.
Do not rely on `wrangler pages deploy` for production.

## 4. Editing complex components without breaking them

`src/components/DirectoryApp.astro` renders a **single** `#resource-grid`; the mobile layout is
the same grid under responsive CSS. `public/js/directory.js` queries these IDs (each exactly
once in the SSR HTML; the JS silently no-ops if missing) — the verified list and the retired
two-grid IDs are in `docs/directory-contract.md`:

`clear-all-filters`, `clear-saved`, `county-filter`, `distance-mode`, `empty-state`,
`export-saved`, `filter-bar`, `filter-collapse`, `filter-summary-count`, `filter-toggle`,
`load-more`, `load-sentinel`, `load-spinner`, `load-status`, `location-status`,
`map-container`, `map-legend`, `open-now`, `pagination`, `print-list`, `radius-select`,
`resource-data`, `resource-grid`, `results-count`, `save-all-btn`, `saved-bar`,
`saved-count`, `search-clear`, `search-input`, `sort-select`, `state-filter`,
`use-location-btn`, `view-list`, `view-map`, `viewing-text`, `zip-input`

Retired from the older dual structure and must not come back:
`resource-grid-mobile`, `mobile-list`, `mobile-map`, `map-container-mobile`,
`map-legend-mobile`, `results-count-mobile`, `load-more-mobile`, `pagination-mobile`,
`empty-state-mobile` (and the dead `#clear-all-filters-mobile` lookup).

Rules:

- **Start from a clean baseline.** Before a structural edit, capture the last known-good
  version: `git show <good-commit>:src/components/DirectoryApp.astro > /tmp/baseline.astro`.
  Edit that, then verify counts, rather than stacking patches on a drifted working tree.
- **Never duplicate interactive IDs.** After every edit:
  `grep -c 'id="resource-grid"' src/components/DirectoryApp.astro` must be 1, and every
  core ID in `docs/directory-contract.md` must be 1. The retired `*-mobile` IDs must be 0.
  `tests/directory.spec.mjs` "single-grid contract" enforces this.
- **Never nest a script inside a `<script src=...>` tag.** Inline JS must be its own
  `<script is:inline>` block. A `<script src="...">` with body content does not execute.
- **One grid.** Mobile is the same `#resource-grid` under responsive CSS; don't add a second
  grid or reintroduce `*-mobile` IDs. Any card change applies to that one grid.
- **One resource per row:** use `grid-cols-1` (not `sm:grid-cols-2 lg:grid-cols-3`) and full
  width. A 3-column grid inside the `1fr` half of a `1fr_420px` split is what produced the
  "narrow cards, address won't wrap" complaint. Remove the split if a single full-width list
  is wanted; do not leave a filter/map beside the list.
- **Addresses must wrap:** `overflow-wrap: anywhere` + `min-width: 0` on grid children.

## 5. Interactive features: add server-side, not as inline browser hacks

The ZIP geocoder must be an Astro API route, not a browser `fetch` to a third party. Direct
browser fetches to external geocoders fail with opaque errors even when `curl` works.

- Route: `src/pages/api/geocode.ts` with `export const prerender = false`
- Validate 5-digit ZIP server-side, fetch upstream, return normalized JSON
- Client calls `/api/geocode?zip=...` (same origin), never the third party directly
- Smoke-test: `curl 'https://baseimpact.org/api/geocode?zip=32754'`

## 6. Data changes (D1)

- Migrations in `migrations/`; apply to **both** local and remote:
  `npx wrangler d1 execute baseimpact-verify --local --file <f>` and `--remote`.
- Never wrap seeds in `BEGIN`/`COMMIT` — wrangler rejects explicit transactions.
- Seeding changes data, not the worker. If live rows look stale, rebuild+redeploy first, then
  verify remote row count with `wrangler d1 execute ... --remote` and grep the live page.
- The bundled seed covers `resources` only. `wishlist_inventory` / `wishlist_giveaways` are not
  seeded locally, so the wishlist API routes return 500 in `astro dev` / `astro preview` until
  local D1 has those tables. Production returns 200 with the real inventory; verify the live
  `/api/wishlist-status` before calling a local 500 a production regression.

## 6b. Intake forms: Turnstile and the review-gated fallback

`/api/help-request`, `/api/resource-registration`, `/api/contact`, and `/api/report`
read an optional `TURNSTILE_SECRET` from the Worker environment. The behavior is
explicit and differs by whether that secret is set:

- **Secret set:** the API verifies the Turnstile token server-side. A missing or failed
  check returns an error (403/400 depending on the endpoint) and stores nothing. The
  widget may still render its challenge.
- **Secret unset (production today):** the API does not verify the token. It still
  validates fields, enforces a per-IP rate limit (5/hour for help/resource submissions;
  the contact/report endpoints have their own limits), and stores the submission: help
  requests and resource submissions as `pending` for staff review
  (`node scripts/review-submissions.mjs`), and contact messages/report rows in their
  tables. Nothing is published to the directory from these paths.

This is the **review-gated fallback**, not bot-proofing. Without a secret, automated
submissions can reach the queue; the queue and rate limit are the control. With a
secret, bots are filtered at the edge but a legitimate submission without a valid token
is rejected. The tradeoff is intentional and documented so nobody mistakes a pending row
for a published listing or a failed form for a broken endpoint.

To enforce bot checking: set `TURNSTILE_SECRET` (and keep the widget site key configured
in `TurnstileWidget.astro`), rebuild/redeploy, then re-run `test:intake` (2/2) and a real
submit. Until then, keep the fallback and monitor pending rows. Do not claim the forms
are bot-proof in copy or handoffs while the secret is unset.

## 7. Pre-deploy checklist (copy into every deploy)

```
[ ] Node >= 22.23.4 on PATH
[ ] npm run build passes
[ ] grep built artifact for my marker (dist/, not just src/)
[ ] artifact mtime > source mtime
[ ] interactive ID counts are 1 (no duplicates)
[ ] no script nested in a script-with-src
[ ] git pull --rebase; push to main (never force)
[ ] git status --short reviewed; dist/ not staged (gitignored)
[ ] curl https://baseimpact.org/<page>?v=<ts> | grep marker
```

## 8. Why this doc exists

2026-11-26: directory "fix" shipped but the live page still showed the old 3-column grid.
Cause: source edited after the last build; `dist/` was 9h stale; wrong Pages project targeted.
Fix: rebuild, verify artifact, push to git-connected project, verify custom domain. Prevention:
this spec + the `astro-cloudflare-site` skill updates.
