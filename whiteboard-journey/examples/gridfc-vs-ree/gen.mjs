// Builds compositions/board.html (one hand-drawn whiteboard the camera travels across)
// and index.html (board host + narration + music), timed from narration/words.json.
// Run: node tools/gen.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const rough = require("roughjs/bundled/rough.cjs.js");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const G = rough.generator();
const WORDS = JSON.parse(fs.readFileSync(path.join(ROOT, "narration/words.json"), "utf8"));
const DAILY = fs.readFileSync(path.join(ROOT, "../worst-days/daily.csv"), "utf8");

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
const STOPS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"];
const ORIGIN = {
  s1: [0, 0], s2: [1920, 0], s3: [3840, 0],
  s4: [3840, 1080], s5: [1920, 1080], s6: [0, 1080],
  s7: [0, 2160], s8: [1920, 2160], s9: [3840, 2160],
};
const MOVE = 1.3; // camera travel between stops
const T = {};
let t0 = 0.8;
for (const s of STOPS) {
  T[s] = t0;
  t0 += WORDS[s].dur + MOVE + 0.35;
}
const VOICE_END = T.s9 + WORDS.s9.dur;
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

// ======================= S1: la curva =======================
{
  const a = at("s1");
  a.text(150, 90, "¿Cuánta electricidad gastará España mañana?", 0, { size: 76, staticText: true });
  a.line(160, 190, 1500, 196, 0, 0.01, { strokeWidth: 4, stroke: C.yellowF }); // underline, visible on frame 0
  anims[anims.length - 1].t = -1;
  const prof = [27, 25.5, 24.3, 23.6, 23.3, 23.5, 24.6, 27.5, 30.5, 32.5, 33.4, 33.8, 33.9, 33.6, 32.8, 32.0, 31.6, 32.0, 33.5, 35.5, 36.3, 35.4, 33.0, 30.0];
  const px = (h) => 200 + (h / 23) * 1180, py = (v) => 880 - ((v - 22) / 15) * 440;
  const tc = a.cue("curva");
  a.line(200, 900, 1420, 900, -1, 0.6);
  a.line(200, 900, 200, 380, -1, 0.6);
  a.text(1420, 915, "hora del día", 0.5, { size: 32, color: C.grey, anchor: "r" });
  a.text(215, 355, "demanda (MW)", 0.5, { size: 32, color: C.grey });
  a.curve(prof.map((v, h) => [px(h), py(v)]), tc - 0.6, 2.4, { strokeWidth: 5, roughness: 0.9 });
  const tv = a.cue("valle");
  a.ellipse(px(4), py(23.3) + 8, 190, 90, tv, 0.6, { stroke: C.blue });
  a.text(px(4), py(23.3) + 70, "valle de madrugada", tv + 0.2, { size: 36, color: C.blue, anchor: "c" });
  const tp = a.cue("picos");
  a.arrow(px(12.5), py(33.9) - 150, px(12.5), py(33.9) - 22, tp, 0.5, { stroke: C.red });
  a.text(px(12.5), py(33.9) - 205, "mediodía", tp + 0.2, { size: 36, color: C.red, anchor: "c" });
  a.arrow(px(20), py(36.3) - 150, px(20), py(36.3) - 22, tp + 0.9, 0.5, { stroke: C.red });
  a.text(px(20), py(36.3) - 205, "tarde", tp + 1.1, { size: 36, color: C.red, anchor: "c" });
  const tr = a.cue("red");
  a.frect(1510, 330, 330, 140, C.orangeF, tr - 0.4, 0.9, { stroke: C.orange });
  a.text(1675, 365, "REE\nRed Eléctrica", tr - 0.2, { size: 38, anchor: "c", color: C.orange });
  const tn = a.cue("nosotros");
  a.frect(1510, 560, 330, 140, C.blueF, tn - 0.2, 0.9, { stroke: C.blue });
  a.text(1675, 595, "nosotros\ngridfc", tn, { size: 38, anchor: "c", color: C.blue });
  const tf = a.cue("prevision");
  a.text(200, 975, "previsión de demanda | demand forecast", tf, { size: 46 });
}

