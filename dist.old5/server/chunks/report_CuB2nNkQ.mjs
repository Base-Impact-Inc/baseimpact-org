globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_COXxpbMV.mjs";
import { env } from "cloudflare:workers";
// src/pages/api/report.ts
var report_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var ISSUE_TYPES = /* @__PURE__ */ new Set([
	"wrong-phone",
	"wrong-address",
	"wrong-hours",
	"closed-or-moved",
	"not-real-resource",
	"other"
]);
var MAX_REPORTS_PER_HOUR = 5;
async function hashIp(ip) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function verifyTurnstile(token, secret, ip) {
	try {
		return (await (await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({
				secret,
				response: token,
				remoteip: ip
			})
		})).json()).success === true;
	} catch {
		return false;
	}
}
async function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" }
	});
}
var POST = async ({ request, clientAddress }) => {
	const cf = env;
	try {
		const body = await request.json();
		const resourceId = body.resource_id?.trim() ?? "";
		const resourceName = body.resource_name?.trim() ?? "";
		const issueType = body.issue_type?.trim() ?? "";
		const details = body.details?.trim() ?? "";
		const email = body.email?.trim() ?? "";
		const turnstileToken = body.turnstile_token?.trim() ?? "";
		if (!resourceId || !issueType) return json({ error: "Resource and issue type are required" }, 400);
		if (!ISSUE_TYPES.has(issueType)) return json({ error: "Invalid issue type" }, 400);
		const db = cf.baseimpact_verify;
		if (!db) return json({ error: "Server error" }, 500);
		if (!await db.prepare("SELECT id FROM resources WHERE id = ?").bind(resourceId).first()) return json({ error: "Resource not found" }, 404);
		const clientIp = clientAddress || request.headers.get("cf-connecting-ip") || "unknown";
		if (cf.TURNSTILE_SECRET) {
			if (!turnstileToken || !await verifyTurnstile(turnstileToken, cf.TURNSTILE_SECRET, clientIp)) return json({ error: "Verification failed" }, 403);
		}
		const ipHash = await hashIp(clientIp);
		if (((await db.prepare(`SELECT COUNT(*) AS count FROM rate_limits
         WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`).bind(ipHash, "report").first())?.count ?? 0) >= MAX_REPORTS_PER_HOUR) return json({ error: "Too many reports. Please try again later." }, 429);
		await db.prepare("INSERT INTO resource_reports (resource_id, resource_name, issue_type, details, email) VALUES (?, ?, ?, ?, ?)").bind(resourceId, resourceName || resourceId, issueType, details || null, email || null).run();
		await db.prepare("INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)").bind(ipHash, "report").run();
		return json({ ok: true });
	} catch {
		return json({ error: "Server error" }, 500);
	}
};
var GET = async ({ url }) => {
	const cf = env;
	const status = url.searchParams.get("status") || "all";
	try {
		const db = cf.baseimpact_verify;
		if (!db) return json({
			error: "Server error",
			reports: []
		}, 500);
		let sql = "SELECT * FROM resource_reports";
		const binds = [];
		if (status !== "all") {
			sql += " WHERE status = ?";
			binds.push(status);
		}
		sql += " ORDER BY created_at DESC";
		const stmt = db.prepare(sql);
		return json({ reports: (binds.length ? await stmt.bind(...binds).all() : await stmt.all()).results || [] });
	} catch {
		return json({
			error: "Server error",
			reports: []
		}, 500);
	}
};
// \0virtual:astro:page:src/pages/api/report@_@ts
var page = () => report_exports;
export { page };

//# sourceMappingURL=report_CuB2nNkQ.mjs.map