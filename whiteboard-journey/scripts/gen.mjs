// Whiteboard-journey generator: builds compositions/board.html (one hand-drawn board the
// camera travels across, one 1920x1080 "stop" per narration line) and index.html
// (board host + one <audio> per narration line + music), timed from narration/words.json.
// Run from the HyperFrames project root: node tools/gen.mjs
// Edit only the STOPS CONTENT section; everything else is the engine.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const rough = require("roughjs/bundled/rough.cjs.js");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const G = rough.generator();
const WORDS = JSON.parse(fs.readFileSync(path.join(ROOT, "narration/words.json"), "utf8"));

const C = {
  ink: "#1e1e1e", grey: "#868e96",
  blue: "#1971c2", blueF: "#a5d8ff",
  orange: "#e8590c", orangeF: "#ffd8a8",
  violet: "#6741d9", violetF: "#d0bfff",
  green: "#2f9e44", greenF: "#b2f2bb",
  red: "#e03131", redF: "#ffc9c9",
  yellowF: "#ffec99",
};

// ---------- timing ----------
// stops = narration lines s1..sN, laid out as a snake on a COLS-wide grid
const STOPS = Object.keys(WORDS).sort((a, b) => +a.slice(1) - +b.slice(1));
const COLS = Math.min(3, STOPS.length);
const ROWS = Math.ceil(STOPS.length / COLS);
const BW = 1920 * COLS, BH = 1080 * ROWS;
const ORIGIN = {};
STOPS.forEach((s, i) => {
  const r = Math.floor(i / COLS), c = r % 2 ? COLS - 1 - (i % COLS) : i % COLS;
  ORIGIN[s] = [c * 1920, r * 1080];
});
const MOVE = 1.3; // camera travel between stops
const T = {};
let t0 = 0.8;
for (const s of STOPS) {
  T[s] = t0;
  t0 += WORDS[s].dur + MOVE + 0.35;
}
const LAST = STOPS[STOPS.length - 1];
const VOICE_END = T[LAST] + WORDS[LAST].dur;
const ZOOM_AT = VOICE_END + 0.6;
const TOTAL = +(ZOOM_AT + 2.6 + 4.0).toFixed(2);

const norm = (w) =>
  w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9+]/g, "");

// time (absolute) when `key` is spoken in scene s (nth occurrence), plus offset
function cue(s, key, { nth = 0, off = 0 } = {}) {
  if (key.includes("/")) {
    for (const k of key.split("/")) { try { return cue(s, k, { nth, off }); } catch {} }
    throw new Error(`cue not found: ${s} "${key}"`);
  }
  const ws = WORDS[s].words;
  const keys = key.split(" ").map(norm);
  let seen = 0;
  for (let i = 0; i < ws.length; i++) {
    let ok = true;
    for (let k = 0; k < keys.length; k++) {
      const w = ws[i + k] ? norm(ws[i + k].w) : "";
      if (!(w === keys[k] || (keys[k].length >= 4 && w.startsWith(keys[k])))) { ok = false; break; }
    }
    if (ok) {
      if (seen === nth) return +(T[s] + ws[i].s + off).toFixed(3);
      seen++;
    }
  }
  throw new Error(`cue not found: ${s} "${key}" nth=${nth}\n  words: ${ws.map((x) => x.w).join(" ")}`);
}

// ---------- drawing primitives ----------
const svgParts = [];
const htmlParts = [];
const anims = [];
let N = 0;
let seed = 7;

function addDrawable(drawables, t, dur, extra = {}) {
  const id = `b-e${++N}`;
  const paths = [];
  for (const dr of [].concat(drawables)) {
    for (const p of G.toPaths(dr)) {
      const stroke = p.stroke === "none" ? p.fill : p.stroke;
      const sw = p.strokeWidth || 1;
      paths.push(
        `<path d="${p.d.replace(/(\d+\.\d{2})\d+/g, "$1")}" pathLength="1" stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round"${extra.dash ? ` data-dash="1"` : ""}/>`,
      );
    }
  }
  svgParts.push(`<g id="${id}" class="ink">${paths.join("")}</g>`);
  anims.push({ id, kind: "draw", t, dur, dash: !!extra.dash });
  return id;
}

