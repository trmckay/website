#!/bin/sh
set -eu

case "$#:${1-}" in
  0:|1:--dry-run) ;;
  *) printf 'Usage: ./scripts/publish-cloudflare [--dry-run]\n' >&2; exit 2 ;;
esac

if [ ! -f state/cloudflare/index.html ]; then
  printf 'No staged gallery. Run ./scripts/build-cloudflare first.\n' >&2
  exit 1
fi

wrangler deploy --config wrangler.www.jsonc "$@"
exec wrangler deploy --config wrangler.jsonc "$@"
