globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_COXxpbMV.mjs";
import { env } from "cloudflare:workers";
// src/pages/api/analytics.ts
var analytics_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
async function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" }
	});
}
var POST = async ({ request }) => {
	const cf = env;
	try {
		const body = await request.json();
		const query = body.query?.trim() ?? "";
		const resultsCount = typeof body.results_count === "number" ? body.results_count : 0;
		if (!query || query.length < 2 || query.length > 200) return json({ error: "Invalid query" }, 400);
		const db = cf.baseimpact_verify;
		if (!db) return json({ error: "Server error" }, 500);
		await db.prepare("INSERT INTO search_logs (query, results_count) VALUES (?, ?)").bind(query, resultsCount).run();
		return json({ ok: true });
	} catch {
		return json({ error: "Server error" }, 500);
	}
};
var GET = async ({ url }) => {
	const cf = env;
	const limit = Math.min(parseInt(url.searchParams.get("limit") || "50", 10) || 50, 200);
	try {
		const db = cf.baseimpact_verify;
		if (!db) return json({
			error: "Server error",
			searches: []
		}, 500);
		return json({ searches: (await db.prepare(`SELECT query,
                COUNT(*) AS search_count,
                AVG(results_count) AS avg_results,
                MAX(created_at) AS last_searched
         FROM search_logs
         GROUP BY query
         ORDER BY search_count DESC, last_searched DESC
         LIMIT ?`).bind(limit).all()).results || [] });
	} catch {
		return json({
			error: "Server error",
			searches: []
		}, 500);
	}
};
// \0virtual:astro:page:src/pages/api/analytics@_@ts
var page = () => analytics_exports;
export { page };

//# sourceMappingURL=analytics_Pawwz-IU.mjs.map