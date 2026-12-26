Static photo gallery for https://tmckay.com.
Thumbsup generates the site for Cloudflare Workers Static Assets.
See `DEVELOPMENT.md` for build and publish instructions.
`README.md` is public-facing only.

## Quick map

- `site/gallery/` - Thumbsup settings and gallery-specific styles.
- `site/style/` - shared design tokens and page chrome, inlined by the gallery stylesheet.
- `input/gallery/` and `output/` - source photos and generated files. Git ignores both.
- `flake.nix`, `flake.lock` - native macOS development tools. Enter with `nix develop`.
- `npm ci` - install Thumbsup and Wrangler.
- `build/gallery.sh` - shared gallery build.
- `build/cloudflare/` - Cloudflare staging, publishing, and Worker configs.
- `scripts/` - commands that enter the Nix environment before calling build or publish tasks.
- `./scripts/build` - rename source JPEGs by creation date and generate the site in `output/gallery/`.
- `npm run serve` - preview the built gallery at `http://127.0.0.1:8080`.
- `./scripts/build-cloudflare` - run the shared build and stage the gallery in `output/cloudflare/`.
- `./scripts/publish-cloudflare` - publish the staged gallery and redirects without rebuilding.

For commands, flags, and the deploy mechanics, see the corresponding sections in `DEVELOPMENT.md`.
