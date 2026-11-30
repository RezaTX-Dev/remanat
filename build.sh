#!/usr/bin/env sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
OUT="$ROOT/dist"
rm -rf "$OUT"
mkdir -p "$OUT"
cp "$ROOT/index.html" "$ROOT/styles.css" "$ROOT/app.js" "$ROOT/remnant-mark.svg" "$ROOT/favicon.svg" "$ROOT/manus-routes.json" "$OUT/"
printf 'Static site built at %s\n' "$OUT"
