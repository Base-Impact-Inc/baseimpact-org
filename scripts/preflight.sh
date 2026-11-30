#!/usr/bin/env bash
# Static preflight for local work. Run inside the pinned CI image.
set -euo pipefail
cd /workspace

echo "== install =="
npm ci --no-audit --no-fund
echo "== build =="
npm run build

echo "== spelling =="
npx cspell --config cspell.json --no-progress \
  'src/**/*.{astro,ts,js,md,html}' 'docs/**/*.md' '*.md'

echo "== formatting =="
npx prettier --plugin=prettier-plugin-astro --check \
  'src/**/*.{astro,ts,js,css}' '*.json'

echo "== site-specific static checks =="
if node -e "process.exit(require('./package.json').scripts['verify:seo'] ? 0 : 1)" 2>/dev/null; then
  npm run verify:seo
fi
if node -e "process.exit(require('./package.json').scripts['test:reviews'] ? 0 : 1)" 2>/dev/null; then
  npm run test:reviews
fi

echo "== clean tree =="
git diff --exit-code
echo "PREFLIGHT OK"
