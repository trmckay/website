Static photo gallery for https://tmckay.com.
Thumbsup generates the site for Cloudflare Workers Static Assets.
See `DEVELOPMENT.md` for build and publish instructions.
`README.md` is public-facing only.

## Quick map

- `site/gallery/` - Thumbsup settings and gallery-specific styles.
- `site/style/` - shared design tokens and page chrome, inlined by the gallery stylesheet.
- `input/gallery/` - source photos, ignored by Git.
- `output/` - the built site for both preview and publishing. Git ignores this directory.
- `.cache/` - local build state, ignored by Git.
- `flake.nix`, `flake.lock` - native macOS development tools. Enter with `nix develop`.
- `npm ci` - install Thumbsup and Wrangler.
- `build/gallery.sh` - shared gallery build.
- `build/cloudflare/` - asset size checks, publishing, and Worker configs.
- `scripts/` - commands that enter the Nix environment before calling build or publish tasks.
- `./scripts/build` - rename source JPEGs by creation date and build the publishable site in `output/`.
- `npm run serve` - preview the built gallery at `http://127.0.0.1:8080`.
- `./scripts/publish` - publish the built gallery and redirects without rebuilding.

For commands, flags, and the deploy mechanics, see the corresponding sections in `DEVELOPMENT.md`.
