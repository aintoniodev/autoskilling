#!/usr/bin/env bash
# Rebuilds the pinned Zalto snapshot the cases copy (commit be1cf75, origin/main on 2026-12-12).
set -euo pipefail
sha=be1cf75c289dbd031cc48917d44054211eda7fac
dst="$HOME/.cache/pa-fixtures/zalto-be1cf75"
rm -rf "$dst" && mkdir -p "$dst"
git -C "$HOME/Dev/zalto" archive "$sha" | tar -x -C "$dst"
rm -rf "$dst/.artifacts" "$dst/pr-evidence" "$dst/promo" "$dst/.claude"
du -sh "$dst"