// ======================= S2: dos productos =======================
{
  const a = at("s2");
  a.text(120, 90, "gridfc hace dos cosas", a.cue("sistema"), { size: 72 });
  const x0 = 120, x1 = 1800, mid = 960, y = 450;
  const hx = (h) => x0 + ((mid - x0) * h) / 24;
  const tv = a.cue("vispera");
  a.line(x0, y, x1, y, tv - 0.6, 0.8);
  for (let h = 0; h <= 24; h += 6) a.line(hx(h), y - 12, hx(h), y + 12, tv - 0.4, 0.2);
  for (let h = 6; h <= 24; h += 6) a.line(mid + ((x1 - mid) * h) / 24, y - 12, mid + ((x1 - mid) * h) / 24, y + 12, tv - 0.4, 0.2);
  a.text((x0 + mid) / 2, y + 30, "hoy", tv - 0.3, { size: 40, anchor: "c" });
  a.text((mid + x1) / 2, y + 30, "mañana", tv - 0.3, { size: 40, anchor: "c" });
  a.text(x0, 190, "1 · previsión de la víspera | day-ahead", tv, { size: 46, color: C.blue });
  const td = a.cue("diez/10");
  a.line(hx(9.83), y - 95, hx(9.83), y + 8, td, 0.35, { stroke: C.blue, strokeWidth: 4 });
  a.text(hx(9.83), y - 150, "09:50", td + 0.1, { size: 40, color: C.blue, anchor: "c" });
  const t24 = a.cue("veinticuatro/24");
  a.frect(mid + 6, y - 110, x1 - mid - 12, 84, C.blueF, t24 - 0.2, 1.0, { stroke: C.blue });
  a.text((mid + x1) / 2, y - 92, "24 horas de mañana", t24 + 0.3, { size: 38, color: C.blue, anchor: "c" });
  a.carrow([[hx(9.83) + 40, y - 120], [720, y - 140], [mid + 40, y - 70]], t24 - 0.5, 0.8, { stroke: C.blue });
  a.line(hx(11), y - 60, hx(11), y + 8, t24 + 1.4, 0.3, { stroke: C.orange, strokeWidth: 4 });
  a.text(hx(11) + 14, y + 92, "REE publica la suya ~11:00", t24 + 1.6, { size: 32, color: C.orange });
  // intraday
  const ti = a.cue("intradia");
  const yi = 760;
  a.text(x0, 600, "2 · intradía | intraday", ti, { size: 46, color: C.green });
  a.line(x0, yi, x1, yi, ti + 0.1, 0.6);
  const step = (x1 - x0) / 18;
  const tc = a.cue("corrige");
  for (let k = 0; k < 5; k++) {
    const xs = x0 + step * (2 + k * 2.2);
    const tt = tc + k * 0.45;
    a.line(xs, yi - 40 - k * 34, xs, yi + 10, tt, 0.2, { stroke: C.green, strokeWidth: 4 });
    a.frect(xs + 4, yi - 34 - k * 34, step * 6 - 8, 26, C.greenF, tt + 0.1, 0.5, { stroke: C.green, strokeWidth: 2, roughness: 0.8 });
  }
  a.text(x0 + step * 2, yi + 30, "cada hora → las 6 siguientes (h1…h6)", tc + 0.6, { size: 34, color: C.green });
  a.text(x0, 930, "nowcasting | corregir con lo que se acaba de medir", a.cue("nowcasting/casting/llama"), { size: 46 });
}

