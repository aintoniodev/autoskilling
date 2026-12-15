"""Word timestamps for each narration wav -> words.json {s1: {dur, words:[{w,s,e}]}}.

Usage: python words.py <narration_dir>   (language from $WHISPER_LANG, default es)
Decodes with ffmpeg to raw PCM: faster-whisper's own PyAV path breaks on some PyAV versions.
"""

import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

d = Path(sys.argv[1])
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
out = {}
for wav in sorted(d.glob("s*.wav")):
    a = np.frombuffer(
        subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(wav), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
            capture_output=True,
        ).stdout,
        np.float32,
    )
    segs, _ = m.transcribe(a, language=os.environ.get("WHISPER_LANG", "es"), word_timestamps=True)
    words = [
        {"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)}
        for s in segs
        for w in s.words
    ]
    out[wav.stem] = {"dur": round(len(a) / 16000, 3), "words": words}
    print(wav.stem, out[wav.stem]["dur"], " ".join(x["w"] for x in words), flush=True)
(d / "words.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