const opt = (o = {}) => ({ roughness: 1.3, bowing: 1.2, strokeWidth: 3, stroke: C.ink, seed: ++seed, ...o });
const fillOpt = (fill, o = {}) => opt({ fill, fillStyle: "hachure", hachureGap: 9, hachureAngle: -41, fillWeight: 2.2, ...o });

function rect(x, y, w, h, t, dur = 0.7, o = {}) { return addDrawable(G.rectangle(x, y, w, h, opt(o)), t, dur); }
function frect(x, y, w, h, fill, t, dur = 0.9, o = {}) { return addDrawable(G.rectangle(x, y, w, h, fillOpt(fill, o)), t, dur); }
function ellipse(cx, cy, w, h, t, dur = 0.6, o = {}) { return addDrawable(G.ellipse(cx, cy, w, h, opt(o)), t, dur); }
function line(x1, y1, x2, y2, t, dur = 0.5, o = {}) { return addDrawable(G.line(x1, y1, x2, y2, opt(o)), t, dur); }
function curve(pts, t, dur = 1.2, o = {}) { return addDrawable(G.curve(pts, opt(o)), t, dur); }
function poly(pts, t, dur = 1.2, o = {}) { return addDrawable(G.linearPath(pts, opt(o)), t, dur); }
function dashed(x1, y1, x2, y2, t, dur = 0.6, o = {}) {
  // a dashed line built from short rough segments
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 34));
  const ds = [];
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 0.55) / n;
    ds.push(G.line(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * b, y1 + (y2 - y1) * b, opt({ roughness: 0.6, ...o })));
  }
  return addDrawable(ds, t, dur);
}
function arrow(x1, y1, x2, y2, t, dur = 0.6, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 26, s = 0.45;
  return addDrawable(
    [
      G.line(x1, y1, x2, y2, opt(o)),
      G.line(x2, y2, x2 - L * Math.cos(a - s), y2 - L * Math.sin(a - s), opt(o)),
      G.line(x2, y2, x2 - L * Math.cos(a + s), y2 - L * Math.sin(a + s), opt(o)),
    ],
    t, dur,
  );
}
function carrow(pts, t, dur = 0.8, o = {}) {
  const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1];
  const a = Math.atan2(y2 - y1, x2 - x1), L = 26, s = 0.45;
  return addDrawable(
    [
      G.curve(pts, opt(o)),
      G.line(x2, y2, x2 - L * Math.cos(a - s), y2 - L * Math.sin(a - s), opt(o)),
      G.line(x2, y2, x2 - L * Math.cos(a + s), y2 - L * Math.sin(a + s), opt(o)),
    ],
    t, dur,
  );
}

// text: "main | gloss" renders the part after | in grey (the English term)
function text(x, y, str, t, { size = 44, color = C.ink, anchor = "l", dur, staticText = false, lh = 1.15, w } = {}) {
  const id = `b-t${++N}`;
  const [main, gloss] = str.split(" | ");
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const chars = (str2) => staticText ? esc(str2).replace(/\n/g, "<br>") : [...str2].map((ch) => (ch === "\n" ? "<br>" : ch === " " ? " " : `<span class="c">${esc(ch)}</span>`)).join("");
  const inner = chars(main) + (gloss ? ` <span class="gl">${chars("· " + gloss)}</span>` : "");
  const ta = anchor === "c" ? "center" : anchor === "r" ? "right" : "left";
  const tx = anchor === "c" ? "translateX(-50%)" : anchor === "r" ? "translateX(-100%)" : "none";
  const width = w ? `width:${w}px;white-space:normal;` : "";
  htmlParts.push(
    `<div id="${id}" class="tx" data-layout-allow-occlusion style="left:${x}px;top:${y}px;font-size:${size}px;color:${color};line-height:${lh};transform:${tx};text-align:${ta};${width}">${inner}</div>`,
  );
  if (!staticText) anims.push({ id, kind: "write", t, dur: dur ?? Math.min(1.3, 0.25 + str.length * 0.028) });
  return id;
}

