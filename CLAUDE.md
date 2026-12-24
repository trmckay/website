# CLAUDE.md

Static photo gallery for https://tmckay.com. thumbsup generates the site; Caddy serves it. See `DEVELOPMENT.md` for layout, dev/deploy flows, and editing notes. `README.md` is public-facing only.

## Quick map

- `docker/docker-compose.yml`, `docker/Dockerfile`, `caddy/Caddyfile` — prod stack (custom Caddy build, Cloudflare DNS-01 TLS, host networking).
- `flake.nix`, `flake.lock` - native macOS dev tools. Enter with `nix develop`.
- `site/gallery/` — thumbsup section: `config.json`, `custom.less`, and `input/` (photos source, gitignored).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`); inlined by gallery's `custom.less` and intended to be reused by future site sections.
- `npm ci`, `npm run build`, `npm run serve` - install thumbsup, build `state/output/`, and preview at `http://127.0.0.1:8080`.
- `./scripts/init-prod` — interactive prod setup (tool check, prompt for `CLOUDFLARE_API_TOKEN`, write `.env`). Run once per host.
- `./scripts/regenerate` — in-place prod rebuild (on the host).
- `./scripts/deploy <host>:<path>` — ship HEAD + `site/gallery/input/` to remote and run the prod flow there.
- `./state/` and any `input/` directory are gitignored.

For commands, flags, and the deploy mechanics, see the corresponding sections in `DEVELOPMENT.md`.
