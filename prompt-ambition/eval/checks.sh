#!/usr/bin/env bash
# Layer 3 checks on an arm final tree. Usage: checks.sh <case-arm dir> <git ref>
cd ~/.cache/pa-l3/$1 || exit 1
git checkout -q -f $2 || exit 1
uv sync -q >/dev/null 2>&1
for p in web extension site; do (cd $p && bun install >/dev/null 2>&1); done
ARM=$1
step(){ local name=$1; shift; local t=$(date +%s); if "$@" > ../$ARM-$name.log 2>&1; then r=PASS; else r=FAIL; fi; echo "$ARM $name $r $(( $(date +%s)-t ))s"; }
step ruff uv run ruff check .
step imports uv run lint-imports
step pyright uv run pyright
step pytest uv run pytest -m "not integration and not perf" -n 6 -q -p no:cacheprovider
for p in web extension site; do
  step $p-typecheck bash -c "cd $p && bun run typecheck"
  step $p-test bash -c "cd $p && bun run test"
done
step web-lint bash -c "cd web && bun run lint"
