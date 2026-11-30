---
name: two-screen-presenter
description: Build a two-screen presenter for a live screen-share where the presenter drives something real (a terminal, a script, Excel workbooks, files or an app) while reading private notes on a second screen. The shared screen shows one step at a time; the private screen shows what to say, what's next, copy buttons for commands, buttons that jump Excel to the right tab, a clock against the agenda and a decisions checklist. One local HTML file, no server, for macOS and Chrome. Use it when someone has a demo, walkthrough, training, knowledge transfer or handover coming up and wants to "share one screen and read from the other", "follow a guide on my other screen", run commands or a script live, or walk people through spreadsheets, even if they don't say "presenter". Not for PowerPoint or slide files, a document to send, or general meeting prep with nothing to show live.
---

# Two-screen presenter

One HTML file opens in two windows:

- `deck.html#presenter` goes on the presenter's private screen. It shows the talking points (`<say>`), stage directions (`<cue>`), copy buttons, "Next up", the clock and pacing, the decisions with notes, and an outline.
- `deck.html` (no hash) goes on the shared screen. It shows the current step's public blocks only, in large type, and follows the presenter.

The two windows sync through `localStorage`. This works between `file://` pages in the same Chrome profile, with no server. The bare file is the audience view, so a mistake shows the safe view.

It assumes macOS and Google Chrome: the launcher opens with `open -a "Google Chrome"`, and the Excel tab jumps use AppleScript. Safari and other systems are untested.

What `check-deck.mjs` checks: walking every step in two windows, it looks for the first 48 characters of each `<say>` and `<cue>` (those longer than 12 characters) and for each private step's title on the audience view and in the handout file, and for the start of each public step's first block on the audience view. It's strong regression coverage, not a proof: a leak that differs from those samples would pass. It doesn't prove that the content is right or that the meeting will go well. That still needs a rehearsal.

## When this helps

The presenter has a live session and wants to drive it from notes they can't show, often running commands, a script, or opening files while they talk. A slide deck can't run their terminal or open Excel at a tab. A shared doc shows the notes to everyone. This does both: the shared screen holds the audience window plus the real terminal and Excel, and the private screen holds the script of the call.

## Workflow

1. **Collect the run of show.** From the conversation, the runbook, the agenda or the meeting invite, list the parts (with minutes), and for each step: what the audience should see, what the presenter says, commands with their real output, files to open (and which tab), and the questions to settle. Private setup (terminals, logins, data to prepare) becomes a private part at the start, and cleanup a private part at the end. Ask the user only for what you can't find. Open the material itself (the script, the workbook, the app) and note anything the presenter should know before going live, such as a formula range that misses new rows or a number with no percent format, as a `<cue>` on that step.
2. **Make the deck:**
   `~/.claude/skills/two-screen-presenter/scripts/new-deck.sh <folder> <name> "<title>"`
   This writes `<name>.html` (the engine plus an example deck), `open-<name>.html` (the launcher) and `demo-env.sh`. Put it next to the meeting's other material, not inside a code repo.
3. **Write the settings and the steps.** Edit the `#deck-settings` JSON (title, subtitle, byline; the storage key is set already) and replace the example content in `<template id="deck">`. Read `references/authoring.md` before writing steps. It lists the tags, what each view shows, and how to cut a meeting into steps.
4. **If the meeting runs commands, put all terminal setup in `demo-env.sh`.** Write every variable, the `cd`, and readiness checks into it, and keep the first private step as `source "<folder>/demo-env.sh"` (`new-deck.sh` writes the full path). Typed `export`s get forgotten in a new terminal tab, and the error lands in front of the audience. If the meeting runs no commands, delete `demo-env.sh` and that step. Likewise, use `sheet` on `<file>` only when Excel is part of the call.
5. **Run what can be run, and paste the real output.** Run each command once (on safe targets only) and put its real last lines in `<see>`, trimmed with `...`. Expected output written from memory is often wrong, and the audience compares it to the terminal. Run the command exactly as the deck writes it, as separate words in a plain shell line. Never wrap it in a variable or in extra quotes: a quoted `"staging --dry-run"` reaches a deploy script as one argument and can take its real-run path. Leave anything that changes a shared system unrun, and mark it with a `<cue>`.
6. **Excerpts of code, if the session walks through a script.** Set `"excerpts": {"repo", "sha", "web"}` to a pinned commit. Add `<code-lines file="path" from="N" to="M"></code-lines>` and run `python3 ~/.claude/skills/two-screen-presenter/scripts/fill-excerpts.py <deck>`. Never type excerpts by hand.
7. **Prove it:** `node ~/.claude/skills/two-screen-presenter/scripts/check-deck.mjs <deck> --shots <dir>`
   It needs Playwright. The first time, run `npm install --prefix ~/.cache/two-screen-presenter playwright && npx --prefix ~/.cache/two-screen-presenter playwright install chromium`. Fix every FAIL. Then look at two or three screenshots of each view yourself: the checks prove content and safety, not that it reads well.
8. **Hand it over** with these instructions, in the user's terms:
   - Open `open-<name>.html` in Chrome (`open -a "Google Chrome" open-<name>.html`). Don't open `<name>.html#presenter` from Finder or a terminal: macOS drops the `#presenter` part, and you get the audience view.
   - Press **A** (or "Open audience window"), drag that window to the shared screen, and check the light turns green ("Audience: in sync"). Amber means the audience window is browsing; red means it's closed or can't sync. Chrome slows a window that stays hidden behind others for minutes, so red can also mean the audience window was covered too long: click it once and the light comes back.
   - After rehearsing, press **Reset for the call**, so the call starts at step 1 with no rehearsal ticks or notes.
   - Share that screen. → or Space for the next step, ← to go back, or click the outline. **C** copies the step's first command, **T** starts the clock.
   - Keys work while the presenter window has focus. Click it again after typing in a terminal; arrow keys in the audience window work too.
   - Before the call, press "Copy tab" once and paste it in a terminal, so macOS asks for Excel automation consent then, not live.
   - Share only the file that "Save handout" makes. The deck file itself holds every talking point.

## Editing an existing deck

Change the content, rerun `fill-excerpts.py` if the commit or the ranges moved, and rerun `check-deck.mjs`. An open audience window reloads itself when the content changes. Ask the user to reload the presenter window.

## Rules of thumb

- **A launcher, never a hash URL**: macOS drops `#presenter`, leaving only the audience view.
- **One setup file.** Make scripts in the deck fail with a message that names the empty variable: a variable left empty by a skipped step otherwise fails in front of the audience.
- **Pair every "nothing leaks" check with a "real content shows" check**: a view that renders nothing (every block as `[object HTMLDivElement]`) passes a leak check alone. `check-deck.mjs` runs both. If you change the engine, break it on purpose once and confirm a check fails.
- **Demo data that tells the story.** For a "before and after" demo, seed the local system with the "before" data first (for example, a restore of the old data), so the output shows the change the audience will see in production.

## Files

- `assets/presenter-template.html`: the engine (styles, script, example deck). `new-deck.sh` copies it.
- `assets/open-presenter.html`: the launcher template.
- `assets/demo-env.sh`: the setup-file template.
- `scripts/new-deck.sh`, `scripts/fill-excerpts.py`, `scripts/check-deck.mjs`: make, fill and prove a deck.
- `references/authoring.md`: the tags, the views, and how to cut a meeting into steps.
