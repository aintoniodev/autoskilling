# Brakes

Play 9: lucid ambition. Both authors pair the push with verification, trust and bounded scope. Load it for the brakes slot of every prompt, before recommending parallel or multi-day runs, and when an agent reports trade-offs or a run has grown past its ask.

Keys resolve in [sources](sources.md). Lines marked (inference) are this file's synthesis.

## Evidence

**Trust before scale.**
- Lauren, 2026-05-25 [L17] ("How I Use Cursor"): "As you dial up the trust [...] you can start tackling more ambitious problems. Trying to parallelize agents you don't trust yet is a huge waste of tokens and introduces more slop".
- pstack README [L22]: "if you want to go fast, go deep first."

**Ask how insane it is, and back off on real trade-offs.**
- Theo, [T1] 22:02: before the outlandish ask he asks "how insane is this?"; "when the agent shows you real trade-offs, I actually back off and cut scope."

**Start where a mistake is cheap, and keep the revert.**
- Theo, [T1] 5:31: start with a low-risk case ("tests are tests"); "if you do something like this and it goes fine, you can lean more in. If you do something like this and it causes problems, you can revert, learn from it, and adjust accordingly."
- Theo, [T2] 3:49: a tag in the PR titles so everything closes easily if the run goes wrong (summary).
- pstack [L27]: "Intermediate breakage is acceptable when it is planned, scoped, and reversible".

**Watch scope creep on long runs.**
- Theo, 2026-12-07 [T13]: "Happened again. This time it went from 800 lines to 61,000 lines and ran for 2+ days without me noticing" (scope creep induced by a reviewer agent).

**The limits of proof.**
- Lauren, 2026-11-05 [L20]: formal verification "cannot guarantee your code is bug free, only that it matches the spec under certain assumptions".
- Lauren, 2026-11-03 [L21]: spend tokens "on empirical combined with formal verification" over adversarial reviews.

**Environment over wording.**
- Theo, [T7] 43:28: "the things I did here were not around the prompts. It was around the environment and setup".
- Theo, [T1] 5:48: "it's really important that you have your project set up so that your agents have everything they need to verify the work."

**Deeper, not bigger.**
- pstack `/sharpen` [L23]: "a deeper version of this task, not a bigger one".

## The brakes slot

Each line a prompt or plan should carry, with its source:

| Brake | What to write or do | Source |
|---|---|---|
| Sanity check | Ask the agent "how insane is this?" before the run; cut scope when it shows real trade-offs | [T1] 22:02 |
| Low-risk first | Run the first delusional ask where failure is cheap (tests, tooling) and lean in after it goes fine | [T1] 5:31 |
| Revert path | PRs tagged for a one-sweep close, or breakage that is "planned, scoped, and reversible" | [T2] 3:49, [L27] |
| Trust gate | Parallelize only agents whose work you already trust | [L17] |
| Scope watch | A size or diff bound and a check-in cadence on long runs | [T13], [L26] |
| Proof honesty | State what a proof assumes; pair formal with empirical checks | [L20], [L21] |
| Setup first | Give the agent everything it needs to verify before the bold ask | [T1] 5:48, [T7] 43:28 |

The "size or diff bound" in the scope-watch row is an inference from [T13]; the tweet reports the failure and names no remedy.

## Applying it

- When the agent answers the sanity check with concrete trade-offs, the lucid move is a smaller scope with the same measure [T1] 22:02.
- A reviewer agent in the loop can itself inflate scope [T13]; name the scope in the reviewer's instructions too (inference).
- A prompt whose proof line says "formally prove" also states the spec and assumptions the proof covers [L20].

## Gaps

- The sources give no threshold for "trust" in [L17]; Lauren describes dialing it up over time.
- No source sets a token budget or cap; the only spending brake is [L17]'s warning about untrusted parallel agents, and Theo defends Lauren's spending ([T16], in [sources](sources.md)).
