#!/bin/sh
# Keeps only the kit files the pages load (tools/used-assets.txt, made by tools/used-assets.mjs) and deletes
# the rest of assets/. The full kit lives in ~/.claude/skills/design-taste-frontend/assets: copy it back when a
# page needs a new part, then run used-assets.mjs and this script again. Run from the repo root before an upload.
set -e
cd "$(dirname "$0")/.."
[ -s tools/used-assets.txt ] || { echo "tools/used-assets.txt is empty: run node tools/used-assets.mjs > tools/used-assets.txt first"; exit 1; }
find assets -type f | while read -r f; do
  grep -qxF "$f" tools/used-assets.txt || rm -f "$f"
done
find assets -type d -empty -delete
echo "assets now: $(find assets -type f | wc -l) files, $(du -sh assets | cut -f1)"
