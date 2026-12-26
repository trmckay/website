## Layout

- `site/gallery/` - gallery settings and gallery-specific styles.
- `site/style/` - shared design tokens and page chrome.
- `input/gallery/` - source photos, ignored by Git.
- `output/` - generated gallery, staged Cloudflare assets, and Thumbsup database and log. Git ignores this directory.
- `scripts/` - executable build and publish commands that enter the Nix environment.
- `build/gallery.sh` - shared gallery build.
- `build/cloudflare/` - staging and publishing logic, Wrangler configs, and redirect Worker.
- `flake.nix`, `flake.lock` - native tools for local development.
- `package.json`, `package-lock.json` - build and preview tasks with pinned npm dependencies.

## Build and preview on macOS

On an Apple Silicon Mac, install Nix with flake support and put the source photos in `input/gallery/`.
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

Before generating the site in `output/gallery/`, the build renames top-level JPEG files in `input/gallery/` in place.
It uses the EXIF `CreateDate` and the format `YYYY-MM-DD_HH-MM-SS`, keeping the original extension.
Files without a creation date keep their names.
Thumbsup keeps its database and log in `output/`, outside the preview and publish directories.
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

`./scripts/build-cloudflare` runs the shared build and stages the site in `output/cloudflare/` without invoking Wrangler.
Staging recompresses JPEG downloads over Cloudflare's 25 MiB limit without changing their URLs, dimensions, or source files.
Staging stops if the gallery has no photo downloads or a file still exceeds the limit.

`./scripts/publish-cloudflare` deploys the staged gallery and redirect Worker without rebuilding.
After staging, run `./scripts/publish-cloudflare --dry-run` to check both Workers without deploying.

After publishing, check <https://tmckay.com/>, download a photo, and check that <https://www.tmckay.com/> redirects to the gallery.
The Workers use routes, so publishing does not change the DNS records or publish a `workers.dev` URL.

## Editing

- Photos: drop into `input/gallery/`.
- Gallery settings and styles: `site/gallery/config.json` and `site/gallery/custom.less`.
- Site-wide styles: `site/style/tokens.css` and `site/style/chrome.css`.
- Cloudflare routes: `build/cloudflare/wrangler.gallery.jsonc` and `build/cloudflare/wrangler.redirect.jsonc`.
- Cloudflare redirect: `build/cloudflare/redirect.mjs`.