// stop-local helpers
function at(s) {
  const [ox, oy] = ORIGIN[s];
  return {
    X: (x) => ox + x, Y: (y) => oy + y,
    rect: (x, y, w, h, t, d, o) => rect(ox + x, oy + y, w, h, t, d, o),
    frect: (x, y, w, h, f, t, d, o) => frect(ox + x, oy + y, w, h, f, t, d, o),
    ellipse: (x, y, w, h, t, d, o) => ellipse(ox + x, oy + y, w, h, t, d, o),
    line: (x1, y1, x2, y2, t, d, o) => line(ox + x1, oy + y1, ox + x2, oy + y2, t, d, o),
    dashed: (x1, y1, x2, y2, t, d, o) => dashed(ox + x1, oy + y1, ox + x2, oy + y2, t, d, o),
    arrow: (x1, y1, x2, y2, t, d, o) => arrow(ox + x1, oy + y1, ox + x2, oy + y2, t, d, o),
    carrow: (pts, t, d, o) => carrow(pts.map(([x, y]) => [ox + x, oy + y]), t, d, o),
    curve: (pts, t, d, o) => curve(pts.map(([x, y]) => [ox + x, oy + y]), t, d, o),
    poly: (pts, t, d, o) => poly(pts.map(([x, y]) => [ox + x, oy + y]), t, d, o),
    text: (x, y, str, t, o) => text(ox + x, oy + y, str, t, o),
    cue: (k, o) => cue(s, k, o),
    T: T[s],
  };
}


// ======================= STOPS CONTENT =======================
// One block per narration line. Coordinates are stop-local (0..1920, 0..1080).
// Time every element with a.cue("word") so it appears when the voice says it.
// "main | gloss" text prints the gloss in grey (use it for the English term).
// Use "a/b" in a cue to accept whisper variants ("diez/10", "prerregistro/preregistro").
{
  const a = at("s1");
  a.text(150, 90, "Title on frame 0", 0, { size: 76, staticText: true }); // frame 0 is the thumbnail
  a.line(160, 190, 1100, 196, -1, 0.01, { strokeWidth: 4, stroke: C.yellowF }); // t<0: drawn from frame 0
  const t = a.cue("curve/curva");
  a.curve([[200, 800], [500, 500], [800, 650], [1100, 400], [1400, 550]], t - 0.4, 2.0, { strokeWidth: 5 });
  a.frect(1500, 300, 330, 140, C.blueF, a.cue("us/nosotros"), 0.9, { stroke: C.blue });
  a.text(1665, 340, "us", a.cue("us/nosotros"), { size: 40, anchor: "c", color: C.blue });
  a.text(200, 975, "término | term", a.cue("term/término"), { size: 46 });
}
// add at("s2") ... at("sN") blocks here, one per narration line

// ---------- journey connectors (drawn while the camera travels) ----------
const CONN = STOPS.slice(0, -1).map((s, i) => {
  const [ax, ay] = ORIGIN[s], [bx, by] = ORIGIN[STOPS[i + 1]];
  if (ay === by) {
    const y = ay + 980, x = Math.max(ax, bx); // shared vertical border
    return bx > ax ? [s, [x - 40, y], [x + 40, y]] : [s, [x + 40, y], [x - 40, y]];
  }
  const x = ax + (ax === 0 ? 140 : 1780), y = by; // shared horizontal border
  return [s, [x, y - 40], [x, y + 40]];
});
for (const [s, p1, p2] of CONN) {
  const tm = T[s] + WORDS[s].dur + 0.15;
  arrow(p1[0], p1[1], p2[0], p2[1], tm, MOVE, { stroke: C.grey, strokeWidth: 3 });
}

