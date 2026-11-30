#!/usr/bin/env bash
# Make a new two-screen deck: <folder>/<name>.html, the launcher open-<name>.html, and demo-env.sh.
#   new-deck.sh <folder> <name> "<title>"
# Then edit the settings and the steps in <name>.html, and run check-deck.mjs on it.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ASSETS="$HERE/../assets"
[ "$#" -eq 3 ] || { echo "usage: new-deck.sh <folder> <name> \"<title>\""; exit 2; }
DIR="$1" NAME="$2" TITLE="$3"
[[ "$NAME" =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "name: lowercase letters, digits and dashes"; exit 2; }
mkdir -p "$DIR"
[ ! -e "$DIR/$NAME.html" ] || { echo "$DIR/$NAME.html exists; not overwriting it"; exit 2; }
KEY="deck-$NAME-$(openssl rand -hex 4)"   # random, so two decks never share storage
TITLE="$TITLE" KEY="$KEY" python3 - "$ASSETS/presenter-template.html" "$DIR/$NAME.html" <<'PY'
import json, os, sys
src, dst = sys.argv[1], sys.argv[2]
t = open(src).read()
t = t.replace('"title": "Example deck"', '"title": ' + json.dumps(os.environ["TITLE"]), 1)
t = t.replace('"storageKey": "deck-example-2026-10-26"', '"storageKey": ' + json.dumps(os.environ["KEY"]), 1)
import html, shlex
# Shell-quote the path for the command, then HTML-escape it for the page, so $, quotes and < stay literal.
t = t.replace("{{DEMO_ENV_SOURCE}}", html.escape(shlex.quote(os.path.join(os.path.abspath(os.path.dirname(dst)), "demo-env.sh")), quote=False))
open(dst, "w").write(t)
PY
sed "s/{{DECK}}/$NAME.html/g" "$ASSETS/open-presenter.html" >"$DIR/open-$NAME.html"
[ -e "$DIR/demo-env.sh" ] || cp "$ASSETS/demo-env.sh" "$DIR/demo-env.sh"
echo "Made $DIR/$NAME.html, $DIR/open-$NAME.html and $DIR/demo-env.sh (storage key $KEY)."
echo "Open it with: open -a \"Google Chrome\" \"$DIR/open-$NAME.html\""
