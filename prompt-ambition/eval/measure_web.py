import gzip, re, sys, pathlib, subprocess, tempfile
repo = pathlib.Path(sys.argv[1])
out = pathlib.Path(tempfile.mkdtemp(prefix="webdist-"))
r = subprocess.run(["bunx", "vite", "build", "--outDir", str(out), "--emptyOutDir"], cwd=repo/"web", capture_output=True, text=True)
if r.returncode: print("BUILD FAILED", r.stderr[-2000:]); sys.exit(1)
html = (out/"index.html").read_text()
refs = re.findall(r'(?:src|href)="(/[^"]+\.(?:js|css))"', html)
tot = {"js":0,"css":0}
for ref in dict.fromkeys(refs):
    b = (out/ref.lstrip("/")).read_bytes()
    tot[ref.rsplit(".",1)[1]] += len(gzip.compress(b, 9))
alljs = sum(len(gzip.compress(p.read_bytes(),9)) for p in out.rglob("*.js"))
print(f"initial_js_gz={tot['js']} initial_css_gz={tot['css']} initial_files={len(set(refs))} all_js_gz={alljs}")
