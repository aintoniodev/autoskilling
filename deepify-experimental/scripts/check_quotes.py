#!/usr/bin/env python3
"""Check that quotes really appear on their cited pages.

Input: a TSV file with lines `url<TAB>quote` (or JSON lines {"url":..,"quote":..}).
Output (stdout): TSV `status<TAB>score<TAB>url<TAB>quote`, then a summary line.
status: FOUND (normalized substring), CLOSE (best fuzzy window >= 0.85),
        NOT_FOUND, FETCH_FAILED.
Fetches raw pages with curl (never a summarizing fetcher); PDFs go through pdftotext.
Local sources: `file://...`, an absolute path, or `./relative` path, optionally
followed by `:LINE`, `:START-END` or `#L12-L20`; the whole file is searched.
Only HTML responses have tags stripped, so markdown and code keep `<...>`.
"""
import difflib, html, json, os, re, subprocess, sys, tempfile, unicodedata
from urllib.parse import unquote

CACHE = {}

def local_path(url):
    if url.startswith("file://"):
        p = unquote(url[len("file://"):])
    elif url.startswith(("/", "./", "../", "~/")):
        p = os.path.expanduser(url)
    else:
        return None
    return re.sub(r"(#L\d+(-L?\d+)?|:\d+(-\d+)?)$", "", p)

def fetch(url):
    if url in CACHE:
        return CACHE[url]
    text = None
    lp = local_path(url)
    if lp is not None:
        if os.path.isfile(lp):
            if open(lp, "rb").read(5) == b"%PDF-":
                text = subprocess.run(["pdftotext", "-q", lp, "-"],
                                      capture_output=True, text=True).stdout
            else:
                text = open(lp, encoding="utf-8", errors="replace").read()
        CACHE[url] = text
        return text
    with tempfile.NamedTemporaryFile(suffix=".bin") as f:
        r = subprocess.run(["curl", "-sL", "--max-time", "40", "-A",
                            "Mozilla/5.0 (research-quote-check)", "-o", f.name,
                            "-w", "%{http_code} %{content_type}", url],
                           capture_output=True, text=True)
        meta = r.stdout.strip().split(" ", 1)
        code = meta[0] if meta else "000"
        ctype = meta[1] if len(meta) > 1 else ""
        if r.returncode == 0 and code.startswith("2"):
            raw = open(f.name, "rb").read()
            if "pdf" in ctype or raw[:5] == b"%PDF-":
                p = subprocess.run(["pdftotext", "-q", f.name, "-"],
                                   capture_output=True, text=True)
                text = p.stdout
            else:
                s = raw.decode("utf-8", "replace")
                head = s[:1024].lstrip().lower()
                if "html" in ctype or head.startswith(("<!doctype html", "<html")):
                    s = re.sub(r"(?is)<(script|style|noscript)[^>]*>.*?</\1>", " ", s)
                    s = re.sub(r"(?s)<[^>]+>", " ", s)
                    s = html.unescape(s)
                text = s
    CACHE[url] = text
    return text

def norm(s):
    s = unicodedata.normalize("NFKC", s)
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("–", "-").replace("—", "-").replace("×", "x")
    s = re.sub(r"[^\w%.$+\-' ]+", " ", s.lower())
    return re.sub(r"\s+", " ", s).strip()

def best_window(q, t):
    if not q:
        return 0.0, ""
    n = len(q)
    words = q.split()
    anchor = max(words, key=len) if words else ""
    best, bw = 0.0, ""
    starts = [m.start() for m in re.finditer(re.escape(anchor), t)][:200] if anchor else []
    for st in starts:
        for off in range(-n, 1, max(1, n // 8)):
            a = max(0, st + off)
            w = t[a:a + n]
            r = difflib.SequenceMatcher(None, q, w).ratio()
            if r > best:
                best, bw = r, w
    return best, bw

def main(path):
    rows = []
    for line in open(path, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.strip():
            continue
        if line.lstrip().startswith("{"):
            o = json.loads(line); rows.append((o["url"].strip(), o["quote"]))
        elif "\t" in line:
            u, q = line.split("\t", 1); rows.append((u.strip(), q))
    counts = {}
    for url, quote in rows:
        t = fetch(url)
        if t is None:
            status, score = "FETCH_FAILED", 0.0
        else:
            nt, nq = norm(t), norm(quote)
            if nq and nq in nt:
                status, score = "FOUND", 1.0
            else:
                score, window = best_window(nq, nt)
                nums_q = re.findall(r"\d+(?:\.\d+)?", nq)
                nums_ok = all(re.search(r"(?<![\d.])" + re.escape(x) + r"(?![\d])", window) for x in nums_q)
                status = "CLOSE" if score >= 0.85 and nums_ok else "NOT_FOUND"
        counts[status] = counts.get(status, 0) + 1
        print(f"{status}\t{score:.2f}\t{url}\t{quote[:120]}")
    total = len(rows)
    checkable = total - counts.get("FETCH_FAILED", 0)
    ok = counts.get("FOUND", 0) + counts.get("CLOSE", 0)
    rate = ok / checkable if checkable else 0.0
    print(f"# total={total} found={counts.get('FOUND',0)} close={counts.get('CLOSE',0)} "
          f"not_found={counts.get('NOT_FOUND',0)} fetch_failed={counts.get('FETCH_FAILED',0)} "
          f"verbatim_rate_of_checkable={rate:.3f}")

if __name__ == "__main__":
    main(sys.argv[1])
