#!/bin/sh
set -eu

case "$#:${1-}" in
  0:|1:--dry-run) ;;
  *) printf 'Usage: ./scripts/publish-cloudflare [--dry-run]\n' >&2; exit 2 ;;
esac

if [ ! -f output/cloudflare/index.html ]; then
  printf 'No staged gallery. Run ./scripts/build-cloudflare first.\n' >&2
  exit 1
fi

wrangler deploy --config build/cloudflare/wrangler.redirect.jsonc "$@"
exec wrangler deploy --config build/cloudflare/wrangler.gallery.jsonc "$@"
