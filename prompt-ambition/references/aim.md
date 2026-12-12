# Aim

Plays 7 and 8: aim at what was not worth building before, and widen what you are able to ask for. Load it when the prompt automates routine work the user already did by hand, when the user senses the ask is too small and cannot say what the bigger one is, or to sharpen the goal sentence. Targets live in [target-and-measure](target-and-measure.md).

Keys resolve in [sources](sources.md). Lines marked (inference) are this file's synthesis.

## Play 7: aim at what made no sense to build before

**Rule.** Spend the agent on work that was out of reach, beyond automating the usual tasks.

### Evidence

- Theo, [T5] 22:19: "I don't think we're building big enough right now as an industry. Developers are still trying to use these tools to automate the existing work they did before."
- Theo, [T5] 22:54: "find one of those ideas in the back of your mind, something that sounds like it shouldn't be possible, and push until you hit the wall. I think you'll be surprised just how far off that wall is."
- Theo, [T9] 24:23: "We need to be a little bit more willing to boil the ocean and do these crazy things that don't really make sense."
- Theo, [T1] 23:11: "it is irresponsible of us to not take more advantage of it."
- Theo, [T1] 18:12: "These types of crazy rewrites just didn't make sense when a team had to maintain them. Now that agents can maintain them overnight, things are quite different."
- Lauren, 2026-09-25 [L18]: "What I used to be limited in by my own ability, I can now will into existence if I can figure out the right incantations, the right prompts and context, to drive an agent towards the vision I see so clearly in my head."
- Lauren, 2026-02-25 [L16]: "the new tech is not about shipping the same stuff faster. its about building stuff that wasn't possible before."
- Third party, quote-tweeting [L1]: Addy Osmani, 2026-11-28 [A1]: "aim higher with agents than feels reasonable."

### Applying it

- Audit question for a prompt: is this "the existing work they did before" [T5] 22:19, done faster? If so, ask the user for the idea "that sounds like it shouldn't be possible" [T5] 22:54 on the same problem.
- The four asks in [L1] are a list of work that was rarely worth a team's time: a 100x speedup, deleting half the code, a property test for every past bug, proving every implicit invariant (inference: the tweet lists them without that framing; the framing is Theo's in [T1] 18:12).

## Play 8: widen what you can ask for

**Rule.** You cannot ask for what you cannot name.

### Evidence

- Lauren, 2026-11-24 [L5]: "you can only prompt what you can imagine" (introducing her `/reframe` skill).
- Lauren, 2026-12-02 [L4]: "learn new words. you can only ask for what you can imagine" (her examples include linearizability and liveness).
- Lauren, 2026-09-29 [L19]: "restate in your own words what you think my goals are and what the problem i'm trying to solve is".
- pstack `/sharpen` [L23] looks for "a deeper version of this task, not a bigger one".

### Wording (verbatim prompts)

- "restate in your own words what you think my goals are and what the problem i'm trying to solve is" [L19], as the opening line of a prompt.

### Applying it

- When the user's ask is vague about the property they want, supply the precise term and use it in the prompt; [L4] gives linearizability and liveness as the kind of word meant. Offering other terms is your own contribution; label it so.
- Deeper before bigger: escalate the axis the user named, and treat added features as a different task [L23].
- Put the restatement line first so a misread goal surfaces before a long run [L19].

## Gaps

- The sources name `/reframe` and `/sharpen` without their full text here; read the pstack skill files [L23] for the procedure.
- No source lists the vocabulary to learn beyond the two examples in [L4].
