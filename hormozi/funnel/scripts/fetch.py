#!/usr/bin/env python3
"""Build manifest.tsv of the 50 latest long-form uploads and fetch transcripts into raw/.

Safe to rerun: keeps existing rows and statuses, only fetches rows still `pending`
whose raw/<id>.txt is missing. Never downloads video.

Usage: python3 scripts/fetch.py [--limit 50] [--no-transcripts]
"""
import argparse, csv, glob, html, json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "manifest.tsv")
RAW = os.path.join(ROOT, "raw")
TMP = os.path.join(ROOT, "raw", ".tmp")
CHANNEL = "https://www.youtube.com/@AlexHormozi/videos"
FIELDS = ["id", "upload_date", "title", "duration", "url", "status", "note"]
LANG_PREF = ["en", "en-US", "en-GB", "en-orig"]


def ytdlp():
    if shutil.which("uvx"):
        return ["uvx", "--from", "yt-dlp", "yt-dlp"]
    return ["yt-dlp"]


def load_manifest():
    if not os.path.exists(MANIFEST):
        return {}
    with open(MANIFEST, newline="") as f:
        return {r["id"]: r for r in csv.DictReader(f, delimiter="\t")}


def save_manifest(rows):
    ordered = sorted(rows.values(), key=lambda r: (r["upload_date"] or "0", r["id"]), reverse=True)
    with open(MANIFEST, "w", newline="") as f:
        w = csv.DictWriter(f, FIELDS, delimiter="\t", lineterminator="\n")
        w.writeheader()
        for r in ordered:
            w.writerow({k: r.get(k, "") for k in FIELDS})


def list_channel(limit):
    out = subprocess.run(
        ytdlp() + ["--flat-playlist", "--playlist-end", str(limit + 10), "-J", CHANNEL],
        capture_output=True, text=True, check=True).stdout
    entries = json.loads(out)["entries"]
    vids = [e for e in entries if "/shorts/" not in (e.get("url") or "")]
    return vids[:limit]


def fmt(t):
    t = int(t)
    return f"[{t // 60:02d}:{t % 60:02d}]"


def to_seconds(ts):
    h, m, s = ts.split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)


CUE = re.compile(r"^(\d+:\d\d:\d\d\.\d+) --> ")


def vtt_to_text(path):
    """Deduplicate rolling auto-captions; emit paragraphs prefixed by [mm:ss] every ~30s."""
    paras, cur, last_mark, last_line = [], [], None, None
    start = None
    with open(path, encoding="utf-8") as f:
        lines = f.read().splitlines()
    i = 0
    while i < len(lines):
        m = CUE.match(lines[i])
        if not m:
            i += 1
            continue
        start = to_seconds(m.group(1))
        i += 1
        while i < len(lines) and lines[i] != "":
            raw = lines[i]
            i += 1
            txt = html.unescape(re.sub(r"<[^>]+>", "", raw)).strip()
            if not txt or txt == last_line:
                continue
            last_line = txt
            if last_mark is None or start - last_mark >= 30:
                if cur:
                    paras.append(cur)
                cur = [fmt(start)]
                last_mark = start
            cur.append(txt)
    if cur:
        paras.append(cur)
    return "\n\n".join(p[0] + " " + " ".join(p[1:]) for p in paras) + "\n"


def fetch_ytdlp(vid):
    os.makedirs(TMP, exist_ok=True)
    for f in glob.glob(os.path.join(TMP, vid + ".*")):
        os.remove(f)
    r = subprocess.run(
        ytdlp() + ["--skip-download", "--write-subs", "--write-auto-subs", "--sub-langs", "en.*",
                   "--sub-format", "vtt", "--no-simulate", "-O", "%(upload_date)s\t%(duration)s",
                   "--sleep-subtitles", "2", "-o", os.path.join(TMP, "%(id)s.%(ext)s"),
                   f"https://www.youtube.com/watch?v={vid}"],
        capture_output=True, text=True)
    meta = r.stdout.strip().splitlines()
    date, dur = (meta[-1].split("\t") + [""])[:2] if meta else ("", "")
    vtts = glob.glob(os.path.join(TMP, vid + ".*.vtt"))
    by_lang = {os.path.basename(p)[len(vid) + 1:-4]: p for p in vtts}
    chosen = next((by_lang[l] for l in LANG_PREF if l in by_lang), None) or (sorted(vtts)[0] if vtts else None)
    text = vtt_to_text(chosen) if chosen else None
    for p in vtts:
        os.remove(p)
    err = "" if text else (r.stderr.strip().splitlines() or ["no en subtitles"])[-1][:200]
    return date, dur, text, err


def fetch_api(vid):
    """Fallback: youtube-transcript-api via uv."""
    code = (
        "import sys,json\n"
        "from youtube_transcript_api import YouTubeTranscriptApi as A\n"
        "t=A().fetch(sys.argv[1],languages=['en','en-US','en-GB'])\n"
        "print(json.dumps([[s.start,s.text] for s in t]))\n")
    r = subprocess.run(["uv", "run", "--no-project", "--with", "youtube-transcript-api", "python", "-I", "-c", code, vid],
                       capture_output=True, text=True)
    if r.returncode != 0:
        return None, (r.stderr.strip().splitlines() or ["api failed"])[-1][:200]
    paras, cur, last_mark = [], [], None
    for start, txt in json.loads(r.stdout):
        txt = " ".join(txt.split())
        if last_mark is None or start - last_mark >= 30:
            if cur:
                paras.append(cur)
            cur, last_mark = [fmt(start)], start
        cur.append(txt)
    if cur:
        paras.append(cur)
    return "\n\n".join(p[0] + " " + " ".join(p[1:]) for p in paras) + "\n", ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=50)
    ap.add_argument("--no-transcripts", action="store_true")
    a = ap.parse_args()
    os.makedirs(RAW, exist_ok=True)
    rows = load_manifest()
    if len(rows) < a.limit:
        for e in list_channel(a.limit):
            if e["id"] not in rows:
                rows[e["id"]] = {"id": e["id"], "upload_date": "", "title": e.get("title", ""),
                                 "duration": str(int(e.get("duration") or 0)),
                                 "url": f"https://www.youtube.com/watch?v={e['id']}",
                                 "status": "pending", "note": ""}
        save_manifest(rows)
    if a.no_transcripts:
        return
    for vid, row in rows.items():
        out = os.path.join(RAW, vid + ".txt")
        if row["status"] != "pending" and row["upload_date"]:
            continue
        if row["status"] == "transcribed" and os.path.exists(out) and row["upload_date"]:
            continue
        date, dur, text, err = fetch_ytdlp(vid)
        if date and date != "NA":
            row["upload_date"] = date
        if dur and dur != "NA":
            row["duration"] = str(int(float(dur)))
        if row["status"] == "pending" and not os.path.exists(out):
            if not text:
                text, err2 = fetch_api(vid)
                err = err if text is None else ""
                err = err or err2
            if text:
                with open(out, "w", encoding="utf-8") as f:
                    f.write(text)
                row["status"], row["note"] = "transcribed", ""
            else:
                row["note"] = "no transcript: " + err
        elif row["status"] == "pending" and os.path.exists(out):
            row["status"] = "transcribed"
        save_manifest(rows)
        print(f"{vid}\t{row['upload_date']}\t{row['status']}\t{row['note']}", flush=True)
    shutil.rmtree(TMP, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
