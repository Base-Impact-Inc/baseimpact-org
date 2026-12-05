globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_COXxpbMV.mjs";
// src/pages/api/stories.ts
var stories_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	try {
		const { name, email, story, consent } = await request.json();
		if (!name || !email || !story || !consent) return new Response(JSON.stringify({ error: "Missing required fields" }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		let db;
		try {
			const { env } = await import("cloudflare:workers");
			db = env?.baseimpact_verify;
		} catch {
			db = void 0;
		}
		if (db) {
			await db.prepare(`
        CREATE TABLE IF NOT EXISTS stories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          story TEXT NOT NULL,
          consent INTEGER NOT NULL DEFAULT 0,
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `).run();
			await db.prepare("INSERT INTO stories (name, email, story, consent) VALUES (?, ?, ?, ?)").bind(name, email, story, consent ? 1 : 0).run();
		}
		return new Response(JSON.stringify({
			success: true,
			message: "Story submitted for review"
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (err) {
		return new Response(JSON.stringify({ error: "Failed to submit story" }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/stories@_@ts
var page = () => stories_exports;
export { page };

//# sourceMappingURL=stories_zFXBkH9j.mjs.map