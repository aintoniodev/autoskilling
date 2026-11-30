# Authoring a deck

## Settings

The JSON in `<script type="application/json" id="deck-settings">`:

| Key | Use |
|---|---|
| `title` | The audience header, the title card, and the window title |
| `subtitle`, `byline` | Lines on the title card (for example the date, and who presents) |
| `storageKey` | Prefix of everything the deck keeps in `localStorage`. One per deck, so two decks don't share ticks and notes |
| `excerpts.repo` | Absolute path of a git checkout that holds the files you excerpt |
| `excerpts.sha` | A full, pinned commit. Never a branch: the excerpts must not drift |
| `excerpts.web` | Link pattern for "Show online", for example `https://github.com/org/repo/blob/{sha}/{file}#L{from}-L{to}`. Leave it empty for no button |

## Tags

The vocabulary is closed. Any other tag, or an unknown attribute, stops the page with a list of problems. That's deliberate: a typo such as `<sya>` must never put a talking point on the shared screen.

| Tag | Attributes | Audience sees | Presenter gets |
|---|---|---|---|
| `<part>` | `id title min [private]` | A segment in the progress strip | An outline group; `min` drives "time left in this part" |
| `<step>` | `id title [tag] [private]` | One screen; `tag` shows as a small pill (for example `~20 s`) | The step, plus Next up |
| `<say>` | | Nothing | The talking point, large |
| `<cue>` | | Nothing | A stage direction ("Show the X tab", "Don't run this") |
| `<run>` | | The command | The command, with a Copy button. Write `<` as `&lt;` and `&` as `&amp;` |
| `<see>` | | "You should see" and the output | The same |
| `<code-lines>` | `file from to` | Numbered lines of a file at the pinned commit | The same, with "Show online" |
| `<file>` | `path [app] [sheet] [dir]` | The label, and the tab name | Copy tab (Excel opens that sheet), Show (md, txt, log, html, json and png open in a viewer window for the shared screen), Copy open, Copy reveal |
| `<ask>` | `id` | The question | A tick and a note in the Decisions rail, and Copy as Markdown |
| plain HTML | `p table thead tbody tr th td ul ol li code b i em strong a details summary img h3 h4 br span kbd small` | Shown | Shown |

`private` on a part or a step keeps it off the shared screen. While the presenter is on a private step, the audience keeps showing the last public step, or the title card if there is none yet. Plain HTML in a public step is public: put anything meant only for the presenter in `<say>` or `<cue>`.

`path` is absolute. `app="Microsoft Excel"` with `sheet="Tab name"` gives the presenter a "Copy tab" command that opens the workbook at that sheet through AppleScript. macOS asks once whether Terminal may control Excel.

## Cutting a meeting into steps

- **One step is one screen** the audience reads in under a minute: one command and its output, or one table, or one idea. A part of 10 minutes usually holds 4 to 8 steps.
- **Say less on the screen than you say aloud.** The audience view holds the evidence (tables, commands, output, script lines). The reasoning goes in `<say>`.
- **Lead with the setup as private steps.** Terminal setup (`source "<folder>/demo-env.sh"`, with the full path), data preparation, logins, opening files, and a reminder of what must not be shown or clicked live.
- **End with decisions and a teach-back.** An `<ask>` per open question, and a step that asks the attendees to explain the process back. The answer goes in a `<cue>`.
- **Mark live-only and dangerous commands** with a `<cue>` ("Do not run, this is for the 29th").
- **Keep reference material in a final public part:** troubleshooting tables, likely questions, links and other files. It's reachable without interrupting the flow.
- **Put the minutes on each part** so the presenter sees "time left" against the plan.

## Walking through a script

When the session teaches a script, give it a pause mode, so each step waits for Enter. Make one deck step per script step: the `<code-lines>` for that step, the `<file>` (with its tab) the step reads, the expected output in `<see>`, and the explanation in `<say>`. The presenter explains, shows the tab, presses Enter in the terminal, and moves to the next step.

## Safety notes for real systems

- Before the call, find out which actions in the demo touch shared or production systems. Mark them with a `<cue>`, and prefer read-only commands for live use.
- Opening records in some apps triggers side effects such as emails or syncs. Name them in a `<cue>` on the setup step.
- Client data used for demo data stays in temporary folders. The cleanup step removes it.
