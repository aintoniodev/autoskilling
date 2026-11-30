#!/usr/bin/env python3
"""Fill every <code-lines file="..." from="N" to="M"> in a deck with those lines of the file at excerpts.sha.

    python3 fill-excerpts.py <deck.html>

The repo, the commit and the web link pattern come from the deck's #deck-settings "excerpts" block:
    {"repo": "/abs/path/to/checkout", "sha": "<full commit>", "web": "https://github.com/o/r/blob/{sha}/{file}#L{from}-L{to}"}
Pin a commit, not a branch, so the excerpts can't drift. Run it again after changing the commit or a line range,
then run check-deck.mjs, which proves the text still matches.
"""
import html
import json
import re
import subprocess
import sys
from pathlib import Path

if len(sys.argv) != 2:
    sys.exit(__doc__)
deck = Path(sys.argv[1])
text = deck.read_text()
settings = json.loads(re.search(r'<script type="application/json" id="deck-settings">(.*?)</script>', text, re.S).group(1))
ex = settings.get("excerpts") or {}
if not ex.get("repo") or not ex.get("sha"):
    sys.exit('Set "excerpts": {"repo": ..., "sha": ...} in #deck-settings first.')
cache = {}


def lines_of(file):
    if file not in cache:
        cache[file] = subprocess.run(["git", "-C", ex["repo"], "show", f'{ex["sha"]}:{file}'],
                                     capture_output=True, text=True, check=True).stdout.split("\n")
    return cache[file]


def fill(m):
    attrs = m.group(1)
    get = lambda name: re.search(rf'{name}="([^"]*)"', attrs).group(1)
    file, a, b = get("file"), int(get("from")), int(get("to"))
    body = "\n".join(html.escape(line, quote=False) for line in lines_of(file)[a - 1:b])
    return f"<code-lines{attrs}>\n{body}\n</code-lines>"


new, n = re.subn(r'<code-lines(\s[^>]*file="[^"]*"[^>]*)>.*?</code-lines>', fill, text, flags=re.S)
deck.write_text(new)
print(f"Filled {n} excerpt(s) from {ex['sha'][:8]}")