// ======================= S3: ingredientes =======================
{
  const a = at("s3");
  a.text(120, 80, "Ingredientes = variables | features", a.cue("ingredientes"), { size: 70 });
  const boxes = [
    { x: 120, c: C.blue, f: C.blueF, k: "tiempo", title: "El tiempo", sub: "13 ciudades\n4 modelos meteo:\nGFS · ECMWF\nICON · ARPEGE" },
    { x: 720, c: C.violet, f: C.violetF, k: "calendario", title: "El calendario", sub: "festivos · puentes\nNavidad · Semana Santa" },
    { x: 1320, c: C.orange, f: C.orangeF, k: "demanda", title: "Demanda reciente", sub: "ayer\nesta misma mañana" },
  ];
  for (const b of boxes) {
    const t = a.cue(b.k);
    a.rect(b.x, 200, 480, 380, t - 0.3, 0.8, { stroke: b.c });
    a.text(b.x + 240, 225, b.title, t, { size: 48, anchor: "c", color: b.c });
    a.text(b.x + 240, 400, b.sub, t + 0.8, { size: 34, anchor: "c", lh: 1.25 });
  }
  // doodles
  const tT = a.cue("tiempo");
  a.ellipse(350, 330, 120, 60, tT + 0.2, 0.5, { stroke: C.blue });
  a.ellipse(300, 345, 80, 46, tT + 0.4, 0.4, { stroke: C.blue });
  a.rect(430, 290, 22, 80, tT + 0.4, 0.4, { stroke: C.red });
  const tC = a.cue("calendario");
  a.rect(900, 300, 120, 90, tC + 0.2, 0.5, { stroke: C.violet });
  a.line(900, 325, 1020, 325, tC + 0.4, 0.2, { stroke: C.violet });
  a.ellipse(990, 365, 34, 28, tC + 0.6, 0.3, { stroke: C.red });
  const tD = a.cue("demanda");
  a.poly([[1470, 380], [1510, 330], [1550, 360], [1590, 300], [1630, 340], [1680, 310]], tD + 0.2, 0.7, { stroke: C.orange });
  // ablation
  const ts = a.cue("sorpresa");
  a.text(120, 640, "ablación | ablation: quitar una pieza y medir cuánto empeora", ts, { size: 38 });
  const bars = [
    { lab: "meteo extra", v: 5 },
    { lab: "muestras de 09:00–09:35", v: 13 },
    { lab: "todo lo medido ayer", v: 40 },
  ];
  const sc = 6.2;
  bars.forEach((b, i) => {
    const yy = 720 + i * 62;
    a.frect(620, yy, b.v * sc, 40, C.grey + "", ts + 0.5 + i * 0.35, 0.4, { stroke: C.grey, strokeWidth: 2 });
    a.text(600, yy + 2, b.lab, ts + 0.5 + i * 0.35, { size: 30, anchor: "r", color: C.grey });
    a.text(630 + b.v * sc, yy + 2, `+${b.v} MW`, ts + 0.7 + i * 0.35, { size: 30, color: C.grey });
  });
  const tf = a.cue("festivos", { nth: 1 });
  a.frect(620, 906, 129 * sc, 56, C.redF, tf, 1.1, { stroke: C.red });
  a.text(600, 912, "festivos autonómicos", tf, { size: 38, anchor: "r", color: C.red });
  const tn = a.cue("ciento/129");
  a.text(640 + 129 * sc, 900, "+129 MW", tn, { size: 60, color: C.red });
  a.text(1820, 1000, "(ablación sobre el modelo ridge)", tn + 0.6, { size: 28, color: C.grey, anchor: "r" });
}

