# Target and measure

Plays 1 and 2: ask for an order of magnitude, and tie the ask to something the agent can run. Load it to choose the number, the measuring command and the stop condition of a prompt. Deletion and rewrite targets live in [delete-explore-reference](delete-explore-reference.md); what to do when a model stops short of the number lives in [scale](scale.md).

Keys resolve in [sources](sources.md). Figures are the authors' own reports. Lines marked (inference) are this file's synthesis.

## Play 1: an order of magnitude or an arbitrary number, and no stopping until it holds

**Rule.** Name a figure that seems excessive and require iteration until it is met. One figure, not a modest floor plus an optional stretch: the floor becomes the target the agent stops at.

- Lauren, pstack hillclimb [L24], step 7: "Stop when the predicate is met, or when the remaining ideas are marginal and not worth their cost. Don't relax the predicate to meet it, and don't quit while cheap untried hypotheses remain."
- Hedged wording to rewrite (inference, from eval run 1): "el mínimo es −25 %; si ves −50 %, explóralo" becomes "−50 %; itera hasta llegar".

### Evidence

- Lauren, 2026-11-28 [L1]: "your prompts should feel a little delusional / make this 100x faster / delete half the codebase without breaking anything / turn every bug we've ever fixed into a property test / find all implicit invariants, formally prove them or find counterexamples".
- Theo, 2026-12-09, [T2] 12:39: "ask Neon to find things that could be faster and to not stop until it hits some crazy arbitrary number. Tell it that it needs to be 50% faster. Tell it it needs to be 20 times faster. I don't care. Tell it to go do it. It will figure something out."
- Theo, 2026-12-03 [T4]: "I wanted to make T3 Code's mobile apps open threads 50% faster. I asked Opus to do it. It tapped out at 8% improvement. [...] I asked Gemini 4 Neon to do it. Ran for 12 hours. Came back with an 86% improvement."
- Theo, 2026-12-11, [T3] 20:44: "I wanted to see how much code I could get deleted from T3 Code. [...] I had set a strict goal. I want 50%. Astra tapped out under 10%, Neon got all the way to 35%".
- Theo, 2026-10-10, [T7] 43:10: "it needed a better end state. So I told it with a new goal, 'Our target is minimum 2x faster than the go build. Continue iterating until we get there.'"

### Wording (verbatim prompts)

- "Make this 100x faster." [L1]
- "I'm thinking by like 80% or so. I want you to iterate until you manage to get there." (Theo, [T1] 8:42, about load data)
- "slash goal, iterate on TS Rust until two things are true. First, the bundle and binary size is half the size of the current Go version." (Theo reading his prompt, [T1] 12:15)

### Shapes the number takes

From [L1] and the Theo examples:

- A multiplier on a metric: "100x faster", "minimum 2x faster than the go build" [T7] 43:10.
- A percentage: "50% faster", "by like 80% or so", "I want 50%" deleted.
- A fraction of the artifact: "delete half the codebase", "half the size of the current Go version".
- A universal scope: "every bug we've ever fixed", "all implicit invariants".

### Numbers to read with care

- The strict 50% deletion goal ended at 35% with one model and under 10% with another [T3] 20:44. The 50% speed goal ended at 8% with one model and 86% with another [T4]. The same number produces very different results across models; see escalation in [scale](scale.md).
- Each figure is one self-reported run on Theo's own project.

## Play 2: an executable measure first, then the leap

**Rule.** Before the delusional ask, the agent must be able to measure, run and prove. Without that, the measure is the first job.

### Evidence

- Theo, [T1] 16:10: "I often start these types of delusional explorations with finding a way to measure the thing, because the agent will gladly work indefinitely on crazy things as long as there's some end goal that it can validate against."
- Theo, [T1] 5:48: "As you start getting into bigger and bolder prompts, it's really important that you have your project set up so that your agents have everything they need to verify the work."
- Theo, [T2] 11:47: "the first step it made was to build an environment where it could actually measure the things."
- Lauren, 2026-11-29 [L2]: "it's kind of a cheat code to sprinkle in "empirical(ly)" into your prompts / be empirical / prove empirically".
- Lauren, 2026-10-16 [L10]: "answer open questions with prototyping rather than defer to me, and back the plan with real data."
- Lauren, pstack hillclimb [L24]: the stop is "a target with a floor on attempts so a lucky early win can't end the run".

### Wording (verbatim prompts)

- Lauren, 2026-12-03 [L3], her full prompt: "Audit all unstructured agent-facing text in this repo [...] and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window." The prompt also asks for a pre-registered pruning rule and blind replications (summary of [L3], not a quote).
- [L10] above, as a line to add to a planning prompt.
- [L9] (2026-10-04): re-architect the repo with `/correct` and `/architect` and come back with a plan "backed by real data" (the quoted words are hers; the rest is summary).

### Applying it

- The measure slot names a command, not an intention: a benchmark, a test run, a size or line count. Take it from the repo; when none exists, write the prompt so building the measuring environment is step one [T2] 11:47, [T1] 16:10.
- State the baseline next to the target so the multiplier has a denominator (inference from "minimum 2x faster than the go build", [T7] 43:10, which names its baseline).
- Add "be empirical" or "prove empirically" to the proof line [L2].
- For a long hill-climb, give the stop condition a target plus a minimum number of attempts [L24].

## Gaps

- The sources give no rule for choosing between 10x, 50% and 100x; Theo calls the number "crazy arbitrary" [T2] 12:39.
- No source measures how often an order-of-magnitude ask beats a modest one; the evidence is individual runs.
