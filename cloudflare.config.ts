import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	accountId: "17e3d98243fa07749e75a8073a6b46ba",
	worker: {
		name: "baseimpact-org",
		compatibilityDate: "2026-10-23",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			baseimpact_verify: bindings.d1({
				name: "baseimpact-verify",
				id: "d60b0270-bc07-445f-b4fc-da0bcaa2af24",
			}),
			SESSION: bindings.kv({
				id: "fbd1bc49ebdf4f4a88a75268c5d792bd",
			}),
			ASSETS: bindings.assets(),
		},
	},
});
