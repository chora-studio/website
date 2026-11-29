#!/usr/bin/env sh

mkdir -p public/reports

cp artifacts/reports/*.pdf public/reports/ 2>/dev/null || true
cp artifacts/reports/*.png public/reports/ 2>/dev/null || true

for md in artifacts/reports/*.md; do
  base=$(basename "$md" .md)
  pandoc "$md" -o "public/reports/${base}.epub" --toc --metadata lang=en --split-level=1
done
