globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_COXxpbMV.mjs";
import { env } from "cloudflare:workers";
// src/pages/api/technology-access.ts
var technology_access_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var NEEDS = /* @__PURE__ */ new Set([
	"phone",
	"tablet",
	"laptop",
	"hotspot",
	"skills",
	"service",
	"other"
]);
var MAX_PER_HOUR = 10;
async function hashIp(ip) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
	return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json" }
	});
}
async function checkTurnstile(token, secret, ip) {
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
var POST = async ({ request, clientAddress }) => {
	const cf = env;
	try {
		const form = await request.formData();
		const name = String(form.get("name") ?? "").trim();
		const contact = String(form.get("contact") ?? "").trim();
		const need = String(form.get("need") ?? "").trim();
		const situation = String(form.get("situation") ?? "").trim();
		const noId = form.get("no_id") === "yes" ? 1 : 0;
		const turnstileToken = String(form.get("cf-turnstile-response") ?? "").trim();
		if (!name || !need) return json({ error: "Name and what you need are required" }, 400);
		if (!NEEDS.has(need)) return json({ error: "Invalid request type" }, 400);
		const db = cf.baseimpact_verify;
		if (!db) return json({ error: "Server error" }, 500);
		const clientIp = clientAddress || request.headers.get("cf-connecting-ip") || "unknown";
		if (cf.TURNSTILE_SECRET && !await checkTurnstile(turnstileToken, cf.TURNSTILE_SECRET, clientIp)) return json({ error: "Verification failed" }, 403);
		const ipHash = await hashIp(clientIp);
		if (((await db.prepare(`SELECT COUNT(*) AS count FROM rate_limits
         WHERE ip_hash = ? AND action = ? AND created_at > datetime('now', '-1 hour')`).bind(ipHash, "technology_access").first())?.count ?? 0) >= MAX_PER_HOUR) return json({ error: "Too many requests. Please try again later." }, 429);
		await db.prepare("INSERT INTO device_requests (name, contact, need, situation, no_id) VALUES (?, ?, ?, ?, ?)").bind(name.slice(0, 200), contact.slice(0, 200) || null, need, situation.slice(0, 2e3) || null, noId).run();
		await db.prepare("INSERT INTO rate_limits (ip_hash, action) VALUES (?, ?)").bind(ipHash, "technology_access").run();
		return new Response(null, {
			status: 303,
			headers: { Location: "/technology-access?submitted=1" }
		});
	} catch {
		return json({ error: "Server error" }, 500);
	}
};
// \0virtual:astro:page:src/pages/api/technology-access@_@ts
var page = () => technology_access_exports;
export { page };

//# sourceMappingURL=technology-access_BQ_n97hV.mjs.map