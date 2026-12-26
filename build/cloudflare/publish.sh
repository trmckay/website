#!/bin/sh
set -eu

case "$#:${1-}" in
  0:|1:--dry-run) ;;
  *) printf 'Usage: ./scripts/publish [--dry-run]\n' >&2; exit 2 ;;
esac

if [ ! -f .cache/build-ready ] || [ ! -f output/index.html ]; then
  printf 'No completed gallery build. Run ./scripts/build first.\n' >&2
  exit 1
fi

wrangler deploy --config build/cloudflare/wrangler.redirect.jsonc "$@"
exec wrangler deploy --config build/cloudflare/wrangler.gallery.jsonc "$@"
