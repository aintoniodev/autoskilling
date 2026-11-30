#!/usr/bin/env node
// Proves a two-screen deck after every edit.
//   node check-deck.mjs <deck.html> [--shots <dir>]
// Needs Playwright with Chromium. It looks in the current folder's node_modules, then in
// ~/.cache/two-screen-presenter (set that up once with: npm install --prefix ~/.cache/two-screen-presenter playwright
// && npx --prefix ~/.cache/two-screen-presenter playwright install chromium).
//
// Checks: the deck parses; every <code-lines> excerpt equals its file at excerpts.sha; walking every step keeps
// the audience in sync, shows each public step's real content there and the talking points on the presenter, and
// never shows a <say>, a <cue> or a private step on the audience; arrow keys in the audience move the presenter;
// a reloaded audience catches up; an unknown tag and a misspelled attribute stop the page; the handout is clean.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdtempSync, mkdirSync } from "node:fs";
import { tmpdir, homedir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const deckArg = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--shots");
if (!deckArg) { console.error("usage: node check-deck.mjs <deck.html> [--shots <dir>]"); process.exit(2); }
const PAGE = resolve(deckArg);
const shotsDir = args.includes("--shots") ? resolve(args[args.indexOf("--shots") + 1]) : null;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

function loadPlaywright() {
  for (const base of [join(process.cwd(), "package.json"), join(homedir(), ".cache/two-screen-presenter/package.json")]) {
    try { return createRequire(base)("playwright"); } catch { /* try the next place */ }
  }
  console.error("Playwright not found. Run once: npm install --prefix ~/.cache/two-screen-presenter playwright && npx --prefix ~/.cache/two-screen-presenter playwright install chromium");
  process.exit(2);
}
const { chromium } = loadPlaywright();
let failures = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS " : "FAIL ") + msg); if (!cond) failures++; };
const norm = (s) => s.replace(/\s+/g, " ").trim();
const squash = (s) => s.replace(/\s+/g, "");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1500, height: 920 } });
const errors = [];
const watch = (p, name) => p.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
const URL_ = "file://" + PAGE;

