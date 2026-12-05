globalThis.process ??= {};
globalThis.process.env ??= {};
import { D as AstroError, V as InvalidComponentArgs, d as maybeRenderHead, f as renderHead, g as addAttribute, i as renderComponent, p as createRenderInstruction, s as renderSlot, u as renderTemplate, v as unescapeHTML, y as createAstro } from "./compiler_DuFy0xGM.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/Navigation.astro
var $$Navigation = createComponent(($$result, $$props, $$slots) => {
	const findHelp = [
		{
			href: "/directory",
			label: "Resource Directory"
		},
		{
			href: "/technology-access",
			label: "Technology Access"
		},
		{
			href: "/guide",
			label: "Resource Guide"
		},
		{
			href: "/directory?filter=crisis",
			label: "Crisis Help (211)"
		}
	];
	const about = [
		{
			href: "/about",
			label: "About Us"
		},
		{
			href: "/purpose",
			label: "Our Purpose"
		},
		{
			href: "/impact",
			label: "Impact"
		},
		{
			href: "/partners",
			label: "Partners"
		},
		{
			href: "/financials",
			label: "Financials"
		},
		{
			href: "/grants",
			label: "Grants & Funding"
		}
	];
	const getInvolved = [
		{
			href: "/volunteer",
			label: "Volunteer"
		},
		{
			href: "/join",
			label: "Join Us"
		},
		{
			href: "/how-to-help",
			label: "How to Help"
		},
		{
			href: "/donate",
			label: "Donate"
		},
		{
			href: "/wishlist",
			label: "Donate Items"
		}
	];
	const resources = [
		{
			href: "/events",
			label: "Events"
		},
		{
			href: "/photos",
			label: "Photos"
		},
		{
			href: "/programs",
			label: "Programs"
		},
		{
			href: "/grants/ai-toolkit",
			label: "Grant Toolkit"
		},
		{
			href: "/ai-hardware-campaign",
			label: "AI Hardware Campaign"
		}
	];
	const connect = [
		{
			href: "/contact",
			label: "Contact"
		},
		{
			href: "/feedback",
			label: "Feedback"
		},
		{
			href: "/share-your-story",
			label: "Share Your Story"
		},
		{
			href: "/socials",
			label: "Socials"
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header" role="banner" data-astro-cid-yxete6jp><nav class="nav-container" aria-label="Main navigation" data-astro-cid-yxete6jp><a href="/" class="nav-logo" data-astro-cid-yxete6jp><svg class="logo-icon" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-yxete6jp><rect x="20" y="50" width="60" height="40" rx="2" data-astro-cid-yxete6jp></rect><path d="M12 50 L50 18 L88 50 Z" data-astro-cid-yxete6jp></path><path d="M46 26 L50 14 L54 26 Z" fill="currentColor" data-astro-cid-yxete6jp></path><rect x="72" y="22" width="8" height="24" rx="1" data-astro-cid-yxete6jp></rect><rect x="42" y="62" width="16" height="16" rx="1" stroke-width="4" data-astro-cid-yxete6jp></rect><line x1="50" y1="62" x2="50" y2="78" stroke-width="4" data-astro-cid-yxete6jp></line><line x1="42" y1="70" x2="58" y2="70" stroke-width="4" data-astro-cid-yxete6jp></line></svg><span class="logo-text" data-astro-cid-yxete6jp>Base Impact</span></a><div class="nav-links desktop-nav" data-astro-cid-yxete6jp><div class="nav-dropdown" data-dropdown="findhelp" data-astro-cid-yxete6jp><button class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-astro-cid-yxete6jp>Find Help${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="nav-dropdown-menu" data-astro-cid-yxete6jp><div class="dropdown-grid" data-astro-cid-yxete6jp>${findHelp.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="dropdown-item" data-astro-cid-yxete6jp><span data-astro-cid-yxete6jp>${s.label}</span></a>`)}</div></div></div><div class="nav-dropdown" data-dropdown="about" data-astro-cid-yxete6jp><button class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-astro-cid-yxete6jp>About${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="nav-dropdown-menu" data-astro-cid-yxete6jp><div class="dropdown-grid" data-astro-cid-yxete6jp>${about.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="dropdown-item" data-astro-cid-yxete6jp><span data-astro-cid-yxete6jp>${s.label}</span></a>`)}</div></div></div><div class="nav-dropdown" data-dropdown="involved" data-astro-cid-yxete6jp><button class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-astro-cid-yxete6jp>Get Involved${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="nav-dropdown-menu" data-astro-cid-yxete6jp><div class="dropdown-grid" data-astro-cid-yxete6jp>${getInvolved.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="dropdown-item" data-astro-cid-yxete6jp><span data-astro-cid-yxete6jp>${s.label}</span></a>`)}</div></div></div><a href="/blog" class="nav-link" data-astro-cid-yxete6jp>Stories</a><div class="nav-dropdown" data-dropdown="resources" data-astro-cid-yxete6jp><button class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-astro-cid-yxete6jp>Resources${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="nav-dropdown-menu" data-astro-cid-yxete6jp><div class="dropdown-grid" data-astro-cid-yxete6jp>${resources.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="dropdown-item" data-astro-cid-yxete6jp><span data-astro-cid-yxete6jp>${s.label}</span></a>`)}</div></div></div><div class="nav-dropdown" data-dropdown="connect" data-astro-cid-yxete6jp><button class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true" data-astro-cid-yxete6jp>Connect${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="nav-dropdown-menu" data-astro-cid-yxete6jp><div class="dropdown-grid" data-astro-cid-yxete6jp>${connect.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="dropdown-item" data-astro-cid-yxete6jp><span data-astro-cid-yxete6jp>${s.label}</span></a>`)}</div></div></div><button class="nav-search-btn" aria-label="Search (Ctrl+K)" title="Search (Ctrl+K)" data-astro-cid-yxete6jp><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-yxete6jp><circle cx="11" cy="11" r="8" data-astro-cid-yxete6jp></circle><path d="m21 21-4.35-4.35" data-astro-cid-yxete6jp></path></svg></button><a href="/donate" class="btn-primary nav-cta" data-astro-cid-yxete6jp>Donate</a></div><button class="mobile-menu-btn" aria-label="Open menu" aria-expanded="false" data-astro-cid-yxete6jp><span class="hamburger-line" data-astro-cid-yxete6jp></span><span class="hamburger-line" data-astro-cid-yxete6jp></span><span class="hamburger-line" data-astro-cid-yxete6jp></span></button></nav><div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" data-astro-cid-yxete6jp><div class="mobile-drawer-overlay" data-astro-cid-yxete6jp></div><div class="mobile-drawer-content" data-astro-cid-yxete6jp><div class="mobile-drawer-header" data-astro-cid-yxete6jp><span class="mobile-drawer-title" data-astro-cid-yxete6jp>Menu</span><button class="mobile-drawer-close" aria-label="Close menu" data-astro-cid-yxete6jp>&#10005;</button></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><a href="/" class="mobile-nav-link" data-astro-cid-yxete6jp>Home</a><a href="/directory" class="mobile-nav-link mobile-highlight" data-astro-cid-yxete6jp>Find Help Near You</a><a href="/blog" class="mobile-nav-link" data-astro-cid-yxete6jp>Stories</a><a href="/donate" class="mobile-nav-link mobile-highlight" data-astro-cid-yxete6jp>Donate</a></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><button class="mobile-nav-group-toggle" aria-expanded="false" data-astro-cid-yxete6jp>Find Help${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="mobile-nav-group" hidden data-astro-cid-yxete6jp>${findHelp.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="mobile-nav-link mobile-nav-sub" data-astro-cid-yxete6jp>${s.label}</a>`)}</div></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><button class="mobile-nav-group-toggle" aria-expanded="false" data-astro-cid-yxete6jp>About${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="mobile-nav-group" hidden data-astro-cid-yxete6jp>${about.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="mobile-nav-link mobile-nav-sub" data-astro-cid-yxete6jp>${s.label}</a>`)}</div></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><button class="mobile-nav-group-toggle" aria-expanded="false" data-astro-cid-yxete6jp>Get Involved${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="mobile-nav-group" hidden data-astro-cid-yxete6jp>${getInvolved.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="mobile-nav-link mobile-nav-sub" data-astro-cid-yxete6jp>${s.label}</a>`)}</div></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><button class="mobile-nav-group-toggle" aria-expanded="false" data-astro-cid-yxete6jp>Resources${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="mobile-nav-group" hidden data-astro-cid-yxete6jp>${resources.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="mobile-nav-link mobile-nav-sub" data-astro-cid-yxete6jp>${s.label}</a>`)}</div></div><div class="mobile-nav-section" data-astro-cid-yxete6jp><button class="mobile-nav-group-toggle" aria-expanded="false" data-astro-cid-yxete6jp>Connect${" "}<svg class="dropdown-arrow" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-yxete6jp><path d="M6 9l6 6 6-6" data-astro-cid-yxete6jp></path></svg></button><div class="mobile-nav-group" hidden data-astro-cid-yxete6jp>${connect.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} class="mobile-nav-link mobile-nav-sub" data-astro-cid-yxete6jp>${s.label}</a>`)}</div></div></div></div><div class="search-modal" id="search-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search" data-astro-cid-yxete6jp><div class="search-modal-overlay" data-astro-cid-yxete6jp></div><div class="search-modal-content" data-astro-cid-yxete6jp><div class="search-modal-header" data-astro-cid-yxete6jp><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-yxete6jp><circle cx="11" cy="11" r="8" data-astro-cid-yxete6jp></circle><path d="m21 21-4.35-4.35" data-astro-cid-yxete6jp></path></svg><input type="search" class="search-modal-input" placeholder="Search pages..." aria-label="Search" data-astro-cid-yxete6jp><kbd class="search-modal-kbd" data-astro-cid-yxete6jp>ESC</kbd></div><div class="search-modal-results" id="search-results" data-astro-cid-yxete6jp><p class="search-hint" data-astro-cid-yxete6jp>Type to search.</p></div></div></div></header>${renderScript($$result, "/home/eric/projects/baseimpact-org/src/components/Navigation.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/eric/projects/baseimpact-org/src/components/Navigation.astro", void 0);
// src/components/SiteShell.astro
var $$SiteShell = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="site-shell" data-astro-cid-2d6qcwld><aside class="px-4 py-2 text-center text-sm font-medium" aria-label="Organization information" style="color: var(--color-muted);" data-astro-cid-2d6qcwld>Base Impact Inc. · EIN 43-2200667 · Florida nonprofit corporation · FDACS registered · Brevard County, FL</aside>${renderComponent($$result, "Navigation", $$Navigation, { "data-astro-cid-2d6qcwld": true })}<main id="main" class="mx-auto w-full max-w-6xl px-4 py-5 sm:py-8 xl:pb-12" data-astro-cid-2d6qcwld>${renderSlot($$result, $$slots["default"])}</main><footer class="px-4 pt-12 pb-8" data-astro-cid-2d6qcwld><div class="mx-auto max-w-6xl" data-astro-cid-2d6qcwld><p class="font-display text-4xl font-semibold leading-none tracking-tight mb-8" style="color: var(--color-body);" data-astro-cid-2d6qcwld>Base Impact</p><div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" style="color: var(--color-muted);" data-astro-cid-2d6qcwld><div data-astro-cid-2d6qcwld><p data-astro-cid-2d6qcwld>Mims, FL 32754</p><p class="mt-2" data-astro-cid-2d6qcwld><a href="tel:+13213230999" class="font-medium hover:underline" style="color: var(--color-body);" data-astro-cid-2d6qcwld>(321) 323-0999</a>· call or text · by appointment only</p></div><div class="sm:text-right" data-astro-cid-2d6qcwld><p data-astro-cid-2d6qcwld>© ${(/* @__PURE__ */ new Date()).getFullYear()} Base Impact Inc.</p><p class="mt-1 text-sm" data-astro-cid-2d6qcwld>Tip: Use your browser's translate feature for other languages.</p><div class="mt-2 flex gap-4 sm:justify-end" data-astro-cid-2d6qcwld><a href="/privacy" class="hover:underline" style="color: var(--color-body);" data-astro-cid-2d6qcwld>Privacy</a><a href="/terms" class="hover:underline" style="color: var(--color-body);" data-astro-cid-2d6qcwld>Terms</a><a href="/accessibility" class="hover:underline" style="color: var(--color-body);" data-astro-cid-2d6qcwld>Accessibility</a></div></div></div></div></footer><!-- Floating "Get Help: Call 211" button --><nav aria-label="Quick help" data-astro-cid-2d6qcwld><a href="tel:211" id="floating-help-btn" aria-label="Get help: Call 211" style="
    position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9997;
    display: flex; align-items: center; gap: 0.5rem;
    padding: 0.75rem 1.25rem; background: var(--color-accent, #f4d96c); color: var(--color-page, #0f1a14);
    border-radius: 999px; font-weight: 700; font-size: 0.9rem; text-decoration: none;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.3s, transform 0.3s;
  " data-astro-cid-2d6qcwld><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-2d6qcwld><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" data-astro-cid-2d6qcwld></path></svg>Get Help: Call 211</a></nav></div>${renderScript($$result, "/home/eric/projects/baseimpact-org/src/components/SiteShell.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/eric/projects/baseimpact-org/src/components/SiteShell.astro", void 0);
// src/layouts/Base.astro
createAstro("https://baseimpact.org");
var $$Base = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Base;
	const { title = "Base Impact — Find Help", description = "Find food, shelter, health, housing, and recovery resources. Technology help for communities.", canonical, ogImage = "/og-image.png", noIndex = false } = Astro.props;
	const siteUrl = "https://baseimpact.org";
	const canonicalUrl = canonical || `${siteUrl}${Astro.url.pathname}`;
	const ogImageUrl = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><!-- Self-hosted Inter — the Launchpad typeface --><link rel="preload" href="/fonts/inter-v12-latin-regular.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/inter-v12-latin-700.woff2" as="font" type="font/woff2" crossorigin><!-- SEO --><title>${title}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}>${noIndex && renderTemplate`<meta name="robots" content="noindex, nofollow">`}<!-- Open Graph --><meta property="og:type" content="website"><meta property="og:url"${addAttribute(canonicalUrl, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(ogImageUrl, "content")}><meta property="og:site_name" content="Base Impact"><meta property="og:locale" content="en_US"><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageUrl, "content")}><!-- Accessibility & Mobile --><meta name="theme-color" content="#000000"><meta name="color-scheme" content="dark"><!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="{&quot;token&quot;: &quot;d7ea3bbf897d40438db5374ed3dc46d7&quot;}"><\/script><!-- Service Worker -->${renderScript($$result, "/home/eric/projects/baseimpact-org/src/layouts/Base.astro?astro&type=script&index=0&lang.ts")}<!-- Structured Data --><script type="application/ld+json">${unescapeHTML(JSON.stringify({
		"@context": "https://schema.org",
		"@type": "NonprofitOrganization",
		name: "Base Impact Inc.",
		url: siteUrl,
		description: "Technology help for Brevard County — devices, internet, and the skills to use them. Helping neighbors get connected and small nonprofits keep their technology working.",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Mims",
			addressRegion: "FL",
			postalCode: "32754",
			addressCountry: "US"
		},
		telephone: "+1-321-323-0999",
		email: "info@baseimpact.org",
		areaServed: {
			"@type": "GeoCircle",
			geoMidpoint: {
				"@type": "GeoCoordinates",
				latitude: 28.7,
				longitude: -80.9
			},
			geoRadius: "50000"
		},
		nonprofitStatus: "NonprofitTypeNotYetDetermined",
		foundingLocation: {
			"@type": "Place",
			address: {
				"@type": "PostalAddress",
				addressLocality: "Mims",
				addressRegion: "FL",
				addressCountry: "US"
			}
		}
	}))}<\/script>${renderHead($$result)}</head><body><nav aria-label="Skip links"><a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-base focus:font-semibold focus:shadow-lg">Skip to main content</a></nav><div class="scroll-progress" aria-hidden="true"></div>${renderComponent($$result, "SiteShell", $$SiteShell, {}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}<!-- Modern motion layer: reveals, count-ups, scroll progress --><script>
      // Reveal on scroll — IntersectionObserver (AOS-equivalent, no library).
      // Three animation systems share this layer:
      //   [data-reveal]      -> add .is-visible
      //   .fade-in           -> add .visible
      //   .stagger-children  -> add .visible (reveals its children)
      // All start at opacity:0 in CSS; if JS fails they must still be shown.
      const revealEls = document.querySelectorAll('[data-reveal], .fade-in, .stagger-children');
      const revealClass = (el) => (el.hasAttribute('data-reveal') ? 'is-visible' : 'visible');
      if ('IntersectionObserver' in window && revealEls.length) {
        const io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add(revealClass(entry.target));
                io.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        );
        revealEls.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) el.classList.add(revealClass(el));
          else io.observe(el);
        });
      } else {
        revealEls.forEach((el) => el.classList.add(revealClass(el)));
      }

      // Count-up numbers. Run on load (staggered) rather than gating on
      // intersection — an observer that never fires would leave them stuck at 0.
      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
      const counters = document.querySelectorAll('[data-count-up]');
      const runCounter = (el) => {
        if (el.dataset.countDone === '1') return;
        el.dataset.countDone = '1';
        const target = parseFloat(el.getAttribute('data-count-up'));
        if (Number.isNaN(target)) return;
        const suffix = el.getAttribute('data-count-suffix') || '';
        const prefix = el.getAttribute('data-count-prefix') || '';
        const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
        // Reduced motion: skip the tween and show the final number directly.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.textContent = prefix + target.toFixed(decimals) + suffix;
          return;
        }
        const duration = 1400;
        const startedAt = performance.now();
        const timer = setInterval(() => {
          // Timer-driven (not rAF) so the final value lands even when the tab
          // is backgrounded and requestAnimationFrame is suspended.
          const p = Math.min((performance.now() - startedAt) / duration, 1);
          el.textContent = prefix + (target * easeOutQuart(p)).toFixed(decimals) + suffix;
          if (p >= 1) clearInterval(timer);
        }, 30);
      };
      counters.forEach((el, index) => {
        setTimeout(() => runCounter(el), 400 + index * 220);
      });

      // Scroll progress bar
      const progress = document.querySelector('.scroll-progress');
      if (progress) {
        const update = () => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        };
        window.addEventListener('scroll', update, { passive: true });
        update();
      }
    <\/script><!-- Fallback for no-JS: show all content --><noscript><style>
        [data-reveal],
        .fade-in,
        .stagger-children > * {
          opacity: 1 !important;
          transform: none !important;
        }
      </style></noscript><!-- Free browser voice/text helper for Base Impact (Twilio Function backend) --><script defer src="/voice-widget.js"><\/script></body></html>`;
}, "/home/eric/projects/baseimpact-org/src/layouts/Base.astro", void 0);
export { renderScript as n, createComponent as r, $$Base as t };

//# sourceMappingURL=Base_Ddacu4HR.mjs.map