// ======================= S4: modelos =======================
{
  const a = at("s4");
  a.text(120, 80, "¿Redes neuronales? Sí, una.", a.cue("redes"), { size: 72 });
  const tm = a.cue("perceptron");
  // MLP doodle
  a.rect(120, 200, 500, 360, tm - 0.3, 0.8, { stroke: C.violet });
  const layers = [[230, [270, 330, 390, 450]], [370, [250, 310, 370, 430, 490]], [510, [300, 370, 440]]];
  const nodes = [];
  layers.forEach(([x, ys], li) => ys.forEach((y) => { a.ellipse(x, y, 34, 34, tm + li * 0.25, 0.25, { stroke: C.violet, strokeWidth: 2 }); nodes.push([li, x, y]); }));
  const ls = [];
  for (const [l1, x1, y1] of nodes) for (const [l2, x2, y2] of nodes) if (l2 === l1 + 1) ls.push(G.line(ORIGIN.s4[0] + x1 + 17, ORIGIN.s4[1] + y1, ORIGIN.s4[0] + x2 - 17, ORIGIN.s4[1] + y2, opt({ stroke: C.violet, strokeWidth: 1, roughness: 0.5 })));
  addDrawable(ls, tm + 0.6, 0.8);
  a.text(370, 575, "red neuronal (MLP) | neural network", tm + 0.3, { size: 34, anchor: "c", color: C.violet });
  // ridge
  const tr = a.cue("ridge");
  a.rect(710, 200, 500, 360, tr - 0.3, 0.8, { stroke: C.blue });
  const dots = [[780, 480], [830, 450], [870, 470], [920, 410], [960, 420], [1010, 370], [1060, 360], [1100, 320], [1140, 300]];
  dots.forEach(([x, y], i) => a.ellipse(x, y, 12, 12, tr + i * 0.05, 0.15, { stroke: C.ink, strokeWidth: 2 }));
  a.line(760, 495, 1170, 285, tr + 0.5, 0.5, { stroke: C.blue, strokeWidth: 4 });
  a.text(960, 575, "regresión ridge por hora", tr + 0.3, { size: 34, anchor: "c", color: C.blue });
  // lightgbm trees
  const tg = (() => { try { return a.cue("lightgbm"); } catch { return a.cue("arboles", { off: -0.8 }); } })();
  a.rect(1300, 200, 500, 360, tg - 0.3, 0.8, { stroke: C.green });
  const tree = (cx, cy, sc, tt) => {
    const nd = [[0, 0], [-55, 75], [55, 75], [-85, 150], [-25, 150], [85, 150]];
    const ed = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
    ed.forEach(([p, q], k) => a.line(cx + nd[p][0] * sc, cy + nd[p][1] * sc + 12, cx + nd[q][0] * sc, cy + nd[q][1] * sc - 12, tt + k * 0.08, 0.2, { stroke: C.green, strokeWidth: 2 }));
    nd.forEach(([x, y], k) => a.ellipse(cx + x * sc, cy + y * sc, 26, 26, tt + k * 0.06, 0.2, { stroke: C.green, strokeWidth: 2, fill: k >= 3 ? C.greenF : undefined, fillStyle: "solid" }));
  };

  const ta = a.cue("arboles");
  tree(1410, 270, 0.9, ta);
  tree(1550, 270, 0.9, ta + 0.3);
  tree(1690, 270, 0.9, ta + 0.6);
  a.text(1550, 575, "LightGBM | gradient boosting", tg + 0.3, { size: 34, anchor: "c", color: C.green });
  // individual scores
  const tsep = a.cue("separado/fallan");
  [["471 MW", 370, C.violet, "471"], ["431 MW", 960, C.blue, "431"], ["502 MW", 1550, C.green, "502"]].forEach(([s, x, c, k]) => {
    let t; try { t = a.cue(k); } catch { t = tsep + 0.8; }
    a.text(x, 460 + 165, s, t, { size: 48, anchor: "c", color: c });
  });
  // merge
  const tj = a.cue("juntos");
  a.arrow(370, 700, 820, 820, tj - 0.6, 0.5, { stroke: C.violet });
  a.arrow(960, 700, 960, 800, tj - 0.4, 0.4, { stroke: C.blue });
  a.arrow(1550, 700, 1100, 820, tj - 0.2, 0.5, { stroke: C.green });
  a.text(560, 735, "36 %", tj - 0.4, { size: 32, color: C.violet });
  a.text(985, 735, "46 %", tj - 0.3, { size: 32, color: C.blue });
  a.text(1330, 735, "18 %", tj - 0.2, { size: 32, color: C.green });
  a.frect(740, 820, 440, 150, C.blueF, tj, 0.9, { stroke: C.blue });
  a.text(960, 860, "mezcla: 397 MW", tj + 0.3, { size: 56, anchor: "c" });
  const te = a.cue("ensemble");
  a.text(960, 985, "ensemble | blend", te, { size: 40, anchor: "c", color: C.blue });
}

