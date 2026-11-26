#!/usr/bin/env bash
# Serves the built site the way GitHub Pages does: dist/ mounted under /system-design-shown/,
# with nothing at the root, using a plain static file server (spec 002 R1, R6).
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${PORT:-4321}"
rm -rf .serve
mkdir -p .serve
cp -R dist .serve/system-design-shown
exec python3 -m http.server "$PORT" --bind 127.0.0.1 --directory .serve
