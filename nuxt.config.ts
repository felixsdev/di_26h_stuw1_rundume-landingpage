// https://nuxt.com/docs/api/configuration/nuxt-config
// Static site: built with `nuxt generate` (.output/public) and served as
// Cloudflare Workers static assets (wrangler.jsonc, docs/DEPLOYMENT.md).
// routeRules headers don't reach static files, they live in public/_headers
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	// Workers Builds would auto-detect cloudflare-module (a server Worker that
	// skips index.html and overrides wrangler.jsonc). Keep it plain static
	nitro: { preset: "static" },
});
