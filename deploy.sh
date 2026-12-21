#!/bin/sh
# Publishes the committed state to Cloudflare Pages, without config files (see .gitattributes).
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
git archive --output "$out/site.tar" HEAD
mkdir "$out/site"
tar -xf "$out/site.tar" -C "$out/site"
commit=$(git rev-parse HEAD)
cd "$out/site"
${WRANGLER:-npx wrangler} pages deploy . --project-name isupport --branch main --commit-hash "$commit"
