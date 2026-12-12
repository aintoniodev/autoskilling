# Template

The slot template, the audit table and the playbook's checklist. Load it to assemble a prompt or to audit one. Each slot's evidence and verbatim wording live in the play file named beside it.

Keys resolve in [sources](sources.md). The checklist and both templates are the playbook compiler's synthesis of the sources, not text from Lauren or Theo.

## Slots

| # | Slot | What it holds | Play file | Key sources |
|---|---|---|---|---|
| 1 | Goal | One sentence, plus the line asking the agent to restate it | [aim](aim.md) | [L19], [L23] |
| 2 | Number | A figure that is slightly embarrassing to ask for, and "don't come back until..." | [target-and-measure](target-and-measure.md) | [L1], [T2] 12:39, [T1] 4:02 |
| 3 | Measure | The command that measures it today and the baseline; with none, building it is step one | [target-and-measure](target-and-measure.md) | [T1] 16:10, [T2] 11:47 |
| 4 | Invariant and proof | What must stay true; counterexamples or a proof; "be empirical" | [target-and-measure](target-and-measure.md) | [L1], [L2], [L3] |
| 5 | Permission | Exploratory; may discard and redo what exists | [delete-explore-reference](delete-explore-reference.md) | [T1] 18:46, [T1] 14:56, [L7] |
| 6 | Output | Small PRs as it goes, or one reference PR to slice later | [delete-explore-reference](delete-explore-reference.md) | [T2] 3:49, [T1] 16:46 |
| 7 | Scale and escalation | Parallel agents and run length; at a ceiling, "be bolder", then another model, same number | [scale](scale.md) | [T7] 42:52, [T4], [T1] 10:31 |
| 8 | Brakes | Low-risk case first, a record of what was tried, revert if it does not improve, scope watch | [brakes](brakes.md) | [T1] 5:31, [T1] 22:02, [T13] |

The "record of what was tried" in slot 8 comes from the playbook's checklist ("deja un registro") with no quote behind it.

## Prompt template

Short form, from the playbook (Spanish original, then English):

> [Objetivo]. Hazlo [N]x mejor en [métrica], medido con [comando]. No rompas [invariante]; demuéstralo con [test/prueba]. Es exploratorio: puedes descartar lo que hay y rehacerlo. Itera hasta cumplir y no vuelvas hasta tener PRs listos. Sé empírico.

> [Goal]. Make it [N]x better on [metric], measured with [command]. Keep [invariant] intact; show it with [test/proof]. This is exploratory: you may discard what exists and redo it. Iterate until the target holds and come back only with PRs ready. Be empirical.

Full form, one line per slot. Drop a line only with a stated reason:

```
Goal: [one sentence]. First restate in your own words what you think my goals are and what problem I'm trying to solve.
Target: [N]x / [N]% on [metric], from today's baseline of [value]. Iterate until you get there.
Measure: [command]. [If none: first build an environment where you can measure this, and report the baseline.]
Invariant: [what must stay true]. Prove it empirically with [suite / property tests / proof]; report any counterexample.
Permission: this is exploratory. Explore many options; you may throw away existing code and earlier attempts and redo them.
Output: [open PRs as you go, each titled with the tag [tag]] / [one reference PR showing the full win].
Scale: [how many agents or workflows in parallel, how long it may run, when to check in].
If you stall: try something more radical before concluding the target is out of reach. The target stays as set.
Before you start: tell me how insane this is and the real trade-offs. Start with [lowest-risk part]. Stay inside [scope bound].
```

Phrases in the full form are taken from or modelled on [L19], [T1] 8:42, [T2] 11:47, [L2], [L1], [T1] 18:46, [T1] 14:56, [T2] 3:49, [T1] 16:46, [L24], [T1] 22:02, [T1] 5:31. Write the prompt in the user's language and voice, and prefer a verbatim source phrase where one fits; the play files list them under "Wording".

## Audit table

Mark each row present, weak or missing, quote the line of the user's prompt that earns the mark, and give the fix with its key.

| Play | Present when the prompt... | Weak when... | Source |
|---|---|---|---|
| 1 Order of magnitude | names a number or universal scope and says to iterate until it holds | the verb is "improve", "optimize", "clean up" with no figure | [L1], [T2] 12:39 |
| 2 Executable measure | names the command and baseline, or makes building the measure step one | success is judged by reading the diff | [T1] 16:10 |
| 3 Delete and redo | considers removal or rewrite under the suite | it only adds | [T1] 4:02, [L28] |
| 4 Permission | says exploratory and allows discarding existing work | it asks the agent to check before each step | [T1] 18:46, [L7] |
| 5 Reference result | fixes the output shape: PRs as it goes or a reference PR | the output shape is left open | [T1] 16:46, [T2] 3:49 |
| 6 Parallel and long | sets parallelism, run length and check-ins where agents can self-verify | one agent, one pass, on work that splits cleanly | [T7] 42:52, [L17] |
| 7 Worth building | targets something that was out of reach before | it automates "the existing work they did before" | [T5] 22:19 |
| 8 Nameable ask | uses the precise term for the property wanted and asks for a restatement | the goal is a mood ("more robust") | [L4], [L19] |
| 9 Brakes | has the sanity check, low-risk start, revert path and scope bound | ambition arrives with no invariant, measure or bound | [T1] 22:02, [T13], [L17] |
| 10 Text into code | turns each rule it would add in prose into a type, lint or test, and asks to prove what remaining text earns its place | its fix for an agent mistake is a new line in AGENTS.md, a rule or a doc | [L29], [L30], [L15], [L3] |

A play can be correctly absent: a prompt for a measured speedup needs no deletion ask. Mark it "not applicable" with the reason.

## The playbook's checklist

The eight-item checklist the slots come from, translated:

1. Goal: one sentence; ask the agent to rephrase it [L19].
2. Figure: a number that is a little embarrassing (10x, 50%, half the code) and "don't come back until...".
3. Measure: which command measures it today (benchmark or test); if none exists, that is the first step.
4. Invariant and proof: what cannot break; ask for counterexamples or a proof.
5. Permission: it is exploratory, existing work may be thrown away, no fear of changing a lot.
6. Output: small PRs, or a reference PR that is later cut down.
7. Escalation: at a ceiling, another model or "be bolder", without relaxing the figure.
8. Brakes: low-risk case first, leave a record, revert if it does not improve, watch scope creep.

## Relation to be-delusional

`be-delusional` is a separate third-party skill that escalates one request along one axis and stops for approval. It covers slots 2 to 4 (number, invariant, proof bar) and adds an "honest floor" of its own that the playbook's sources do not state. Use it for a one-line rewrite; use this template when the prompt also needs the measure-first step, permission, output shape, scale or brakes, or when auditing.
