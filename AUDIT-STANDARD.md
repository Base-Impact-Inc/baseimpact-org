# Website audit standard

Every production site in this workspace uses the same audit layers. A push to
`main` only deploys after the `verify` job passes.

## Blocking (must pass before deploy)

| Check                 | Tool                                          | Command                                                              |
| --------------------- | --------------------------------------------- | -------------------------------------------------------------------- |
| Build                 | Astro                                         | `npm run build`                                                      |
| Structured data / SEO | repo scripts                                  | `npm run verify:seo` where present (JSON-LD, NAP, FAQ, schema match) |
| Spelling              | cspell 10.6.0 (pinned)                        | `npx cspell --config cspell.json ...`                                |
| Formatting / spacing  | Prettier 3.10.1 + Astro plugin 1.1.2 (pinned) | `npx prettier --plugin=prettier-plugin-astro --check ...`            |
| Clean tree            | git                                           | `git diff --exit-code`                                               |

## Report-only (review the log, do not block yet)

| Check                     | Tool                                                 | Notes                                                                                                                                     |
| ------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Broken links              | Lychee (digest-pinned)                               | Checks built `dist/`                                                                                                                      |
| Vulnerabilities / secrets | Trivy (digest-pinned)                                | Advisory scan                                                                                                                             |
| Accessibility             | Pa11y / axe                                          | Browser-based; needs Chrome. CI job may skip if unavailable.                                                                              |
| WCAG 2.2 AA / AAA / ADA   | local Playwright scripts                             | `scripts/a11y-*.cjs` on baseimpact; run against a local server. AAA is best-effort, not a deploy gate.                                    |
| Directory filters         | Playwright smoke scripts                             | `node scripts/smoke-directory-filter.mjs`, `smoke-directory-filters.mjs`, `smoke-directory-mobile.mjs` against a local or production URL. |
| AEO / AIEO                | JSON-LD + robots.txt + sitemap + `llms.txt`          | Structured data is blocking; `llms.txt` presence is advisory.                                                                             |
| Compliance                | privacy/terms pages, cookie consent, NAP consistency | NAP is blocking where the repo has the check.                                                                                             |
| Design                    | manual visual review                                 | No automated visual diff yet.                                                                                                             |

## Run locally before pushing

```sh
bash scripts/audit-local.sh
```

This runs the exact pinned CI image (`ghcr.io/catthehacker/ubuntu@sha256:f46a11de…`,
Node 24, git, Python 3.10), so local results match the runner. The script
installs dependencies, builds, checks spelling and formatting, runs the
site-specific SEO scripts, and asserts a clean tree.

A `pre-push` hook runs the same script. Set `SKIP_AUDIT=1` only for an emergency
push; the CI gate still applies.

## Dictionary policy

`cspell.json` contains project vocabulary (place names, brands, acronyms). Add
legitimate terms there rather than lowering the checks. Fix real typos in the
source. Docs are spelling-checked but not formatting-checked.
