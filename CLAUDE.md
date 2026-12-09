# Rundume landing page

Branding-only landing page for the Rundume app (app.rundume.ch, separate repo). Static Nuxt 4 site (`nuxt generate`) on Cloudflare Workers at rundume.ch: [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Gotchas

- Static only: no server routes, no runtime variables. Response headers (security, noindex until launch) live in `public/_headers`, not in `routeRules`.
- Look: follow the app's styleguide (`../di_26h_stuw1_rundume/docs/STYLEGUIDE.md`). Tokens and utilities in `app/assets/css/main.css` come from the app's, values unchanged; landing-only ones are marked there.
- Icons: only the app's hand-drawn SVGs, copied from `../di_26h_stuw1_rundume/app/assets/icons/`, and only the ones in use. With no server, Nuxt Icon puts every icon into the client bundle (256 KB limit, the build fails above it): small ones go in `app/assets/icons/` (`nav:`, `mood:`, `dot:`). The category drawings are too big for that: static files in `public/icons/categories/`, drawn as a CSS mask (`Hobbys.vue`).

## Workflow

- Check the official docs ([DOCS.md](docs/DOCS.md)) for any API, config option or convention you're not sure of: these versions are newer than your training data.
- Leave README.md as it is.
- Commits: `type(scope): description`, imperative, lowercase, no period, ≤50 chars, title only, one change per commit. UI and CSS changes are `feat`, `style` is formatting only. Scopes: `ui` `config` `deps`; leave the scope out when none fits (`docs: …`, `chore: …`).
