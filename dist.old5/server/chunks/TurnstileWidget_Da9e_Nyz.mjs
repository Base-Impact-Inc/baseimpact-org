globalThis.process ??= {};
globalThis.process.env ??= {};
import { d as maybeRenderHead, g as addAttribute, u as renderTemplate, y as createAstro } from "./compiler_DuFy0xGM.mjs";
import { r as createComponent } from "./Base_Ddacu4HR.mjs";
// src/components/TurnstileWidget.astro
createAstro("https://baseimpact.org");
var $$TurnstileWidget = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TurnstileWidget;
	const { siteKey = "0x4AAAAAAFth0EGwlXRPMrb0" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="turnstile-widget my-4"><!-- Turnstile script: SRI not used, Cloudflare versions this script and updates it frequently --><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer><\/script><div class="cf-turnstile"${addAttribute(siteKey, "data-sitekey")} data-theme="auto"></div></div>`;
}, "/home/eric/projects/baseimpact-org/src/components/TurnstileWidget.astro", void 0);
export { $$TurnstileWidget as t };

//# sourceMappingURL=TurnstileWidget_Da9e_Nyz.mjs.map