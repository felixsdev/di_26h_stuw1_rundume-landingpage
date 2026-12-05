# Deployment

Cloudflare Workers (Free plan) at https://rundume.ch, static assets only (no server code). Every push to `main` builds and deploys through Workers Builds (`npm run generate`, then `npx wrangler deploy`). The app is a separate Worker at https://app.rundume.ch.

## Config

- `nuxt generate` writes the site to `.output/public`. `nitro.preset` is pinned to `static`: in Workers Builds Nitro would otherwise auto-detect `cloudflare-module`, skip `index.html` and override `wrangler.jsonc`.
- `wrangler.jsonc`: Worker name `rundume-landingpage`, serves `.output/public`, unknown paths get `404.html`.
- `public/_headers`: security headers and `X-Robots-Tag: noindex` for every file. `routeRules` headers don't apply to static files.
- No variables. Build only: `NODE_VERSION=22`.
- Test the Workers build locally: `npm run preview:cf` (http://localhost:8787). Full check before pushing: `npm run check`.

## Setup (once)

1. Cloudflare → Workers & Pages → Create → Import a repository: this repo, Worker name `rundume-landingpage`, build command `npm run generate`, deploy command `npx wrangler deploy`, build variable `NODE_VERSION=22`.
2. Worker → Settings → Domains & Routes → Custom Domain `rundume.ch`. An existing DNS record on the apex has to go; www.rundume.ch stays as it is.

## Launch

Remove the `X-Robots-Tag` line in `public/_headers`.
