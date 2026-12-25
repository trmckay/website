# CLAUDE.md

Static photo gallery for https://tmckay.com.
Thumbsup generates the site for Cloudflare Workers Static Assets.
See `DEVELOPMENT.md` for build, publish, and rollback instructions.
`README.md` is public-facing only.

## Quick map

- `wrangler.jsonc`, `wrangler.www.jsonc` - Cloudflare gallery and redirect Workers.
- `docker/docker-compose.yml`, `docker/Dockerfile`, `caddy/Caddyfile` - Caddy stack for rollback.
- `flake.nix`, `flake.lock` - native macOS dev tools. Enter with `nix develop`.
- `site/gallery/` — thumbsup section: `config.json`, `custom.less`, and `input/` (photos source, gitignored).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`); inlined by gallery's `custom.less` and intended to be reused by future site sections.
- `npm ci`, `npm run build`, `npm run serve` - install thumbsup, build `state/output/`, and preview at `http://127.0.0.1:8080`.
- `npm run build:cloudflare` - build and stage the gallery in `state/cloudflare/`.
- `npm run publish:cloudflare` - build and publish the gallery and redirects.
- `./scripts/init-prod`, `./scripts/regenerate`, `./scripts/deploy <host>:<path>` - Caddy setup, rebuild, and deployment.
- `./state/` and any `input/` directory are gitignored.

For commands, flags, and the deploy mechanics, see the corresponding sections in `DEVELOPMENT.md`.
