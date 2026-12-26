## Layout

- `site/<section>/` — content per section (currently just `gallery/`).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`), inlined by each section's stylesheet.
- `flake.nix`, `flake.lock` - native tools for local development.
- `package.json`, `package-lock.json` - local build and preview commands, with pinned npm dependencies.
- `wrangler.jsonc`, `wrangler.www.jsonc` - Cloudflare Workers for the gallery, HTTPS redirects, and the `www` redirect.
- `scripts/` - executable build and publish commands that enter the Nix environment.
- `build/` - shared gallery build, Cloudflare staging, and deployment logic.
- `state/`, `node_modules/`, and any `input/` directory are gitignored.

## Build and preview on macOS

On an Apple Silicon Mac, install Nix with flake support and put the source photos in `site/gallery/input/`.
From the repository root, run:

```sh
nix develop -c npm ci
./scripts/build
nix develop -c npm run serve
```

`./scripts/build` enters the Nix environment and calls the shared `npm run build` command.
Open <http://127.0.0.1:8080>.
After editing photos or styles, run `./scripts/build` again.
If `package-lock.json` changes, run `nix develop -c npm ci` again.
Stop the preview with Ctrl-C.

Before generating the site in `state/output/`, the build renames top-level JPEG files in `site/gallery/input/` in place.
It uses the EXIF `CreateDate` and the format `YYYY-MM-DD_HH-MM-SS`, keeping the original extension.
Files without a creation date keep their names.
Thumbsup keeps its database and log outside that directory, in `state/`.
The npm override pins a version of `better-sqlite3` that supports Node.js 22.

## Publish to Cloudflare

Run the build from your Mac because the source photos are not in Git.
Before publishing, keep the DNS records for both hostnames proxied through Cloudflare.
Sign in to an account that can deploy Workers and manage Worker routes for `tmckay.com`.

```sh
nix develop -c npm ci
nix develop -c npx wrangler login --scopes account:read user:read zone:read workers:write workers_scripts:write workers_routes:write --use-keyring
./scripts/build-cloudflare && ./scripts/publish-cloudflare
```

`./scripts/build-cloudflare` runs the shared build and stages the site in `state/cloudflare/` without invoking Wrangler.
Staging recompresses JPEG downloads over Cloudflare's 25 MiB limit without changing their URLs, dimensions, or source files.
Staging stops if the gallery has no photo downloads or a file still exceeds the limit.

`./scripts/publish-cloudflare` deploys the staged gallery and redirect Worker without rebuilding.
After staging, run `./scripts/publish-cloudflare --dry-run` to check both Workers without deploying.

After publishing, check <https://tmckay.com/>, download a photo, and check that <https://www.tmckay.com/> redirects to the gallery.
The Workers use routes, so publishing does not change the DNS records or publish a `workers.dev` URL.

## Editing

- Photos: drop into `site/gallery/input/`.
- Gallery options / appearance: `site/gallery/config.json` and `site/gallery/custom.less`.
- Site-wide design: `style/tokens.css` and `style/chrome.css`.
- Cloudflare routes: `wrangler.jsonc` and `wrangler.www.jsonc`.
- Cloudflare redirect: `site/www/redirect.mjs`.
