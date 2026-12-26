#!/bin/sh
set -eu

input=input/gallery
thumbsup=./node_modules/.bin/thumbsup

if [ ! -x "$thumbsup" ]; then
  printf 'Thumbsup is not installed. Run nix develop -c npm ci first.\n' >&2
  exit 1
fi

exiftool -api 'NoWarning=^Error rebuilding maker notes \(may be corrupt\)$' \
  '-FileName<${CreateDate}.%e' -d %Y-%m-%d_%H-%M-%S -ext jpg -ext jpeg "$input"
mkdir -p output .cache
exec "$thumbsup" \
  --config site/gallery/config.json \
  --input "$input" \
  --output output \
  --theme-style site/gallery/custom.less \
  --database-file .cache/thumbsup.db
