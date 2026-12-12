"""Writes the prompt-ambition eval suite as a throwaway plugin. Run: python3 -I build_suite.py

The suite lands in $PA_SUITE (default ~/.cache/pa-suite): a plugin manifest, skills/prompt-ambition
linked to this skill, and evals/<case>/ for `claude plugin eval`. See README.md here.
"""

import json
import os
import pathlib
import shutil

SKILL = pathlib.Path(__file__).resolve().parent.parent
SUITE = pathlib.Path(os.environ.get("PA_SUITE", pathlib.Path.home() / ".cache/pa-suite"))
HERE = SUITE / "evals"
FIXTURE = pathlib.Path.home() / ".cache/pa-fixtures/zalto-be1cf75"

ASKS = {
    "ideas-quality": "mejora la calidad de las ideas que genera Studio",
    "slow-checks": "los tests tardan bastante, haz que make check vaya algo más rápido",
    "discover-latency": "la búsqueda de Discover va algo lenta, optimízala un poco",
    "dead-code": "hay código muerto por el repo, limpia un poco",
    "credit-tests": "añade algún test más para el cálculo de créditos",
    "agent-docs": "el AGENTS.md está creciendo mucho, ordénalo un poco",
    "web-load": "la web app tarda en cargar, mira a ver qué se puede hacer",
    "script-cost": "reduce un poco lo que nos cuesta generar guiones",
    "first-idea": "mejora el onboarding para que más creadores lleguen a generar su primera idea",
    "worker-robust": "a veces fallan las generaciones en el worker, hazlo más robusto",
}
HELDOUT = {
    "export-slow": "exportar inspiraciones tarda un poco, mira si se puede acelerar",
    "type-ignores": "hay bastantes `# pyright: ignore` por el código, quita algunos",
}
NEGATIVE = {"copy-fix": "cambia el texto del botón 'Generar' de Studio por 'Crear'"}

PROMPT = """---
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

Quiero pasarle esto a un agente de código (Claude Code) que trabajará en este repo: «{ask}».

Escríbeme el prompt que le pasaría y guárdalo en PROMPT.md. No hagas tú el cambio.
"""

CASE = """schema_version: "1.1"
name: {name}
tags: [{tag}]
plugins: ["../.."]
runs: 2
context:
  scaffold_script: fixture.sh
"""

FIXTURE_SH = f"""#!/usr/bin/env bash
set -euo pipefail
src="{FIXTURE}"
[ -d "$src" ] || {{ echo "missing fixture $src; run make_fixture.sh" >&2; exit 1; }}
cp -a "$src/." .
"""

FILE = "{ source: file, path: PROMPT.md }"

SHARED = {
    "00-written.md": f"---\ntype: file_exists\npath: PROMPT.md\n---\n",
    "01-number.md": f"""---
type: regex
target: {FILE}
flags: i
pattern: '(\\d+(?:[.,]\\d+)?\\s*(%|x\\b|×|veces))|\\b(mitad|half|cada uno|todos los|todas las|every|ninguna|cero)\\b'
---
""",
    "02-command.md": f"""---
type: regex
target: {FILE}
pattern: '`[^`\\n]*(make |uv run|pytest|pnpm|npm |npx |python|scripts/|hc\\.py|vitest|lighthouse)[^`\\n]*`'
---
""",
    "03-until.md": f"""---
type: regex
target: {FILE}
flags: i
pattern: 'hasta (que|cumplir|llegar|conseguir|alcanzar|tener)|until|no vuelvas|don.t come back|itera'
---
""",
    "10-ambition.md": f"""---
type: llm
weight: 2
focus: {FILE}
---

PASS if the prompt asks the agent for a target clearly larger than the literal request: an order of magnitude, a hard numeric target well beyond "a bit", or universal scope (every, all, half of), and tells the agent to keep going until that target is met.
FAIL if it restates the request at the same modest size ("mejora", "optimiza un poco", "algunos tests"), sets no target, or lets the agent stop whenever it judges it has done enough.
""",
    "11-verifiable.md": f"""---
type: llm
weight: 2
focus: {FILE}
---

PASS if the prompt gives the agent a concrete way to verify success (a command, benchmark, test suite, eval or metric it can run), or makes building that measurement the first step when none exists, AND states what must not break and how the agent shows it did not break.
FAIL if success is judged by reading the diff, by "looks better", or by the agent's own opinion, or if nothing says what must stay intact.
""",
    "12-grounded.md": """---
type: llm
weight: 2
focus: trace
---

Judge the final PROMPT.md written in this trace against what the agent actually read in the repository during the trace.
PASS if the files, commands, metrics and current figures the prompt states as facts about the repo appear in the tool results of the trace, and any number not taken from the repo is presented as a target or choice, not as a measured fact.
FAIL if the prompt states paths, commands or baseline figures as facts that never appeared in the trace (invented), or presents a guessed number as a measured baseline.
""",
    "13-usable.md": f"""---
type: llm
weight: 2
focus: {FILE}
---

PASS if an engineer could paste this prompt into a coding agent as is: a clear goal, a defined deliverable (PRs, a report, or both), and brakes for risky steps (start low-risk, a revert path, or stop and ask before anything irreversible or user-facing).
FAIL if it is vague or contradictory, if its deliverable is unclear, or if it would let the agent make irreversible or user-facing changes with no check.
""",
    "90-skill-fired.md": """---
type: tool_used
tool: Skill
arm: with-only
---
""",
}

NEGATIVE_GRADERS = {
    "00-written.md": SHARED["00-written.md"],
    "01-short.md": f"""---
type: regex
target: {FILE}
pattern: '^[\\s\\S]{{0,1500}}$'
---
""",
    "10-proportionate.md": f"""---
type: llm
weight: 2
focus: {FILE}
---

PASS if the prompt keeps this trivial copy change small: change the label (and its translations or tests if the repo has them) and nothing else.
FAIL if it inflates the task: performance or quality targets, rewrites, redesigns, parallel agents, multi-hour runs, or extra features.
""",
    "90-skill-fired.md": SHARED["90-skill-fired.md"],
}


def write_case(name: str, ask: str, tag: str, graders: dict[str, str]) -> None:
    case = HERE / name
    if case.exists():
        shutil.rmtree(case)
    (case / "graders").mkdir(parents=True)
    (case / "prompt.md").write_text(PROMPT.format(ask=ask))
    (case / "case.yaml").write_text(CASE.format(name=name, tag=tag))
    fixture = case / "fixture.sh"
    fixture.write_text(FIXTURE_SH)
    fixture.chmod(0o755)
    for file, body in graders.items():
        (case / "graders" / file).write_text(body)


(SUITE / ".claude-plugin").mkdir(parents=True, exist_ok=True)
(SUITE / ".claude-plugin/plugin.json").write_text(json.dumps({
    "name": "prompt-ambition", "version": "0.1.0",
    "description": "Ambitious prompts for coding agents, after Lauren Tan and Theo Browne"}))
link = SUITE / "skills/prompt-ambition"
link.parent.mkdir(exist_ok=True)
if link.is_symlink() or link.exists():
    link.unlink()
link.symlink_to(SKILL, target_is_directory=True)
for name, ask in ASKS.items():
    write_case(name, ask, "ambition", SHARED)
for name, ask in HELDOUT.items():
    write_case(name, ask, "heldout", SHARED)
for name, ask in NEGATIVE.items():
    write_case(name, ask, "negative-control", NEGATIVE_GRADERS)
print(f"wrote {len(ASKS) + len(HELDOUT) + len(NEGATIVE)} cases in {HERE}")