// ======================= S5: medir sin engañarse =======================
{
  const a = at("s5");
  a.text(120, 80, "¿Cómo sabemos que no nos engañamos?", a.T + 0.1, { size: 70 });
  const tm = a.cue("error");
  const real = [[150, 420], [260, 360], [370, 390], [480, 300], [590, 330], [700, 260], [810, 300]];
  const prev = [[150, 450], [260, 340], [370, 430], [480, 330], [590, 300], [700, 300], [810, 280]];
  a.curve(real, tm - 0.5, 0.9, { strokeWidth: 4 });
  a.curve(prev, tm - 0.2, 0.9, { stroke: C.blue, strokeWidth: 4 });
  real.forEach(([x, y], i) => a.line(x, y, x, prev[i][1], tm + 0.4 + i * 0.1, 0.15, { stroke: C.red, strokeWidth: 3, roughness: 0.4 }));
  a.text(830, 270, "real", tm - 0.3, { size: 32 });
  a.text(830, 300, "previsión", tm, { size: 32, color: C.blue });
  const tmae = a.cue("mae");
  a.text(150, 500, "MAE = media de |previsión − real|", tmae, { size: 46 });
  a.text(150, 565, "error absoluto medio | mean absolute error", tmae + 0.5, { size: 34 });
  // walk-forward
  const tb = a.cue("mes");
  a.text(1080, 255, "mes a mes, solo con el pasado", tb, { size: 34 });
  for (let r = 0; r < 4; r++) {
    const tt = tb + 0.3 + r * 0.35;
    a.frect(1080, 310 + r * 62, 300 + r * 80, 42, "#ced4da", tt, 0.35, { stroke: C.grey, strokeWidth: 2 });
    a.frect(1080 + 300 + r * 80 + 10, 310 + r * 62, 70, 42, C.blueF, tt + 0.2, 0.3, { stroke: C.blue, strokeWidth: 2 });
  }
  a.text(1080, 565, "entrena", tb + 1.4, { size: 30, color: C.grey });
  a.text(1260, 565, "prueba", tb + 1.6, { size: 30, color: C.blue });
  a.text(1080, 195, "backtest walk-forward", a.cue("backtest"), { size: 44, color: C.blue });
  const tl = a.cue("fuga");
  a.text(1080, 625, "sin fuga de datos | no leakage", tl, { size: 38 });
  a.arrow(1600, 470, 1800, 470, tl - 0.2, 0.4, { stroke: C.grey });
  a.text(1700, 410, "futuro", tl - 0.1, { size: 30, color: C.grey, anchor: "c" });
  a.line(1650, 430, 1760, 510, tl + 0.3, 0.3, { stroke: C.red, strokeWidth: 5 });
  a.line(1760, 430, 1650, 510, tl + 0.5, 0.3, { stroke: C.red, strokeWidth: 5 });
  // preregistration
  const tp = a.cue("prerregistro/preregistro", { off: -1.6 });
  a.frect(480, 720, 960, 270, C.yellowF, tp, 1.0, { stroke: C.ink });
  a.line(480, 720, 960, 860, tp + 0.6, 0.4);
  a.line(1440, 720, 960, 860, tp + 0.8, 0.4);
  a.text(960, 885, "prerregistro | preregistration", tp + 1.4, { size: 50, anchor: "c" });
  a.text(960, 945, "la regla de victoria se escribe antes de mirar el directo", tp + 2.0, { size: 32, anchor: "c" });
}

