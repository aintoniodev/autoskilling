# Autoskilling

My agent skills.

`SKILL.md` files that capture real workflows, rules, and verification steps
so an agent can follow them. Some are fully portable (no dependencies), others
document external tools and scripts with enough detail to replicate them.

## Skills

| Skill | Description |
|---|---|
| [value-capture](value-capture/) | Turn any session into a structured Obsidian note — real process, dead ends, failures, and one sharp insight. |
| [md-to-x-thread](md-to-x-thread/) | Convert any markdown document to plain text formatted for X/Twitter — strip formatting only, change zero words. |
| [launch-video-kit](launch-video-kit/) | End-to-end product/demo video as code (Remotion + AI voice + HTML/CSS UI). Discovery, concept, music, voice, subtitles, camera, render, and build-in-public content. |
| [linkedin-profile-archive](linkedin-plugin/) (**plugin**) | Archive a LinkedIn profile's full posting history (text + images + metrics) into a local folder. Drives a logged-in Chromium session over CDP to capture LinkedIn's internal voyager API, paginates to the last post, and downloads images through the browser.
| [scientific-synthesis](scientific-synthesis/) | Produce a rigorous multi-source synthesis with confidence grading, thematic integration, and conflict reconciliation. |
| [delegate](delegate/) | Multi-model orchestration: the main session (GLM 5.2) plans and delegates contracts to a fast executor subagent (DeepSeek V4 Flash) in parallel. |
| [swarmforge](swarmforge/) | SwarmForge (Uncle Bob's tmux-based multi-agent orchestration) as an Agent Plugin 1.0.0: bootstrap two-pack/four-pack/six-pack workflows, configure roles + layered constitution, run handoffs, clean shutdown. Ships a native-Windows stack (bash + psmux + bb.exe, no WSL). |
| [agent-plugin-authoring](agent-plugin-authoring/) | Author Agent Skills and package them as Agent Plugins 1.0.0: SKILL.md frontmatter rules, directory layout, plugin.json manifest, validation with the bundled spec validator. |
| [video-to-text](video-to-text/) | Extract transcript text from videos (TikTok, YouTube, any URL, local files) — yt-dlp + ffmpeg + faster-whisper, fully local, no API keys. Ships executable code in `scripts/` (vxtract.py): .txt/.md/.srt output, es/en/auto, CPU or CUDA. |
| [autocodeimprove](autocodeimprove/) | Autonomous codebase improvement with clean-room Red → Green → Refactor teams. Modes: `narrow` (measurable metric + target), `broad` (3–5 divergent hypotheses), `sweep` (general quality). Resume/status/version from disk. |
| [autoresearch-nas](autoresearch-nas/) | Investigate and search neural network architectures (NAS): propose → edit → train → measure → retain. Research mode (what structure a problem needs) and search mode (automate exploration in a defined space). Self-contained with bundled references. |
| [dl-progress](dl-progress/) | Show deep learning training progress inside the agent conversation (tqdm for agents): per-epoch JSONL logger + Work Log blocks + live `dashboard.html` (polling, `t3-code_preview` ready). 3 adapters: vanilla PyTorch, Lightning, HF. |
| [fusion-models](fusion-models/) | Fuse models instead of racing them — cast subagents as ARCHITECT, BUILDER, VALIDATOR, JUDGE, ATTACKER, COORDINATOR: opinion, fusion merge, gate-first validation, debate, council (Borda), redteam, coordinate, and the full gauntlet pipeline. Distilled from disler/fusion-harness. |
| [escritura-b2b-es](escritura-b2b-es/) | Redacta y revisa textos comerciales y técnicos B2B en español de España para dueños de pyme y decisores (landings, VSL, páginas de venta, casos de éxito, FAQ y correos): ritmo asimétrico, psicología inversa, concreción con anclaje español, cero rayas largas y cero calcos de IA. |
| [organic-os](organic-os/) | Playbook empírico modular de distribución orgánica, marca, escritura en español con la voz de Antonio (@aintonio.dev), atención, storytelling, gusto, lanzamientos en X y GTM/tracción (10/10 fuentes primarias archivadas con grado de evidencia y reconciliación de conflictos). Absorbe `tweet-es` (con sus 5 ejemplos y aprendizaje automático) y el formato LinkedIn; validado en benchmark ciego de 12 escenarios x 3 brazos. |
| [deepify](deepify/) | Research an idea or optimization to the best answer, with effort sized to the question: one lead and capped parallel workers, verbatim quotes checked against the raw page or code line, an audit of the code that computes the metric, critics on the shortlist and the experiment plan, then pre-registered experiments and a tuning loop. Model-agnostic. |
| [gamification-playbook](gamification-playbook/) | Design a workplace incentive or gamification programme that people notice and that lasts after prizes stop: seven evidence-graded rules, tested against no-skill baselines on held-out scenarios. |
| [unslop-design](unslop-design/) | Design, redesign, or surgically unslop web interfaces, apps, dashboards, and charts. Merges composition-first build craft with scope-preserving audit/plan modes and bounded rendered verification; validated across 53 clean-room runs (`$deepify`). See its CREDITS.md. |
| [file-pr](skills/file-pr/) | File a concise PR: check for an existing one, review the diff, follow title conventions, and write the body as one problem sentence + Summary (a visual) / Evidence (before → after) / Merge Danger (door + blast radius). Merges T3's `file-pr` and Matt Pocock's `pr`; see its CREDITS.md. |
| [two-screen-presenter](two-screen-presenter/) | Run a live demo, training or handover from private notes on one screen while the shared screen shows one step at a time. One local HTML file, no server: talking points, copy buttons for commands with their real output, a clock against the agenda, a decisions checklist, and a checker that proves no note leaks to the shared screen. |
| [prompt-ambition](prompt-ambition/) | Write or audit a prompt for a coding agent the way Lauren Tan (@poteto) and Theo Browne (@theo) argue for: one order-of-magnitude target, the command that measures it first, permission to delete and explore, brakes, and prose turned into code. Ten plays with verbatim, dated quotes; ships its with/without eval and results in `eval/`. |
| [whiteboard-journey](whiteboard-journey/) | Explain a project, its metrics or a technical idea as a narrated hand-drawn whiteboard video: the camera travels one Excalidraw-style board (rough.js, Excalifont) and each shape draws itself on the word that names it, with a glossary term per stop. HyperFrames + local Kokoro voice + whisper word cues; ships the generator and a full 9-stop example. |
| [bookai](bookai/) (**private submodule**) | Apply books to real cases: one skill whose router sends each task to a book's references, every idea anchored to a literal quote in that book's canon. Today Christensen's *Competing Against Luck* (Jobs to Be Done) and Shankar and Husain's *Evals for AI Engineers*. Lives in its own private repo, `aintoniodev/bookai`, with an explainer video per book. |
| [hormozi](hormozi/) | Alex Hormozi's business playbook ($100M Offers, $100M Leads, $100M Money Models, his 2026 videos): offers, pricing, lead generation, ads, landing pages, sales, money models, retention and launches, with the EU/Spain consumer-law checks his tactics need. 16 references and 50 video digests, every claim cited to its video or source; `funnel/` holds the pipeline and checkers that build it. |
| [op-spells](op-spells/) | Turn a vague prompt into expert terms of art, after Lauren Tan's (@poteto) "learn new words. you can only ask for what you can imagine". Digs terms from the field's research frontier and neighboring fields, keeps only those with a confirmed source and a check, then interviews you with structured questions: Teach (lessons + quiz + glossary), Cast (how many terms, which ones, then the rewritten prompt with each term bound to its check) or Unblock (reads a stuck chat, finds where vague words left the agent guessing, and writes the next message with the terms that unblock it). Every run ends by recording its terms in the [Deep Learning Dictionary](https://github.com/aintoniodev/dld) as a Spell PR: write-only, updating Terms that already exist instead of duplicating them, with your vague words kept verbatim. |

## Install

```bash
npx skills add aintoniodev/autoskilling --skill value-capture
npx skills add aintoniodev/autoskilling --skill md-to-x-thread
npx skills add aintoniodev/autoskilling --skill launch-video-kit
npx skills add aintoniodev/autoskilling --skill scientific-synthesis
npx skills add aintoniodev/autoskilling --skill autocodeimprove
npx skills add aintoniodev/autoskilling --skill autoresearch-nas
npx skills add aintoniodev/autoskilling --skill dl-progress
npx skills add aintoniodev/autoskilling --skill fusion-models
npx skills add aintoniodev/autoskilling --skill escritura-b2b-es
npx skills add aintoniodev/autoskilling --skill organic-os
npx skills add aintoniodev/autoskilling --skill delegate
npx skills add aintoniodev/autoskilling --skill file-pr
npx skills add aintoniodev/autoskilling --skill two-screen-presenter
npx skills add aintoniodev/autoskilling --skill deepify
npx skills add aintoniodev/autoskilling --skill gamification-playbook
npx skills add aintoniodev/autoskilling --skill unslop-design
npx skills add aintoniodev/autoskilling --skill prompt-ambition
npx skills add aintoniodev/autoskilling --skill whiteboard-journey
npx skills add aintoniodev/autoskilling --skill hormozi
npx skills add aintoniodev/autoskilling --skill op-spells
```

`bookai/` is a git submodule pointing at the private repo `aintoniodev/bookai`
(the playbooks quote the books at length, so they stay private). Only accounts
with access can fetch it: `git clone --recurse-submodules`, or
`git submodule update --init bookai` in an existing clone.

`swarmforge/` is an **Agent Plugin 1.0.0** package (not a plain skill): install it
with an Agent Plugins compatible client from `swarmforge/plugin.json`, or copy the
skill directory directly into your agent's skills folder:

```bash
cp -r swarmforge/skills/swarmforge ~/.pi/agent/skills/swarmforge
```

See `swarmforge/README.md` for details.

The `delegate` skill also ships an agent: copy `delegate/agents/executor.md`
to `~/.pi/agent/agents/` (or your agent dir) so the subagent tool can find it.

## Testing

The `delegate` skill ships a test suite (static + mutation + real-API
integration):

```bash
cd delegate
python -m pytest tests/ -q          # static suite, free
python scripts/mutate.py            # mutation testing, 27 mutants, free
RUN_INTEGRATION=1 python -m pytest tests/test_integration.py -q   # ~$0.0008, real API
```

`tests/` and `scripts/` only depend on pytest — no other setup.

Works with Claude Code, Cursor, Windsurf, pi, or any agent that reads `.agents/skills/`.

## License

MIT
