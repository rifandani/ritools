#!/usr/bin/env bash
# Vercel "Ignored Build Step" for preview deployments.
# Vercel runs this from the project root (apps/web). Exit 0 skips the build,
# exit 1 builds. Every uncertain case builds.
set -u

if [ "${VERCEL_ENV:-}" = "production" ]; then
  echo "Production deployment: build."
  exit 1
fi

base="${VERCEL_GIT_PREVIOUS_SHA:-}"
if [ -z "$base" ] || ! git cat-file -e "${base}^{commit}" 2>/dev/null; then
  echo "No earlier deployed commit for this branch in the clone: build."
  exit 1
fi

# Paths that can change what the web app builds or ships.
if git diff --quiet "$base" HEAD -- \
  . \
  ../../packages \
  ../../package.json \
  ../../bun.lock \
  ../../bunfig.toml \
  ../../tsconfig.json; then
  echo "No web app changes since ${base}: skip the preview build."
  exit 0
fi

echo "Web app changed since ${base}: build."
exit 1