// ======================= S6: la carrera =======================
{
  const a = at("s6");
  a.text(120, 70, "La carrera: error según antelación", a.cue("carrera"), { size: 70 });
  const xL = 300, xR = 1640, yB = 900, yT = 250;
  const LMIN = Math.log(0.15), LMAX = Math.log(40);
  const lx = (h) => xL + ((Math.log(h) - LMIN) / (LMAX - LMIN)) * (xR - xL);
  const ly = (v) => yB - (v / 450) * (yB - yT);
  const t1 = a.cue("oro");
  a.line(xL - 40, yB, xR + 60, yB, t1 - 1.2, 0.6);
  a.line(xL - 40, yB, xL - 40, yT - 20, t1 - 1.0, 0.6);
  for (const [h, lab] of [[0.17, "10 min"], [1, "1 h"], [3, "3 h"], [6, "6 h"], [12, "12 h"], [24, "24 h"]]) {
    a.line(lx(h), yB - 10, lx(h), yB + 10, t1 - 0.6, 0.15);
    a.text(lx(h), yB + 18, lab, t1 - 0.6, { size: 30, color: C.grey, anchor: "c" });
  }
  for (const v of [100, 200, 300, 400]) a.text(xL - 55, ly(v) - 18, String(v), t1 - 0.6, { size: 28, color: C.grey, anchor: "r" });
  a.text(xL - 40, yT - 70, "MAE (MW)", t1 - 0.6, { size: 30, color: C.grey });
  a.text(xR + 60, yB + 62, "antelación | lead time", a.cue("antelacion"), { size: 40, anchor: "r" });
  a.text(1840, 1012, "backtest 2022-04 → 2026-11, mismas horas para todos", a.cue("mismas"), { size: 28, color: C.grey, anchor: "r" });
  const dot = (h, v, c, f, t) => a.ellipse(lx(h), ly(v), 26, 26, t, 0.3, { stroke: c, fill: f, fillStyle: "solid" });
  const td1 = a.cue("oficial");
  dot(24.5, 424, C.orange, C.orange, td1);
  a.text(lx(24.5) + 75, ly(424) - 95, "REE D+1 · 11:00\n424", td1 + 0.2, { size: 34, color: C.orange });
  const tg = a.cue("408");
  dot(25.7, 408, C.blue, C.blue, tg - 0.3);
  a.text(lx(25.7) + 75, ly(408) + 30, "gridfc · 09:50\n408", tg - 0.2, { size: 34, color: C.blue });
  const te = a.cue("empate");
  a.ellipse(lx(25.1), ly(416), 130, 110, te, 0.5, { stroke: C.ink, strokeWidth: 2 });
  a.text(lx(25.1) - 70, ly(416) - 120, "empate técnico", te + 0.2, { size: 34, anchor: "r" });
  const th3 = a.cue("314");
  dot(2.0, 314, C.orange, C.orange, th3 - 0.4);
  a.text(lx(2.0) - 30, ly(314) - 66, "REE H+3 · 314", th3 - 0.3, { size: 34, color: C.orange, anchor: "r" });
  const ti = a.cue("intradia");
  const core = [[0.17, 166], [1.17, 236], [2.17, 279], [3.17, 307], [4.17, 326], [5.17, 340]];
  a.poly(core.map(([h, v]) => [lx(h), ly(v)]), ti, 0.9, { stroke: C.blue, strokeWidth: 4 });
  core.forEach(([h, v], i) => dot(h, v, C.blue, C.blueF, ti + 0.08 * i));
  a.text(lx(4.17), ly(326) + 30, "nuestro intradía", ti + 0.5, { size: 32, color: C.blue });
  const tw = a.cue("ganamos");
  a.ellipse(lx(2.08), ly(296), 120, 120, tw - 0.6, 0.5, { stroke: C.green, strokeWidth: 4 });
  a.text(lx(2.17) + 40, ly(279) + 26, "279 · −34 MW, p < 0,001", tw - 0.4, { size: 34, color: C.green });
  const tpv = a.cue("prevista");
  dot(0.17, 226, C.violet, C.violet, tpv);
  a.text(lx(0.17) + 30, ly(226) - 70, "Prevista de REE · 226", tpv + 0.2, { size: 34, color: C.violet });
  const t166 = a.cue("166");
  a.ellipse(lx(0.17), ly(196), 90, 150, t166 - 0.5, 0.5, { stroke: C.green, strokeWidth: 4 });
  a.text(lx(0.17) + 40, ly(166) + 20, "166 · −27 %", t166 - 0.3, { size: 36, color: C.green });
}