// ---------- camera ----------
const cam = [];
STOPS.forEach((s, i) => {
  if (i === 0) return;
  const prev = STOPS[i - 1];
  const tm = T[prev] + WORDS[prev].dur + 0.15;
  const [ox, oy] = ORIGIN[s];
  cam.push(`tl.to("#b-cam", { x: ${-ox}, y: ${-oy}, duration: ${MOVE}, ease: "power2.inOut" }, ${tm.toFixed(3)});`);
});
cam.push(`tl.to("#b-cam", { x: 0, y: 0, scale: ${1 / Math.max(COLS, ROWS)}, duration: 2.6, ease: "power2.inOut" }, ${ZOOM_AT.toFixed(3)});`);

// ---------- emit ----------
const animJs = anims
  .filter((x) => x.t >= 0)
  .map((x) => {
    const t = Math.max(0, x.t).toFixed(3);
    if (x.kind === "draw")
      return `tl.fromTo("#${x.id} path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${x.dur}, ease: "none" }, ${x.t < 0 ? 0 : t});`;
    return `tl.fromTo("#${x.id} .c", { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none", stagger: { amount: ${x.dur.toFixed(2)} } }, ${t});`;
  })
  .join("\n    ");
// elements whose t<0 are drawn from frame 0
const preDrawn = anims.filter((x) => x.t < 0).map((x) => `#${x.id} path`);

const board = `<template>
  <style>
    @font-face { font-family: "Excalifont"; src: url("assets/fonts/Excalifont-Latin.woff2") format("woff2"); }
    @font-face { font-family: "Virgil"; src: url("assets/fonts/Virgil.woff2") format("woff2"); }
    #root { position: absolute; inset: 0; overflow: hidden; background: #ffffff; }
    #b-cam { position: absolute; left: 0; top: 0; width: ${BW}px; height: ${BH}px; transform-origin: 0 0;
      background-color: #ffffff;
      background-image: radial-gradient(circle, #dee2e6 1.6px, transparent 1.8px);
      background-size: 40px 40px; }
    #b-svg { position: absolute; left: 0; top: 0; }
    #b-svg path { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
    ${preDrawn.length ? preDrawn.join(", ") + " { stroke-dashoffset: 0; }" : ""}
    .tx { position: absolute; font-family: "Excalifont", "Virgil", sans-serif; white-space: pre; text-shadow: 0 0 3px #fff, 0 0 6px #fff, 0 0 9px #fff; }
    .tx .c { opacity: 0; }
    .tx .gl { color: #868e96; }
  </style>
  <div id="root" data-composition-id="board" data-width="1920" data-height="1080" data-layout-allow-overflow data-layout-allow-overlap>
    <div id="b-cam">
      <svg id="b-svg" width="${BW}" height="${BH}" viewBox="0 0 ${BW} ${BH}">
        ${svgParts.join("\n        ")}
      </svg>
      ${htmlParts.join("\n      ")}
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.set("#b-cam", { x: 0, y: 0, scale: 1 }, 0);
    ${animJs}
    ${cam.join("\n    ")}
    tl.set({}, {}, ${TOTAL});
    window.__timelines["board"] = tl;
  </script>
</template>
`;
fs.writeFileSync(path.join(ROOT, "compositions/board.html"), board);

const audio = STOPS.map(
  (s, i) =>
    `<audio id="vo-${s}" class="clip" src="narration/${s}.wav" data-start="${T[s].toFixed(3)}" data-duration="${WORDS[s].dur.toFixed(3)}" data-track-index="${2}" data-volume="1"></audio>`,
).join("\n      ");

const index = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #ffffff; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1920" data-height="1080">
      <div id="board" data-composition-id="board" data-composition-src="compositions/board.html" data-start="0" data-duration="${TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>
      ${audio}
      <audio id="bgm" class="clip" src="assets/audio/bgm.wav" data-start="0" data-duration="${TOTAL}" data-track-index="3" data-volume="0.11" data-fade-in="1.5" data-fade-out="3"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(ROOT, "index.html"), index);
console.log(JSON.stringify({ total: TOTAL, starts: T, elements: N }, null, 1));
