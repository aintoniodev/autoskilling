---
name: prompt-ambition
description: Lauren Tan's (@poteto) and Theo Browne's (@theo) playbook for ambitious, "a little delusional" prompts to coding agents. Use whenever the user wants a prompt, brief, task or /goal to hand to a coding agent, however modest the ask ("mejora un poco", "ordénalo", "limpia", "optimízala un poco"), or wants one upgraded, or auditing a prompt or plan against the plays (order-of-magnitude target, executable measure, invariant and proof, permission to explore, output shape, parallelism, brakes, prose turned into code). Triggers "make this prompt more ambitious", "prompt ambicioso", "audita este prompt", "delusional prompt", "hillclimb", poteto, Theo. A quick 10x rewrite of one line goes to be-delusional.
---

# Prompt ambition

Write an ambitious prompt or goal for a coding agent, or audit an existing prompt or plan against the ten plays. The references hold each play's rule, the verbatim quotes, the example prompts and the citations; this file routes and orders the work.

Citation keys: `[L#]` Lauren Tan, `[T#]` Theo Browne (a video key carries a timestamp, `[T1] 16:10`), `[A#]` third party. [sources](references/sources.md) resolves every key to its URL.

## Route

Load only the references the task needs:

| Task | Read |
|---|---|
| Set the number; find or build the command that measures it; stop condition | [target-and-measure](references/target-and-measure.md) |
| Deletion, rewrite or root-cause asks; exploration permission; a huge PR used as reference | [delete-explore-reference](references/delete-explore-reference.md) |
| AGENTS.md, skills, rules, ADRs or docs written for agents; a fix that adds prose; agents repeating a mistake | [unstructured-text](references/unstructured-text.md) |
| Parallel agents, runs of hours or days, overnight loops, a model that tapped out | [scale](references/scale.md) |
| The ask is routine automation, or the user cannot name what to ask for | [aim](references/aim.md) |
| Risk, trust, trade-offs, scope creep, limits of proof | [brakes](references/brakes.md) |
| Assemble the prompt; audit table; the slot template | [template](references/template.md) |
| A URL behind a key; what was not verified; how the two authors relate | [sources](references/sources.md) |
| One line to escalate 10x-100x and nothing else | the `be-delusional` skill |

Writing or auditing a whole prompt reads `template` plus every play file whose slot the prompt fills.

## Order of work

Finish each step before the next. Steps 2 to 9 each fill one slot of the template.

1. **Ground.** Read the prompt or plan, then the repo: the command that measures the thing today (Makefile, package scripts, CI, benchmarks) and its current number. Done when you can state the baseline and its command, or state that no measure exists.
2. **Goal.** State the goal in one sentence and have the agent restate it before working [L19]. Keep the same axis the user asked about, and look for "a deeper version of this task, not a bigger one" [L23].
3. **Number.** Name one figure that feels excessive (10x, 50%, half the code, every past bug) and require iterating until it holds [L1], [T2] 12:39. State it once, as the bar: no soft minimum with an optional stretch ("-25%, and if you see -50%, explore it"), no "a bit" from the user's wording, and no permission to lower it on a stall; "Don't relax the predicate to meet it" [L24].
4. **Measure.** Name the command that proves the number. With no measure, the prompt's first deliverable is building one, and the leap waits for it [T1] 16:10, [T2] 11:47.
5. **Invariant and proof.** Say what must stay true and how the agent shows it: the suite, a proof, or counterexamples, "prove empirically" [L1], [L2].
6. **Permission.** Say the work is exploratory and that existing code may be thrown away and redone [T1] 18:46, [T1] 14:56.
7. **Output shape.** Choose small PRs as it goes, tagged so they close in one sweep [T2] 3:49, or one reference PR that other agents later slice [T1] 16:46.
8. **Scale and escalation.** Add parallel agents and long runs only where each agent verifies its own work [L17]. When a model taps out, ask for bolder attempts, then hand the same ask to another model [T4], [T1] 10:31.
9. **Brakes.** Low-risk case first, the "how insane is this?" check, a revert path, a watch on scope creep [T1] 5:31, [T1] 22:02, [T13].
10. **Deliver.** For a new prompt: the prompt in one fenced block, in the user's language and voice, then a slot table with each slot's citation. For an audit: the audit table from [template](references/template.md) with every play marked present, weak or missing, then the rewritten prompt. Done when every slot is filled or carries a stated reason for being empty. Launching the prompt is the user's call.

## Apply

- Ground every recommendation in a reference section and carry its `[L#]`/`[T#]` key into your answer. The references are the whole evidence base; label anything beyond them as your own inference.
- Quotes stay verbatim in English, whatever language the answer is in.
- Mark figures as self-reported (86% faster, 260,000 lines deleted, 1000 PRs a month). They come from the authors' own repos, model access and token budgets; carry over the mechanism and set the number from the user's baseline.
- Video quotes come from automatic captions: model names may be mis-transcribed and timestamps mark the start of the passage, within about 15 seconds.
- A prompt ships with its brakes. The ambition and the measure go together: a number without a command that checks it goes back to step 4.
- Prefer subtraction: when two asks compete, lead with the one that deletes or rewrites under the existing suite [L28].
