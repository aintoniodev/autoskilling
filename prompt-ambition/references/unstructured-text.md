# Unstructured text into code

Play 10: delete the prose agents read (AGENTS.md, skills, rules, ADRs, architecture and spec markdown) and make the code say it instead, through types, lints, tests and constraints. Load it when a prompt or plan adds a rule in prose, when the task is about AGENTS.md, skills, rules, ADRs or docs written for agents, or when agents keep repeating the same mistake. Deletion of code lives in [delete-explore-reference](delete-explore-reference.md); proving what helps lives in [target-and-measure](target-and-measure.md).

Keys resolve in [sources](sources.md). Lines marked (inference) are this file's synthesis.

## Play 10: unstructured text is a liability until an eval says otherwise

**Rule.** Every rule in prose is a cost until an eval shows it earns its context window. Turn it into code, types, lints or tests, and delete the rest.

### Evidence

- Lauren, 2026-12-03 [L29]: "increasingly feel like most if not all of the unstructured text you have in your codebase is a liability / if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance / much better to make it obvious in code so no text is needed"
- Lauren, 2026-12-10 [L30], replying to a post against ADRs [A2] ("I still don't get why people maintain ADRs in their repos. Your agent has all of the code, it doesn't need more context."): "100%. delete as much unstructured text in your repo as possible", linking her prompt [L3]. She endorses the post; she does not write "ADR" herself.
- Lauren, 2026-10-12 [L15]: "your codebase is memory"; "forget rules and skills. you can add those later."; "every nit and every annoyance you've ever seen, every mistake and bad pattern you observe from agents, needs to turn into a constraint, or the agents will just keep repeating those same mistakes like a virus in your code"; "an even better direction is to refactor/rewrite your code such that agent anti-patterns become categorically impossible. use type systems to your advantage, use libraries/frameworks that reduce the architectural search space".

### Wording (verbatim prompts)

- Lauren's prompt [L3], 2026-12-03: "Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window." The full post continues with an inventory by byte size, a delete / enforce / judgment classification of each claim, pruning, a blinded ablation eval with replicates and pre-registered pruning rules, and turning recurring failures into tests or lints, not new prose.
- "delete as much unstructured text in your repo as possible" [L30]

### Applying it

- When a prompt's fix for an agent mistake is "add a line to AGENTS.md" or a new rule, offer the constraint version beside it: the lint, type or test that makes the mistake fail [L15], [L3]. (inference)
- When auditing a prompt, mark this play weak if it adds prose for agents with no eval showing the prose helps [L29]. (inference)
- The order of magnitude here is a share of the text: "as much of it as possible" [L3], measured by the ablation the prompt itself asks for. (inference)

### Gaps

- No Theo quote on this play was found.
