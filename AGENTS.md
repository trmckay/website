Static photo gallery for https://tmckay.com.
Thumbsup generates the site for Cloudflare Workers Static Assets.
See `DEVELOPMENT.md` for build and publish instructions.
`README.md` is public-facing only.

## Quick map

- `wrangler.jsonc`, `wrangler.www.jsonc` - Cloudflare gallery and redirect Workers.
- `flake.nix`, `flake.lock` - native macOS dev tools. Enter with `nix develop`.
- `site/gallery/` — thumbsup section: `config.json`, `custom.less`, and `input/` (photos source, gitignored).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`); inlined by gallery's `custom.less` and intended to be reused by future site sections.
- `npm ci` - install Thumbsup and Wrangler.
- `build/` - shared gallery build, Cloudflare staging, and deployment logic.
- `scripts/` - commands that enter the Nix environment before calling build or publish tasks.
- `./scripts/build` - rename source JPEGs by creation date and generate the site in `state/output/`.
- `npm run serve` - preview the built gallery at `http://127.0.0.1:8080`.
- `./scripts/build-cloudflare` - run the shared build and stage the gallery in `state/cloudflare/`.
- `./scripts/publish-cloudflare` - publish the staged gallery and redirects without rebuilding.
- `./state/` and any `input/` directory are gitignored.

For commands, flags, and the deploy mechanics, see the corresponding sections in `DEVELOPMENT.md`.
