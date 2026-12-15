---
name: "whiteboard-journey"
description: "Explain a project, its metrics or a technical idea as a narrated hand-drawn whiteboard video: the camera travels one Excalidraw-style board (rough.js strokes, Excalifont) and every shape draws itself as the voice names it, with a glossary term on each stop. Use when the user wants something explained as a video, an 'excalidraw journey', a whiteboard explainer, or wants to learn the vocabulary of what they are building."
version: 1
created: "2026-12-15"
updated: "2026-12-15"
---

## When to use

- The person asks to have something explained as a video: "explícamelo en un vídeo", "estilo excalidraw", "whiteboard", "journey", "quiero aprender el vocabulario".
- The subject is the person's own project: metrics, product, architecture, results. Every number on the board must come from the repo or from a measurement made in this session.
- The output is an MP4, usually 2-4 min, narrated in the person's language. Rendering uses HyperFrames, so load the `hyperframes` and `media-use` skills too.

## The format, in numbers

| Element | Value |
|---|---|
| Board | White `#ffffff`, `#dee2e6` dot grid every 40 px. One 1920x1080 stop per narration line, laid out as a snake on a 3-wide grid. |
| Strokes | rough.js: roughness 1.3, bowing 1.2, 3 px. Fills are hachure (gap 9, angle −41°). |
| Ink | `#1e1e1e`. |
| Colour roles | Fixed for the whole film, e.g. blue `#1971c2`/`#a5d8ff` = us, orange `#e8590c`/`#ffd8a8` = rival, green `#2f9e44` = win, red `#e03131` = error, violet `#6741d9` = a third actor. |
| Type | Excalifont (Latin subset, OFL; Virgil as fallback), taken from the `@excalidraw/excalidraw` npm package's `dist/prod/fonts`. Titles 70-78 px, labels 34-48 px, nothing under 28 px. A white text halo keeps text legible over lines. |
| Vocabulary | Every stop teaches one or two terms as `término · English term`: the gloss in grey. |
| Motion: shapes | Draw on with `pathLength=1` + `stroke-dashoffset` 1→0. |
| Motion: text | Written on character by character (opacity stagger). |
| Motion: camera | Travels 1.3 s (power2.inOut) between stops while a grey connector arrow draws itself. The film ends by zooming out to the whole board and holding 4 s: the journey map is the payoff. |
| Timing | The voice is the clock. Each element appears on the word that names it. |

## Procedure

1. **Get the facts first, then write.**
   - Delegate the reading and the measurements; collect every number with its source.
   - Run the experiments the explanation needs before writing a line (worst days, comparisons at equal conditions, live scoring).
   - Every number on screen traces to a file or a measurement. Comparisons on one chart use the same hours or window for every series; print that window as grey fine print.
2. **Write the script as stops**: 6-10 lines of about 35-60 spoken words, one idea each.
   - Arc: hook (a question about the real world) → what we do → ingredients/variables → how it works (models) → how we measure (vocabulary) → the race vs the reference → the tails/worst cases → where the product fits → live status + one-line idea.
   - Write numbers so the TTS reads them well, e.g. "D más uno" instead of "D+1". Check it by transcribing the take back.
   - Save the lines as `narration/s1.txt … sN.txt`.
3. **Voice before the board.**
   - `bash scripts/voice.sh ef_dora es` (Kokoro local; `af_heart en-us` for English) writes `narration/sK.wav` and then `narration/words.json` with per-word timestamps.
   - Real durations set the timing. Never lay out the board first.
4. **Scaffold.**
   - `npx hyperframes init video --skip-skills --skill=hyperframes`, then `npm i -D roughjs`.
   - Copy the two `.woff2` fonts into `assets/fonts/` and `scripts/gen.mjs` into `tools/`.
   - Music: resolve one calm `bgm` with `media-use`, then loop it to length with `ffmpeg … acrossfade=d=3` into `assets/audio/bgm.wav` (volume 0.11).
5. **Draw** in `tools/gen.mjs`, in the STOPS CONTENT section, one `at("sK")` block per line.
   - Primitives: `text`, `rect`, `frect`, `ellipse`, `line`, `dashed`, `arrow`, `carrow`, `curve`, `poly`. Every primitive of a stop takes stop-local coordinates.
   - Time each element with `a.cue("word")`. Accept whisper variants with `"diez/10"`.
   - Real data (a chart line) is read from the CSV inside the generator, never typed by hand.
   - `examples/gridfc-vs-ree/gen.mjs` is a full 9-stop film to copy from: curve, timeline, ablation bars, neural-net/ridge/tree doodles, error-vs-lead-time chart, worst-days line, bars, scoreboard.
6. **Generate and check.** Run `node tools/gen.mjs`, then `npx hyperframes check`. Errors must be zero. `text_over_line` warnings on text inside hachure fills are expected: verify them by eye.
7. **Look before rendering.**
   - `npx hyperframes snapshot --at …` at the END of each stop (just before the camera moves), at frame 0 and at the final zoom. Read the contact sheet.
   - Fix overlaps, text running out of boxes and labels on top of each other.
   - Snapshots taken mid-move look broken; time them right.
8. **Render.** `npx hyperframes preview --background` (give the person the link), then `npx hyperframes render -q delivery -o renders/<name>.mp4`. Check the result with ffprobe (duration, 1920x1080, aac) and volumedetect (peak under −1 dB).
9. **Deliver.** Embed the MP4 in the reply. Put the deeper answers (caveats, numbers that did not fit, open questions) in the text, not in the film.

## Pitfalls (each one cost a render)

- **The generator throws on a cue it cannot find.** Whisper writes numbers as digits ("10", "24", "129"), merges words ("R460") and mangles brand names ("gridfc" → "GRID", "LightGBM" → "late GBM"). Read the error's word list and add `/` aliases.
- **Text reveal must not use `clip-path`.** With 100+ clipped elements HyperFrames warns (`composition_heavy_overlay_count_high`) that captures can go black. Per-character opacity spans avoid it.
- **Pre-drawn elements (t<0) must get no tween.** A `fromTo` at time 0 resets them to hidden on frame 0. The generator filters them out; keep it that way.
- **Primitives already take stop-local coordinates.** Build raw `G.line` arrays only with `ORIGIN[stop]` added. The gridfc film drew a neural network's edges on the wrong stop because of this.
- **Multi-line centred text needs `text-align: center`**, not only a translate, or the lines align left and overflow their box.
- **faster-whisper's PyAV path broke** (`metadata_errors`). `words.py` decodes with ffmpeg to raw PCM instead.
- **Kokoro on a loaded machine takes about 2 min per line.** Voice all lines in one background job, keep CPU-heavy experiments off the machine while voicing, and wait on the job instead of polling.
- **HeyGen voices need a paid HyperFrames plan** (the call is refused on Free). Use Kokoro locally and tell the person they can re-voice later.
- **Two series on one chart from different windows contradict the narration.** Recompute both on the same hours, or keep them on separate charts.

## Files

- `scripts/gen.mjs`: the engine with a one-stop demo. Copy it to `tools/` and fill in STOPS CONTENT.
- `scripts/voice.sh`, `scripts/words.py`: voice every line and extract word timestamps.
- `examples/gridfc-vs-ree/`: the film this skill was distilled from: `gen.mjs`, `SPEC.md` and the nine narration lines. It is a Spanish electricity-demand forecaster explained against REE, with variables, models, metrics, lead time, worst days and live status. It reads `../worst-days/daily.csv` from that project, so it is a reference to copy from, not something to run here.
