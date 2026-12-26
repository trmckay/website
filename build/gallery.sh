#!/bin/sh
set -eu

input=site/gallery/input
thumbsup=./node_modules/.bin/thumbsup

if [ ! -x "$thumbsup" ]; then
  printf 'Thumbsup is not installed. Run nix develop -c npm ci first.\n' >&2
  exit 1
fi

exiftool '-FileName<${CreateDate}.%e' -d %Y-%m-%d_%H-%M-%S -ext jpg -ext jpeg "$input"
mkdir -p state
exec "$thumbsup" \
  --config site/gallery/config.json \
  --input "$input" \
  --output state/output \
  --theme-style site/gallery/custom.less \
  --database-file state/thumbsup.db