// 1. Parse, and collect what must never reach the audience.
const pres = await ctx.newPage(); watch(pres, "presenter");
await pres.goto(URL_ + "#presenter");
const deckState = await pres.evaluate(() => document.documentElement.dataset.deck);
ok(/^ok \d+$/.test(deckState || ""), `the deck parses (${deckState})`);
if (!/^ok/.test(deckState || "")) {
  console.log(norm(await pres.locator("body").innerText()).slice(0, 2000));
  await browser.close(); process.exit(1);
}
const facts = await pres.evaluate(() => {
  const t = document.getElementById("deck").content;
  const firstLine = (s) => (s.split("\n").find((l) => l.trim()) || "");
  return {
    settings: JSON.parse(document.getElementById("deck-settings").textContent),
    secrets: [...t.querySelectorAll("say, cue")].map((e) => e.textContent),
    privateTitles: [...t.querySelectorAll("part[private] step, step[private]")].map((e) => e.getAttribute("title")),
    steps: [...t.querySelectorAll("step")].map((e) => ({
      id: e.id, title: e.getAttribute("title"), priv: e.hasAttribute("private") || e.parentElement.hasAttribute("private"),
      shows: firstLine([...e.children].find((b) => !["say", "cue"].includes(b.localName))?.textContent || "").replace(/\s+/g, "").slice(0, 40),
      says: (e.querySelector(":scope > say")?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
    })),
    excerpts: [...t.querySelectorAll("code-lines")].map((e) => ({ file: e.getAttribute("file"), from: +e.getAttribute("from"), to: +e.getAttribute("to"), text: e.textContent.replace(/^\n/, "").replace(/\n$/, "") })),
  };
});
const secretBits = facts.secrets.map((s) => norm(s).slice(0, 48)).filter((s) => s.length > 12);
const publicSteps = facts.steps.filter((s) => !s.priv);

// 2. Excerpts equal their files at the pinned commit.
const ex = facts.settings.excerpts || {};
for (const x of facts.excerpts) {
  let lines;
  try { lines = execFileSync("git", ["-C", ex.repo, "show", `${ex.sha}:${x.file}`], { encoding: "utf8" }).split("\n"); }
  catch { ok(false, `excerpt ${x.file} ${x.from}-${x.to}: cannot read it from repo "${ex.repo}" at "${ex.sha}"`); continue; }
  ok(x.text === lines.slice(x.from - 1, x.to).join("\n"), `excerpt ${x.file} lines ${x.from}-${x.to} match commit ${String(ex.sha).slice(0, 8)}`);
}

// 3. Walk every step from the presenter; the audience follows and stays clean.
const aud = await ctx.newPage(); watch(aud, "audience");
await aud.goto(URL_);
await pres.bringToFront();
await pres.locator(".p-out a").first().click();
let lastPublic = null, leaks = 0, unsynced = 0, missing = 0;
for (let i = 0; i < facts.steps.length; i++) {
  if (i > 0) await pres.keyboard.press("ArrowRight");
  const s = facts.steps[i];
  if (!s.priv) lastPublic = s;
  const want = lastPublic ? lastPublic.title : facts.settings.title;
  try { await aud.waitForFunction((w) => document.querySelector("#app h1")?.textContent.startsWith(w), want, { timeout: 2500 }); }
  catch { unsynced++; console.log(`  audience did not show "${want}" at step ${s.id}`); }
  const text = norm(await aud.locator("body").innerText());
  if (lastPublic?.shows && !squash(text).includes(lastPublic.shows)) { missing++; console.log(`  audience lacks "${lastPublic.shows}" at ${s.id}`); }
  if (text.includes("[object")) { missing++; console.log(`  audience shows "[object" at ${s.id}`); }
  const ptext = norm(await pres.locator(".p-mid").innerText());
  if (s.says && !ptext.includes(s.says)) { missing++; console.log(`  presenter lacks its talking point at ${s.id}`); }
  if (ptext.includes("[object")) { missing++; console.log(`  presenter shows "[object" at ${s.id}`); }
  for (const b of secretBits) if (text.includes(b)) { leaks++; console.log(`  LEAK at ${s.id}: "${b}"`); }
  for (const t of facts.privateTitles) if (text.includes(t)) { leaks++; console.log(`  private title shown at ${s.id}: "${t}"`); }
  if (shotsDir) {
    await pres.screenshot({ path: join(shotsDir, `${String(i + 1).padStart(2, "0")}-${s.id}-presenter.png`) });
    await aud.screenshot({ path: join(shotsDir, `${String(i + 1).padStart(2, "0")}-${s.id}-audience.png`) });
  }
}
ok(unsynced === 0, `the audience followed all ${facts.steps.length} steps`);
ok(missing === 0, "every step's content shows: the public part on the audience, the talking points on the presenter");
ok(leaks === 0, "the audience never showed a talking point, a DO note or a private step");
ok(await pres.waitForFunction(() => document.querySelector(".light")?.classList.contains("synced"), null, { timeout: 3000 }).then(() => true, () => false), "the presenter's sync light is green");

// 4a. The light is honest: browsing is not "in sync", and a closed audience is "not open".
await aud.getByRole("button", { name: "Browse all" }).click();
ok(await pres.waitForFunction(() => document.querySelector(".light")?.classList.contains("browsing"), null, { timeout: 3000 }).then(() => true, () => false), "the light shows when the audience browses instead of following");
await aud.getByRole("button", { name: "Follow presenter" }).click();
const spare = await ctx.newPage(); await spare.goto(URL_);
await spare.close({ runBeforeUnload: true });
await aud.bringToFront(); await aud.waitForTimeout(1200);
ok(await pres.waitForFunction(() => document.querySelector(".light")?.classList.contains("synced"), null, { timeout: 3000 }).then(() => true, () => false), "the light is green again while an audience follows");
// 4. Arrow keys in the audience window move the presenter; a reloaded audience catches up.
const from = publicSteps.findIndex((s, i) => i < publicSteps.length - 1);
if (from >= 0 && facts.steps.length > 1) {
  const a = publicSteps[from], next = facts.steps[facts.steps.findIndex((s) => s.id === a.id) + 1];
  await pres.locator(".p-out a", { hasText: a.title }).first().click();
  await aud.bringToFront();
  await aud.keyboard.press("ArrowRight");
  await pres.waitForTimeout(300);
  await pres.evaluate(() => window.dispatchEvent(new Event("focus")));
  ok((await pres.locator(".p-mid h1").textContent()).startsWith(next.title), "→ in the audience window moves the presenter");
  await aud.reload();
  const shown = next.priv ? a.title : next.title;
  ok((await aud.locator("#app h1").textContent()).startsWith(shown), "a reloaded audience shows the current step");
}
// 4b. Two presenter tabs open, as happens in real use: one press in the audience window moves one step, not one per tab.
if (facts.steps.length > 2) {
  const pres2 = await ctx.newPage(); watch(pres2, "second presenter");
  await pres2.goto(URL_ + "#presenter");
  await pres2.locator(".p-out a").first().click();
  const ids = facts.steps.map((s) => s.id);
  const at = async () => ids.indexOf(await pres2.evaluate((k) => JSON.parse(localStorage.getItem(k)).stepId, facts.settings.storageKey + ":live"));
  const before = await at();
  await aud.bringToFront(); await aud.keyboard.press("ArrowRight"); await aud.waitForTimeout(400);
  ok((await at()) === before + 1, "with two presenter tabs open, one → in the audience window moves one step");
  ok(await pres.evaluate(() => document.body.classList.contains("is-benched")), "the older presenter tab says another tab is in control");
  await pres2.close();
}

// 5. Typos fail closed.
const dir = mkdtempSync(join(tmpdir(), "deck-check-"));
const source = readFileSync(PAGE, "utf8");
const deckStart = source.indexOf('<template id="deck"');
const sayAt = source.indexOf("<say>", deckStart);
if (sayAt > 0) {
  const sayEnd = source.indexOf("</say>", sayAt);
  const typo = join(dir, "typo.html");
  writeFileSync(typo, source.slice(0, sayAt) + "<sya>" + source.slice(sayAt + 5, sayEnd) + "</sya>" + source.slice(sayEnd + 6));
  const tp = await ctx.newPage(); await tp.goto("file://" + typo);
  const sayText = norm(source.slice(sayAt + 5, sayEnd)).slice(0, 40);
  ok((await tp.evaluate(() => document.documentElement.dataset.deck)).startsWith("error") && !norm(await tp.locator("body").innerText()).includes(sayText), "an unknown tag (<sya>) stops the page and shows none of its text");
}
const privAt = source.indexOf(" private>", deckStart);
if (privAt > 0) {
  const typo2 = join(dir, "typo2.html");
  writeFileSync(typo2, source.slice(0, privAt) + " privat>" + source.slice(privAt + 9));
  const tp2 = await ctx.newPage(); await tp2.goto("file://" + typo2);
  ok((await tp2.evaluate(() => document.documentElement.dataset.deck)).startsWith("error"), "a misspelled private attribute stops the page");
}

// 6. The handout has public steps only.
const handout = join(dir, "handout.html");
writeFileSync(handout, await pres.evaluate(() => window.deckHandoutHtml()));
const hp = await ctx.newPage(); watch(hp, "handout"); await hp.goto("file://" + handout);
const hText = norm(await hp.locator("body").innerText());
const hFile = readFileSync(handout, "utf8");
const hDeck = hFile.slice(hFile.indexOf('<template id="deck"'), hFile.indexOf("</template>"));
const hRaw = norm(hDeck.replace(/<[^>]+>/g, " "));
ok(!secretBits.some((b) => hRaw.includes(b)) && !hDeck.includes("<!--") && !(ex.repo && hFile.includes(ex.repo)), "the handout file holds no talking point, deck comment or local repo path");
ok(/^ok \d+$/.test(await hp.evaluate(() => document.documentElement.dataset.deck)), "the handout parses");
ok(publicSteps.every((s) => hText.includes(s.title)) && !hText.includes("[object") && !secretBits.some((b) => hText.includes(b)) && !facts.privateTitles.some((t) => hText.includes(t)), "the handout shows every public step and nothing private");

// 7. The launcher, if there is one next to the deck, opens the presenter view.
const launcher = join(PAGE, "..", "open-" + PAGE.split("/").pop());
if (existsSync(launcher)) {
  const lp = await ctx.newPage(); await lp.goto("file://" + launcher);
  ok(await lp.waitForSelector(".p-wrap", { timeout: 4000 }).then(() => true, () => false), "the launcher opens the presenter view");
}

await aud.close({ runBeforeUnload: true });
ok(await pres.waitForFunction(() => document.querySelector(".light")?.classList.contains("stale"), null, { timeout: 5000 }).then(() => true, () => false), "the light says the audience is not open after its window closes");
ok(!hFile.includes("/Users/") && !hFile.includes(homedir()), "the handout file holds no local folder paths");
ok(errors.length === 0, "no page errors" + (errors.length ? ": " + errors.join("; ") : ""));
await browser.close();
console.log(failures ? `${failures} check(s) failed` : "All checks passed");
process.exit(failures ? 1 : 0);
