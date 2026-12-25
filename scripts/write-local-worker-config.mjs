// Wrangler 4.171 can't run the `cf` CLI's generated worker.config.json
// (it uses the newer `manifest.mainModule` shape), and the Astro 7 adapter no
// longer emits dist/server/wrangler.json. The build still emits a bundled entry
// under .cloudflare/output, so generate a normal wrangler config for local D1
// runs from the bindings in wrangler.jsonc.
import { readFileSync, writeFileSync } from 'node:fs';

const stripJsonc = (text) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
    .replace(/,(\s*[}\]])/g, '$1');

const cfg = JSON.parse(stripJsonc(readFileSync('wrangler.jsonc', 'utf8')));
const out = '.cloudflare/output/v1/workers/default';

const local = {
  name: cfg.name,
  main: `${out}/bundle/entry.mjs`,
  assets: { directory: `${out}/assets`, binding: 'ASSETS' },
  compatibility_date: cfg.compatibility_date,
  compatibility_flags: cfg.compatibility_flags,
  d1_databases: cfg.d1_databases,
  kv_namespaces: cfg.kv_namespaces,
};

writeFileSync('local.dev.json', `${JSON.stringify(local, null, 2)}\n`);
console.log('wrote local.dev.json for wrangler dev');