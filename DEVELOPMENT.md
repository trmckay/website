# Development reference

## Commands

The build requires an Apple Silicon Mac and Nix with flake support.
Run these commands from the repository root.

| Command | Function |
| --- | --- |
| `nix develop -c npm ci` | Installs dependencies. Run again when `package-lock.json` changes. |
| `./scripts/build` | Builds the gallery in `output/`. |
| `nix develop -c npm run serve` | Serves `output/` at <http://127.0.0.1:8080>. |
| `./scripts/publish` | Deploys the built gallery and redirect Worker without rebuilding. |
| `./scripts/publish --dry-run` | Checks both Workers without deploying. |

## Build rules

The build renames top-level JPEGs in `input/gallery/` in place.
It uses EXIF `CreateDate` and the format `YYYY-MM-DD_HH-MM-SS`.
It keeps the file extension.
Files without `CreateDate` keep their names.

The build recompresses JPEG downloads over Cloudflare's 25 MiB limit without changing their URLs, dimensions, or source files.
The build fails if there are no photo downloads or if an asset still exceeds the limit.

## Cloudflare

Publishing requires a successful build and proxied DNS records for `tmckay.com` and `www.tmckay.com`.
The Cloudflare account needs permission to deploy Workers and manage routes.

```sh
nix develop -c npx wrangler login --scopes account:read user:read zone:read workers:write workers_scripts:write workers_routes:write --use-keyring
```

Publishing does not change DNS records or enable `workers.dev` URLs.

## Paths

| Path | Contents |
| --- | --- |
| `input/gallery/` | Source photos. |
| `site/gallery/` | Thumbsup settings and gallery styles. |
| `site/style/` | Shared styles. |
| `build/cloudflare/` | Wrangler configs, redirect Worker, and publish code. |
| `output/` | The site for preview and publishing. |
| `.cache/` | Build status, Thumbsup database, and logs. |

Git ignores `input/`, `output/`, and `.cache/`.