// ======================= S7: peores días =======================
{
  const a = at("s7");
  a.text(120, 70, "La línea de peores días | tail risk", a.cue("linea"), { size: 70 });
  // monthly worst day from daily.csv
  const rows = DAILY.trim().split("\n");
  const hdr = rows[0].split(",");
  const iG = hdr.indexOf("mae_gridfc"), iR = hdr.indexOf("mae_ree_d1");
  const months = new Map();
  for (const r of rows.slice(1)) {
    const c = r.split(",");
    const m = c[0].slice(0, 7);
    const g = +c[iG], d1 = +c[iR];
    if (!isFinite(g) || !isFinite(d1)) continue;
    const cur = months.get(m) || { g: 0, r: 0 };
    months.set(m, { g: Math.max(cur.g, g), r: Math.max(cur.r, d1) });
  }
  const ms = [...months.keys()].sort();
  const xL = 200, xR = 1760, yB = 900, yT = 250;
  const mx = (i) => xL + (i / (ms.length - 1)) * (xR - xL);
  const my = (v) => yB - (v / 2400) * (yB - yT);
  const t0 = a.cue("linea");
  a.line(xL - 20, yB, xR + 20, yB, t0 + 0.3, 0.6);
  a.line(xL - 20, yB, xL - 20, yT - 10, t0 + 0.3, 0.6);
  for (const v of [500, 1000, 1500, 2000]) a.text(xL - 35, my(v) - 18, v.toLocaleString("es-ES"), t0 + 0.6, { size: 28, color: C.grey, anchor: "r" });
  ms.forEach((m, i) => { if (m.endsWith("-01")) a.text(mx(i), yB + 14, m.slice(0, 4), t0 + 0.6, { size: 28, color: C.grey, anchor: "c" }); });
  a.text(xL, yT - 60, "peor día de cada mes · MAE diario (MW)", t0 + 0.6, { size: 30, color: C.grey });
  a.poly(ms.map((m, i) => [mx(i), my(months.get(m).r)]), t0 + 0.9, 2.2, { stroke: C.orange, strokeWidth: 3, roughness: 0.6 });
  a.poly(ms.map((m, i) => [mx(i), my(months.get(m).g)]), t0 + 1.4, 2.2, { stroke: C.blue, strokeWidth: 3, roughness: 0.6 });
  a.text(xR, yT - 60, "gridfc", t0 + 1.4, { size: 34, color: C.blue, anchor: "r" });
  a.text(xR - 140, yT - 60, "REE D+1", t0 + 0.9, { size: 34, color: C.orange, anchor: "r" });
  const idx = (m) => ms.indexOf(m);
  const tn = a.cue("nochebuena");
  a.ellipse(mx(idx("2023-12")), my(2213), 70, 70, tn, 0.4, { stroke: C.blue });
  a.text(mx(idx("2023-12")) - 50, my(2213) - 30, "Nochebuena 2023", tn + 0.1, { size: 32, color: C.blue, anchor: "r" });
  const ta = a.cue("autonomicos");
  a.ellipse(mx(idx("2025-12")), my(1767), 70, 70, ta, 0.4, { stroke: C.blue });
  a.text(mx(idx("2025-12")) + 40, my(1767) + 40, "26-dic-2025\nfestivo autonómico", ta + 0.1, { size: 30, color: C.blue, anchor: "r" });
  const to = a.cue("otras");
  a.ellipse(mx(idx("2024-12")), my(2112), 70, 70, to, 0.4, { stroke: C.orange });
  a.text(mx(idx("2024-12")) + 45, my(2112) - 20, "9-dic-2024 (REE)", to + 0.1, { size: 30, color: C.orange });
  const th = a.cue("horrible");
  a.frect(940, 950, 840, 100, C.greenF, th, 0.7, { stroke: C.green });
  a.text(1360, 965, "su 5 % de peores días: ganamos 8 de 10", th + 0.3, { size: 40, anchor: "c", color: C.green });
}

