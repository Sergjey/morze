#!/usr/bin/env bash
set -euo pipefail

npm run build

cd dist
git init -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages" || true
git push -f https://github.com/Sergjey/morze.git HEAD:gh-pages

echo "Готово: https://sergjey.github.io/morze/"
