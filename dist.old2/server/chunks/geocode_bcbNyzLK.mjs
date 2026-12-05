globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_COXxpbMV.mjs";
// src/pages/api/geocode.ts
var geocode_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ url }) => {
	const zip = url.searchParams.get("zip");
	if (!zip || !/^\d{5}$/.test(zip)) return new Response(JSON.stringify({ error: "Invalid ZIP code" }), {
		status: 400,
		headers: { "Content-Type": "application/json" }
	});
	try {
		const res = await fetch(`https://api.zippopotam.us/us/${zip}`);
		if (!res.ok) return new Response(JSON.stringify({ error: "ZIP not found" }), {
			status: 404,
			headers: { "Content-Type": "application/json" }
		});
		const place = (await res.json()).places?.[0];
		if (!place) return new Response(JSON.stringify({ error: "ZIP not found" }), {
			status: 404,
			headers: { "Content-Type": "application/json" }
		});
		return new Response(JSON.stringify({
			lat: parseFloat(place.latitude),
			lng: parseFloat(place.longitude),
			label: `${place["place name"]}, ${place["state abbreviation"]}`
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch {
		return new Response(JSON.stringify({ error: "Geocoding failed" }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
// \0virtual:astro:page:src/pages/api/geocode@_@ts
var page = () => geocode_exports;
export { page };

//# sourceMappingURL=geocode_bcbNyzLK.mjs.map