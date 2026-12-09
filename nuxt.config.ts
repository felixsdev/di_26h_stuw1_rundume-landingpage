// https://nuxt.com/docs/api/configuration/nuxt-config
// Static site: built with `nuxt generate` (.output/public) and served as
// Cloudflare Workers static assets (wrangler.jsonc, docs/DEPLOYMENT.md).
// routeRules headers don't reach static files, they live in public/_headers
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	modules: ["@nuxt/fonts", "@nuxt/icon"],
	css: ["~/assets/css/main.css"],
	app: {
		head: {
			htmlAttrs: { lang: "de-CH" },
			title: "Rundume – Neue Leute treffen, beim Machen",
			// Same icons as the app: public/favicon.ico and
			// public/icons/apple-touch-icon.png, copied from di_26h_stuw1_rundume
			link: [
				{ rel: "icon", href: "/favicon.ico" },
				{ rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
			],
			meta: [
				{
					name: "description",
					content:
						"Rundume bringt dich in Luzern mit Leuten zusammen, die dasselbe machen wollen wie du. Tritt Aktivitäten bei oder starte deine eigenen.",
				},
			],
		},
	},
	fonts: {
		// Downloaded at build time and served from our own origin (CSP stays 'self').
		// Same as the app: Bricolage Grotesque only bold (titles), Satoshi
		// (Fontshare) for the rest
		families: [
			{ name: "Bricolage Grotesque", provider: "google", weights: [700] },
			{ name: "Satoshi", provider: "fontshare", weights: [400, 500, 700] },
		],
	},
	icon: {
		// No server to fetch icons from: every icon goes into the client bundle
		// and none is loaded from the Iconify API
		provider: "none",
		// Like the app: icon CSS in Tailwind's base layer, so size-* classes win
		cssLayer: "base",
		clientBundle: { scan: true },
		// Hand-drawn icons, copied from the app (di_26h_stuw1_rundume):
		// app/assets/icons/nav/shield.svg -> "nav:shield",
		// app/assets/icons/moods/energy-3.svg -> "mood:energy-3",
		// app/assets/icons/dots/sage.svg -> "dot:sage" (blob shape, fill currentColor).
		// Not the category drawings: ~400 KB, over the bundle's 256 KB limit.
		// Those are static files in public/icons/categories/ (Hobbys.vue)
		customCollections: [
			{ prefix: "nav", dir: "./app/assets/icons/nav" },
			{ prefix: "mood", dir: "./app/assets/icons/moods" },
			{ prefix: "dot", dir: "./app/assets/icons/dots" },
		],
	},
	// Workers Builds would auto-detect cloudflare-module (a server Worker that
	// skips index.html and overrides wrangler.jsonc). Keep it plain static
	nitro: { preset: "static" },
	vite: {
		plugins: [tailwindcss()],
	},
});