// ======================= S8: el producto =======================
{
  const a = at("s8");
  a.text(120, 70, "El producto: la segunda opinión", a.cue("producto"), { size: 72 });
  const tm = a.cue("mitad");
  a.frect(170, 230, 330, 130, C.blueF, tm - 0.8, 0.7, { stroke: C.blue });
  a.text(335, 260, "gridfc · 09:50", tm - 0.6, { size: 38, anchor: "c", color: C.blue });
  a.frect(170, 470, 330, 130, C.orangeF, tm - 0.4, 0.7, { stroke: C.orange });
  a.text(335, 500, "REE D+1 · 11:00", tm - 0.2, { size: 38, anchor: "c", color: C.orange });
  a.carrow([[500, 295], [600, 330], [690, 390]], tm, 0.5, { stroke: C.blue });
  a.carrow([[500, 535], [600, 490], [690, 440]], tm + 0.2, 0.5, { stroke: C.orange });
  a.ellipse(810, 415, 230, 160, tm + 0.4, 0.6, { stroke: C.green, fill: C.greenF, fillStyle: "hachure", hachureGap: 9 });
  a.text(810, 390, "50 / 50", tm + 0.6, { size: 46, anchor: "c" });
  a.text(170, 650, "combinación de previsiones | forecast combination", tm + 1.2, { size: 38 });
  // bars
  const base = 960, sc = 1.1, bx = 1060;
  const bars = [["gridfc", 420, C.blue, C.blueF, "420"], ["REE D+1", 451, C.orange, C.orangeF, "451"], ["mezcla", 398, C.green, C.greenF, "398"]];
  bars.forEach(([lab, v, c, f, k], i) => {
    const t = a.cue(k);
    const x = bx + i * 250, h = (v - 300) * sc * 3.2;
    a.frect(x, base - h, 170, h, f, t - 0.2, 0.7, { stroke: c });
    a.text(x + 85, base - h - 62, String(v), t, { size: 46, anchor: "c", color: c });
    a.text(x + 85, base + 12, lab, t, { size: 34, anchor: "c", color: c });
  });
  a.line(bx - 30, base, bx + 730, base, a.cue("398") - 1.8, 0.5);
  a.text(bx - 30, base + 70, "MAE 2024–2026 fuera de muestra | out-of-sample · p < 0,001", a.cue("visto"), { size: 28, color: C.grey });
  a.text(170, 760, "fallamos en días distintos\n(correlación del error diario: 0,49)", a.cue("distintos"), { size: 40, color: C.green, lh: 1.25 });
}

// ======================= S9: directo + cierre =======================
{
  const a = at("s9");
  a.text(120, 70, "En directo | live (aún no oficial)", a.cue("directo"), { size: 70 });
  const t4 = a.cue("460/r460/contra");
  a.frect(220, 220, 520, 200, C.blueF, t4 - 0.4, 0.8, { stroke: C.blue });
  a.text(480, 245, "gridfc", t4 - 0.2, { size: 42, anchor: "c", color: C.blue });
  a.text(480, 305, "460 MW", t4, { size: 70, anchor: "c", color: C.blue });
  const t5 = a.cue("454");
  a.frect(840, 220, 520, 200, C.orangeF, t5 - 0.4, 0.8, { stroke: C.orange });
  a.text(1100, 245, "REE D+1", t5 - 0.2, { size: 42, anchor: "c", color: C.orange });
  a.text(1100, 305, "454 MW", t5, { size: 70, anchor: "c", color: C.orange });
  a.text(1420, 270, "43 horas\n14–15 dic\n= empate", a.cue("empate"), { size: 40, lh: 1.25 });
  const tl = a.cue("antelacion");
  a.text(960, 560, "La antelación manda.", tl, { size: 110, anchor: "c" });
  a.line(560, 700, 1360, 706, tl + 0.8, 0.6, { stroke: C.yellowF, strokeWidth: 14, roughness: 0.6 });
  const ts = a.cue("sitio");
  a.text(960, 760, "Nuestro sitio: la primera hora\ny la segunda opinión de REE", ts, { size: 64, anchor: "c", lh: 1.25, color: C.green });
}

// ---------- journey connectors (drawn while the camera travels) ----------
const CONN = [
  ["s1", [1880, 980], [1960, 980]],
  ["s2", [3800, 980], [3880, 980]],
  ["s3", [5600, 1040], [5600, 1120]],
  ["s4", [3880, 1980], [3800, 1980]],
  ["s5", [1960, 1980], [1880, 1980]],
  ["s6", [140, 2120], [140, 2200]],
  ["s7", [1880, 3060], [1960, 3060]],
  ["s8", [3800, 3060], [3880, 3060]],
];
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
cam.push(`tl.to("#b-cam", { x: 0, y: 0, scale: ${1 / 3}, duration: 2.6, ease: "power2.inOut" }, ${ZOOM_AT.toFixed(3)});`);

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
    #b-cam { position: absolute; left: 0; top: 0; width: 5760px; height: 3240px; transform-origin: 0 0;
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
      <svg id="b-svg" width="5760" height="3240" viewBox="0 0 5760 3240">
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
