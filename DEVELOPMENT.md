## Layout

- `site/<section>/` — content per section (currently just `gallery/`).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`), inlined by each section's stylesheet.
- `flake.nix`, `flake.lock` - native tools for local development.
- `package.json`, `package-lock.json` - local build and preview commands, with pinned npm dependencies.
- `caddy/Caddyfile`, `docker/Dockerfile`, `docker/docker-compose.yml` - production Caddy image and stack.
- `scripts/` - `init-prod`, `regenerate`, `deploy`, `purge-cache`.
- `state/`, `node_modules/`, and any `input/` directory are gitignored.

## Build and preview on macOS

On an Apple Silicon Mac, install Nix with flake support and put the source photos in `site/gallery/input/`.
From the repository root, run:

```sh
nix develop
npm ci
npm run build
npm run serve
```

Open <http://127.0.0.1:8080>.
Run `npm run build` again from the Nix shell after editing photos or styles.
Run `npm ci` again if `package-lock.json` changes.
Stop the preview with Ctrl-C.

The generated site is in `state/output/`.
Thumbsup keeps its database and log outside that directory, in `state/`.
The npm override pins a version of `better-sqlite3` that supports Node.js 22.
The production deployment still uses Docker.

## Deploy

```
./scripts/deploy public:website
```

Ships HEAD (`git archive | ssh tar -x`), rsyncs `site/gallery/input/`, then on the remote: `down` → exif-rename → `up -d` → Cloudflare purge. Uncommitted changes are not deployed; commit first. First time on a new host: run `./scripts/init-prod` there to write `CLOUDFLARE_API_TOKEN` into `.env`.

## Editing

- Photos: drop into `site/gallery/input/`.
- Gallery options / appearance: `site/gallery/config.json` and `site/gallery/custom.less`.
- Site-wide design: `style/tokens.css` and `style/chrome.css`.
- TLS / redirects: `caddy/Caddyfile`.
