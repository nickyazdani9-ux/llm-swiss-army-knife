#!/bin/sh
# Rebuild every bookmarklet from its readable source. Needs Node (npx).
set -e
cd "$(dirname "$0")"
for src in */grab.js; do
  dir=$(dirname "$src")
  printf 'javascript:' > "$dir/bookmarklet.txt"
  npx --yes terser@5 "$src" -c -m >> "$dir/bookmarklet.txt"
  echo "built $dir/bookmarklet.txt ($(wc -c < "$dir/bookmarklet.txt") bytes)"
done
