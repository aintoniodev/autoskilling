# Delete, explore, reference

Plays 3, 4 and 5: ask to delete and redo, grant explicit permission to explore and discard, and keep a giant unmergeable result as a reference. Load it for deletion, rewrite or root-cause prompts, for the permission and output-shape lines of any prompt, and when an exploration came back too big to merge. Targets and measures live in [target-and-measure](target-and-measure.md); risk limits in [brakes](brakes.md).

Keys resolve in [sources](sources.md). Figures are the authors' own reports. Lines marked (inference) are this file's synthesis.

## Play 3: delete and redo, with the suite as the net

**Rule.** The cheapest ambition to verify is usually removing or rewriting with the test suite as the safety net.

### Evidence

- Theo's result, [T1] 5:13: "I deleted almost 260,000 lines of code from this codebase with no issues at all."
- Theo, [T1] 5:31: "if you do something like this and it goes fine, you can lean more in. If you do something like this and it causes problems, you can revert, learn from it, and adjust accordingly."
- Theo, [T6] 25:05, quoting a framing by Sawyer that he endorses: "You need to be more ambitious than you have been before. Ask the model to rewrite your entire production app from scratch. [...] Raise your bar." (Sawyer's original was seen only through Theo.)
- Theo, 2026-10-07 [T8]: "my complete rewrite of the Typescript compiler [...] I have not read a single line of the code." In [T7] 0:37: "I decided to reach for something a bit bolder. Not a bit bolder, like just impossible."
- Lauren, 2026-11-14 [L6]: "sometimes you want it to fix the root cause instead even if it's more invasive". In [L15]: "refactor/rewrite your code such that agent anti-patterns become categorically impossible".
- pstack: [L28] "Remove complexity first, then build"; [L27] "Intermediate breakage is acceptable when it is planned, scoped, and reversible".

### Wording (verbatim prompts)

- "delete half the codebase without breaking anything" [L1]
- Theo's purge prompt, [T1] 4:02: "I want to do a purge. I want to remove every single test that is not giving useful clear signals. I'd estimate at least half of the tests in this repo can be deleted [...] Don't come back to me until you have a PR ready to go with a massive reduction in tests."

### Applying it

- The purge prompt has four parts worth copying: the verb ("purge"), the criterion for what goes ("not giving useful clear signals"), the size estimate ("at least half"), and the return condition ("Don't come back to me until you have a PR ready") [T1] 4:02.
- When the user asks for a patch over a recurring bug class, offer the root-cause or make-it-impossible version beside it [L6], [L15].
- Planned breakage belongs in the prompt as scope: what may break mid-way, and how it is reverted [L27].

## Play 4: explicit permission to explore and to throw away

**Rule.** The agent assumes that reasonable means small. Tell it the work is exploratory and that it may discard what exists.

### Evidence

- Theo, [T1] 18:12: "your agents probably don't know just how far they can go, because let's be real, the data they're trained on is from a world before most of this was possible. These types of crazy rewrites just didn't make sense when a team had to maintain them. Now that agents can maintain them overnight, things are quite different."
- Theo, [T1] 19:04, on his own permission line: "These types of pieces let the model know this is exploratory. We can go a bit further here."
- Theo, [T1] 14:56: "If it liked it, use it. If it didn't, throw it away and start its own thing." (the attempt after which Neon reached 86%)
- Lauren, 2026-11-14 [L7]: "don't ask if you should do the thing. do it, then come back with a demo or something tangible".
- Lauren, pstack hillclimb [L24] step 6: "On a stall, several rejects in a row, pivot category, combine near-misses, re-read the source, or try something more radical before concluding the hill is climbed."

### Wording (verbatim prompts)

- "Let's explore lots of other options and really not be scared of boiling the ocean." (Theo, [T1] 18:46, his worktrees prompt)
- Theo "told it to be bolder and try crazier things" [T4]; the ceiling after that was 30% (his description of the prompt, not the prompt itself).
- Theo asked "to aim for a 50% reduction and to make PRs as it goes", with a tag in the PR titles so everything could be closed easily if it went wrong ([T2] 3:49; the tag detail is summary).

### Applying it

- A permission line names three things: the work is exploratory, prior attempts and existing code may be discarded, and the agent returns with something tangible instead of a question [T1] 18:46, [T1] 14:56, [L7].
- When handing over an earlier attempt, give the agent the choice to use it or start over [T1] 14:56.
- Give the agent a stall rule so it turns more radical before it reports a ceiling [L24].

## Play 5: a giant unmergeable result still serves

**Rule.** When the exploration PR is enormous, use it as proof that the win exists and have agents cut it into small PRs.

### Evidence

- Theo, [T1] 16:46: "The PR was exploratory. It was to see what could be done. And now I have a reference point that I can throw other agents at."
- Theo, [T1] 17:55: "simply proving to your agents that it is possible to get the wins you're looking for helps steer them towards the place that you want to end up long term."
- Theo, [T2] 12:22: "you say it's not possible, here's proof it is. Do whatever they did, but make it cleaner or more reliable".

### Applying it

- Two output shapes come from the sources: PRs made as the work goes, tagged for a one-sweep close [T2] 3:49, or one exploratory PR kept as a reference [T1] 16:46. Choose one in the prompt.
- The follow-up prompt for a reference PR points a fresh agent at it as proof and asks for the same win "cleaner or more reliable" [T2] 12:22.

## Gaps

- The sources do not say how to slice a reference PR, only that other agents are pointed at it.
- The 260,000-line purge was a test purge on Theo's repo ("tests are tests", [T1] 5:31); no source reports the same move on production code paths with that size.
