---
name: win-hunt
description: "Draft or adapt Theo-style (@theo) multi-agent prompts for any topic: adapt one of Theo's 10 canonical prompts (history retention, compute wins, tool call wins, 10x win hunt, history-to-evals, slop audit, save money/perf, PR/issue cleanup, unit test purge, faster/cheaper CI) or build a new prompt on any subject with the same adversarial playbook. Trigger when the user asks for 'win hunt', 'theo style', 'estilo theo', 'prompt estilo theo', or wants an exhaustive, parallel, adversarial agent prompt. Not for replacing vague words with domain vocabulary (use op-spells), escalating a single target number (use be-delusional), or running the work directly."
---

# Win hunt

Turns a goal into a Theo-style multi-agent prompt: baseline first, exhaustive scope, parallel hunt, adversarial falsification, ranked wins, and an anti-stall nudge.

Read [`references/theo-prompts.md`](references/theo-prompts.md) before drafting so structure, tone, and guardrails match the originals.

## 1. Pick the path

If the user has not chosen a path, offer both in one short message:

- **Adapt** one of Theo's 10 canonical prompts from [`references/theo-prompts.md`](references/theo-prompts.md) to the user's repo or workflow (list them by number and short name).
- **New topic** in Theo's style on any domain (engineering, product, business, research, content, ops).

Done when the path and target topic (or template number) are known.

## 2. Ground the prompt

Inspect the referenced thread, repo, or context only as needed to name:

- **Baseline & true metric**: what gets measured before and after (no proxy when the real metric is measurable).
- **Bad conditions**: the hardest real-world cases that must be tested.
- **Autonomy boundary**: what low-risk wins can run or merge automatically, and what sensitive or irreversible actions wait for approval.

Done when baseline, bad conditions, and autonomy boundary are stated concretely.

## 3. Draft with the Theo playbook

Build the prompt using only the levers that fit the target:

- **No number, no theory**: require a measured baseline and before/after numbers on every win.
- **No sampling**: read every file, issue, or history entry in scope; cap concurrency to respect RAM, CPU, and rate limits.
- **Parallel fan-out**: split angles across independent subagents; isolate each concrete change (its own agent, worktree, PR, or draft).
- **Prove it wrong**: send every finding or idea to a second independent agent whose sole job is to falsify it or prove the existing code is needed; only survivors proceed.
- **Report before destructive action**: for purges or closures, require totals, the most uncertain examples, and sample outputs for approval first.
- **Label and rank**: tag every output consistently (e.g. `10WH`, `COMPUTE WINS`, `CI Win`) and keep a running rank sorted high-win / low-risk first.
- **Anti-stall follow-up & stop rule**: include a ready-to-send follow-up nudge for stalled hunts (*"impressive wins, but the real one is still hiding; keep hunting and drive existing wins to low risk"*) and an explicit stop condition (*stop after two consecutive rounds find nothing worth shipping*).

Done when the prompt is ready to paste in a single fenced block (in the user's language), followed by the anti-stall nudge when applicable. Stop after delivering unless the user asked to dispatch or run it.
