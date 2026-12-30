#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

npm run build

# Start from a clean local D1 so the fixture counts are deterministic.
rm -rf .wrangler/state

npx wrangler d1 migrations apply baseimpact-verify --local

npx wrangler d1 execute baseimpact-verify --local \
  --file tests/fixtures/d1-seed.sql >/dev/null

npx playwright test --config playwright.d1.config.mjs

# Leave local D1 with the full bundled listing so a subsequent
# `npm run test:directory` doesn't read the 5-row CI fixture as the database.
npx wrangler d1 execute baseimpact-verify --local --command "DELETE FROM resources;" >/dev/null
LOCAL=1 node scripts/seed-resources.mjs >/dev/null