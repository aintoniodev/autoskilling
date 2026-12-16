#!/usr/bin/env python3
"""Validate the hormozi skill and the funnel state.

Usage: python3 funnel/scripts/check_skill.py
Checks: SKILL.md frontmatter has name+description; every relative link in SKILL.md and
references/ resolves inside the skill; every manifest row is `extracted` or has a
no-transcript reason; raw/ holds no transcripts; every digest in references/videos/ is
linked from references/sources.md.
"""
import csv, glob, os, re, sys
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = os.path.dirname(ROOT)
VIDEOS = os.path.join(SKILL, "references", "videos")
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")


def main():
    errs = []
    digests = sorted(glob.glob(os.path.join(VIDEOS, "*.md")))

    skill_md = os.path.join(SKILL, "SKILL.md")
    if not os.path.exists(skill_md):
        errs.append("SKILL.md missing")
    else:
        txt = open(skill_md, encoding="utf-8").read()
        m = re.match(r"^---\n(.*?)\n---\n", txt, re.S)
        fm = m.group(1) if m else ""
        if not re.search(r"^name:\s*hormozi\s*$", fm, re.M):
            errs.append("frontmatter: name: hormozi missing")
        if not re.search(r"^description:\s*\S", fm, re.M):
            errs.append("frontmatter: description missing")

    nlinks = 0
    mds = [os.path.join(SKILL, "SKILL.md")] + glob.glob(os.path.join(SKILL, "references", "**", "*.md"), recursive=True)
    for md in filter(os.path.exists, mds):
        text = open(md, encoding="utf-8").read()
        text = re.sub(r"```.*?```", "", text, flags=re.S)
        for target in LINK.findall(text):
            if re.match(r"^[a-z]+:", target) or target.startswith("#"):
                continue
            nlinks += 1
            path = unquote(target.split("#")[0])
            full = os.path.normpath(os.path.join(os.path.dirname(md), path))
            if not full.startswith(SKILL + os.sep):
                errs.append(f"{os.path.relpath(md, SKILL)}: link leaves the skill folder: {target}")
            elif not os.path.exists(full):
                errs.append(f"{os.path.relpath(md, SKILL)}: broken link {target}")

    with open(os.path.join(ROOT, "manifest.tsv"), newline="") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    for r in rows:
        if r["status"] != "extracted" and not r.get("note", "").startswith("no transcript"):
            errs.append(f"manifest {r['id']}: status {r['status']} without no-transcript reason")

    leftovers = [p for ext in ("txt", "vtt", "srt", "m4a", "webm", "opus", "mp3", "wav")
                 for p in glob.glob(os.path.join(ROOT, "raw", "**", f"*.{ext}"), recursive=True)]
    for p in leftovers:
        errs.append(f"transcript/audio left in raw/: {os.path.relpath(p, ROOT)}")

    sources = os.path.join(SKILL, "references", "sources.md")
    linked = set()
    if os.path.exists(sources):
        for t in LINK.findall(open(sources, encoding="utf-8").read()):
            linked.add(os.path.basename(unquote(t.split("#")[0])))
    else:
        errs.append("references/sources.md missing")
    for p in digests:
        name = os.path.basename(p)
        if name not in linked:
            errs.append(f"digest {name} not linked from references/sources.md")

    for e in errs:
        print("FAIL", e)
    print(f"skill: {len(digests)} digests, {nlinks} relative links, {len(rows)} manifest rows, {len(errs)} failures")
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())
