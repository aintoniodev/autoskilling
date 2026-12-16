#!/usr/bin/env python3
"""Validate digests against the template, video durations and transcripts.

Usage: python3 scripts/check_digests.py [--promote] [ids...]
  --promote  for every passing digest of a `transcribed` video: set status `extracted`
             in manifest.tsv and delete raw/<id>.txt.
Exit 1 on any failure.
"""
import csv, os, re, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "manifest.tsv")
RAW = os.path.join(ROOT, "raw")
DIG = os.path.join(os.path.dirname(ROOT), "references", "videos")
SECTIONS = ["Thesis", "Frameworks", "Numbers and claims", "Tactics and scripts", "Quotes", "Tags",
            "New vs prior research"]
TAGS = {"offers", "pricing", "leads", "content", "ads", "sales", "money-models", "retention", "launches",
        "brand", "hiring-ops", "mindset", "other"}
TS = re.compile(r"\[(?:(\d+):)?(\d{1,3}):(\d\d)\]")
QUOTE = re.compile(r'^- (\[[\d:]+\]) "(.+)"\s*$')
QUOTE_TOL = 75  # seconds between cited timestamp and where the quote sits in the transcript


def secs(m):
    h, mm, ss = m.groups()
    return int(h or 0) * 3600 + int(mm) * 60 + int(ss)


def norm(s):
    s = unicodedata.normalize("NFKC", s).lower().replace("’", "'").replace("‘", "'")
    s = re.sub(r"\[(music|laughter|applause)\]", " ", s)
    s = re.sub(r"[^a-z0-9$%']+", " ", s)
    return s.replace("'", "")


def load_transcript(path):
    """Return normalized text and a list of (char_offset, seconds) markers."""
    text, marks = "", []
    with open(path, encoding="utf-8") as f:
        for para in f.read().split("\n\n"):
            m = TS.match(para.strip())
            if not m:
                continue
            marks.append((len(text), secs(m)))
            text += " " + norm(para.strip()[m.end():]) + " "
    return re.sub(r" +", " ", text) if False else text, marks


def find_times(text, marks, q):
    nq = " ".join(norm(q).split())
    flat = text
    # collapse spaces while keeping a map back to original offsets
    out, idx = [], []
    prev_space = False
    for i, ch in enumerate(flat):
        if ch == " ":
            if prev_space:
                continue
            prev_space = True
        else:
            prev_space = False
        out.append(ch)
        idx.append(i)
    s = "".join(out)
    times, start = [], 0
    while True:
        p = s.find(nq, start)
        if p < 0:
            return times
        off = idx[p]
        t = max((sec for o, sec in marks if o <= off), default=0)
        times.append(t)
        start = p + 1


def sections(md):
    parts, cur = {}, None
    for line in md.splitlines():
        if line.startswith("## "):
            cur = line[3:].strip()
            parts[cur] = []
        elif cur:
            parts[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in parts.items()}


def check(row):
    errs = []
    vid, date = row["id"], row["upload_date"]
    d = f"{date[:4]}-{date[4:6]}-{date[6:]}" if len(date) == 8 else date
    path = os.path.join(DIG, f"{d}-{vid}.md")
    if not os.path.exists(path):
        return [f"missing digest {os.path.relpath(path, ROOT)}"], path
    md = open(path, encoding="utf-8").read()
    if f"watch?v={vid}" not in md:
        errs.append("url missing")
    secs_ = sections(md)
    for s in SECTIONS:
        if s not in secs_:
            errs.append(f"missing section '{s}'")
        elif not secs_[s]:
            errs.append(f"empty section '{s}'")
    dur = int(row["duration"] or 0)
    for m in TS.finditer(md):
        if secs(m) > dur:
            errs.append(f"timestamp {m.group(0)} beyond duration {dur}s")
    tags = {t.strip() for t in re.split(r"[,\n]", secs_.get("Tags", "")) if t.strip()}
    bad = tags - TAGS
    if bad:
        errs.append(f"unknown tags {sorted(bad)}")
    qlines = [l for l in secs_.get("Quotes", "").splitlines() if l.startswith("- ")]
    quotes = [QUOTE.match(l) for l in qlines]
    if any(q is None for q in quotes):
        errs.append("quote line not in format - [mm:ss] \"...\"")
    quotes = [q for q in quotes if q]
    if not 5 <= len(quotes) <= 15:
        errs.append(f"{len(quotes)} quotes (need 5-15)")
    raw = os.path.join(RAW, vid + ".txt")
    if os.path.exists(raw):
        text, marks = load_transcript(raw)
        for q in quotes:
            t = secs(TS.match(q.group(1)))
            times = find_times(text, marks, q.group(2))
            if not times:
                errs.append(f"quote not verbatim: {q.group(2)[:70]!r}")
            elif min(abs(t - x) for x in times) > QUOTE_TOL:
                errs.append(f"quote at {q.group(1)} found at {[f'{x//60}:{x%60:02d}' for x in times]}: {q.group(2)[:50]!r}")
    elif row["status"] != "extracted":
        errs.append("no transcript to verify quotes against")
    return errs, path


def main():
    args = sys.argv[1:]
    promote = "--promote" in args
    only = {a for a in args if not a.startswith("--")}
    with open(MANIFEST, newline="") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    fields = list(rows[0].keys())
    failed = ok = skipped = 0
    for row in rows:
        if only and row["id"] not in only:
            continue
        if row["status"] == "pending":
            if row.get("note", "").startswith("no transcript"):
                skipped += 1
                continue
            print(f"FAIL {row['id']}: still pending without a no-transcript reason")
            failed += 1
            continue
        errs, path = check(row)
        if errs:
            failed += 1
            print(f"FAIL {row['id']} ({os.path.relpath(path, ROOT)})")
            for e in errs:
                print(f"   - {e}")
            continue
        ok += 1
        if promote and row["status"] == "transcribed":
            row["status"] = "extracted"
            raw = os.path.join(RAW, row["id"] + ".txt")
            if os.path.exists(raw):
                os.remove(raw)
    if promote:
        with open(MANIFEST, "w", newline="") as f:
            w = csv.DictWriter(f, fields, delimiter="\t", lineterminator="\n")
            w.writeheader()
            w.writerows(rows)
    print(f"digests: {ok} pass, {failed} fail, {skipped} without transcript")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
