#!/usr/bin/env bash
# Voice every narration line (narration/s1.txt … sN.txt) with local Kokoro, then extract
# word timestamps into narration/words.json with faster-whisper.
# Usage (from the HyperFrames project root): bash voice.sh [voice] [lang]
#   defaults: ef_dora es   (English: af_heart en-us)
# Needs a Python venv with kokoro-onnx, soundfile and faster-whisper; set KVENV to it.
set -euo pipefail
VOICE="${1:-ef_dora}"
LANG_CODE="${2:-es}"
KVENV="${KVENV:?set KVENV to a venv with kokoro-onnx soundfile faster-whisper}"
HERE="$(cd "$(dirname "$0")" && pwd)"
cd narration
for f in s*.txt; do
  s="${f%.txt}"
  HYPERFRAMES_PYTHON="$KVENV/bin/python" npx hyperframes tts --text-file "$f" \
    --voice "$VOICE" --lang "$LANG_CODE" -o "$s.wav" >/dev/null 2>&1
  printf '%s %ss\n' "$s" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$s.wav")"
done
cd ..
WHISPER_LANG="${LANG_CODE%%-*}" "$KVENV/bin/python" "$HERE/words.py" narration
