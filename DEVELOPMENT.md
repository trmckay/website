## Layout

- `site/<section>/` — content per section (currently just `gallery/`).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`), inlined by each section's stylesheet.
- `flake.nix`, `flake.lock` - native tools for local development.
- `package.json`, `package-lock.json` - local build and preview commands, with pinned npm dependencies.
- `wrangler.jsonc`, `wrangler.www.jsonc` - Cloudflare Workers for the gallery, HTTPS redirects, and the `www` redirect.
- `caddy/Caddyfile`, `docker/Dockerfile`, `docker/docker-compose.yml` - Caddy image and stack for rollback.
- `scripts/` - Cloudflare publish and Caddy deployment scripts.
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

## Publish to Cloudflare

Run the build from your Mac because the source photos are not in Git.
Before publishing, keep the DNS records for both hostnames proxied through Cloudflare.
Sign in to an account that can deploy Workers and manage Worker routes for `tmckay.com`.

```sh
nix develop
npm ci
npx wrangler login --scopes account:read user:read zone:read workers:write workers_scripts:write workers_routes:write --use-keyring
npm run publish:cloudflare
```

Run `npm run publish:cloudflare -- --dry-run` to build and check both Workers without deploying.
Run `npm run build:cloudflare` to build without invoking Wrangler.
The build stages the site in `state/cloudflare/` and recompresses JPEG downloads over Cloudflare's 25 MiB limit.
The URLs, dimensions, and source files do not change.
The build stops if it produces no photo downloads or if a file still exceeds the limit.

After publishing, check <https://tmckay.com/>, download a photo, and check that <https://www.tmckay.com/> redirects to the gallery.
The Workers use routes, so publishing does not change the DNS records or publish a `workers.dev` URL.
To send traffic back to Caddy, remove `https://tmckay.com/*`, `http://tmckay.com/*`, and `www.tmckay.com/*` from the zone's Workers Routes.

## Deploy to Caddy for rollback

```
./scripts/deploy public:website
```

Ships HEAD (`git archive | ssh tar -x`), rsyncs `site/gallery/input/`, then on the remote: `down` → exif-rename → `up -d` → Cloudflare purge. Uncommitted changes are not deployed; commit first. First time on a new host: run `./scripts/init-prod` there to write `CLOUDFLARE_API_TOKEN` into `.env`.

## Editing

- Photos: drop into `site/gallery/input/`.
- Gallery options / appearance: `site/gallery/config.json` and `site/gallery/custom.less`.
- Site-wide design: `style/tokens.css` and `style/chrome.css`.
- Cloudflare routes: `wrangler.jsonc` and `wrangler.www.jsonc`.
- Cloudflare redirect: `site/www/redirect.mjs`.
- Caddy TLS and redirects: `caddy/Caddyfile`.
