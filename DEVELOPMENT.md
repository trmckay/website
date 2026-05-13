## Layout

- `site/<section>/` — content per section (currently just `gallery/`).
- `style/` — shared design tokens (`tokens.css`) and chrome (`chrome.css`), inlined by each section's stylesheet.
- `caddy/Caddyfile{,.dev}` — Caddy configs (prod with Cloudflare DNS-01 TLS; dev plain HTTP).
- `docker/Dockerfile`, `docker/docker-compose{,.dev}.yml` — custom Caddy image + the prod/dev compose stacks.
- `scripts/` — `init-dev`, `init-prod`, `serve`, `regenerate`, `deploy`, `purge-cache`.
- `state/` and any `input/` directory are gitignored.

## Dev

```
./scripts/init-dev            # once: brew + project-scoped Colima VM
./scripts/serve               # foreground at http://localhost:8080
./scripts/serve up thumbsup   # rebuild after editing site/gallery/* or style/*
./scripts/serve down
```

`caddy/Caddyfile.dev` auto-reloads; gallery edits need a thumbsup re-run.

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
