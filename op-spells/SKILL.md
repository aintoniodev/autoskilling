---
name: op-spells
description: >
  Turn a prompt into an op spell: dig up the terms of art a top researcher in its field would use,
  grill the user on which to cast and how many, then rewrite the prompt with them; or just teach
  the terms with definitions. USE WHEN: /op-spells, "op spells", "palabras técnicas", "vocabulario
  experto", "términos expertos para este prompt", "enséñame las palabras".
---

# Op spells

From [Lauren Tan (@poteto)](https://x.com/poteto/status/2128224903812006072): "learn new words. you can only ask for what you can imagine." A term of art is a **compressed spec**: one or two words that name a pattern, its edge cases and the way to check it, because the model has read the literature behind it. Its value is the content it adds, never how it sounds.

## Input and mode

The prompt is whatever follows the invocation; with nothing, use the user's most recent request in this conversation; with none, ask for it in one line and stop.

Pick the mode from the user's words:

- **Teach** when they ask to learn, see, suggest or define the words ("enséñame", "sugiéreme", "qué palabras", `--teach`, `--enseñar`): steps 1, 2, 3a.
- **Cast** otherwise: steps 1, 2, 3b, 4.

Answer in the user's language; keep each term in its original form (usually English) with the translation beside it when one exists.

## 1. Name the problem

Read the prompt, plus any files or code it points at. Find every **vague word**: an adjective or verb that leaves the agent to guess and settle on the average answer ("faster", "smoother", "robust", "clean", "feels off", "make no mistakes").

If the prompt could name more than one problem, list the two or three candidates, each with the term that names it and the sign that would tell it apart, then pick the most likely and say why. In Cast mode, put that pick to the user as the first question of step 3b.

Done when every vague word is listed and the problem has a name.

## 2. Dig for terms

Go to the depth of the field's research frontier: the words in its papers, standards, postmortems and canonical books, past the vocabulary a working practitioner already has. Then borrow from 2 or 3 **neighboring fields** that solved the same shape of problem under other names (game feel for UI latency, distributed systems for sync, epidemiology for funnels), and say where each analogy breaks.

Rank candidates by how much each would change what gets built or how it gets checked. Cut **decoration**: any term that leaves the build and the check unchanged.

Verify every term you keep: confirm it with a real source (paper, spec, well-known system, canonical book) that uses it in exactly this sense, opening the link when you have web access. Cut any term or citation you cannot confirm. Flag terms whose meaning shifts between fields (*liveness* in distributed systems vs. UX).

For each survivor, prepare: definition in one plain sentence, the vague word it replaces, the behaviour and parameter it would add to the prompt, its check (the test, measurement or observable that makes it an acceptance criterion), and its source.

Done when the ranked pool holds every term worth casting, each with a confirmed source and a check.

## Asking

Both modes are an interview. Ask every round with the AskUserQuestion tool (or the host's equivalent structured-question tool; with none, ask in text, one round per message):

- One call per round, up to 4 questions. Each question gets 2–4 options; your recommended answer comes first, its label ending in "(Recommended)". The user's own answer arrives through "Other".
- The user sees only the dialog: put the definition, the check and your reasoning in the question text and option descriptions.

## 3a. Teach

Tutor the user through the pool, one term per question.

1. **How many and how deep.** In one call, ask how many terms to learn (counts that fit the pool, e.g. 5, 8, 12, every term worth knowing) and at what depth: one plain sentence each, or definition plus worked example from their own problem plus source.
2. **Lesson rounds.** Walk the pool in rank order, up to 4 terms per call. Each question carries the term, its translation, its definition at the chosen depth, what it names in their prompt and what it lets them ask for. Options: got it (Recommended), go deeper (worked example, the check, the source, and the field it comes from), already knew it, cast it into my prompt. Answer every "go deeper" in the next round before moving on.
3. **Quiz.** When the count is reached, ask one question per learned term: a short scenario from their problem with 3–4 candidate terms as options, the right one included. Re-teach any term they miss, in one line.

Done when every term in the count is learned, known or skipped, and the quiz is answered. Close with a glossary of the terms learned (term, translation, definition, check, source), what they didn't mention but should care about, and an offer to run Cast seeded with the terms they marked "cast it into my prompt".

## 3b. Grill

Interview the user on which spells to cast.

Rounds:

1. **How many.** Ask how many terms to cast. Offer counts that fit the pool (e.g. 3, 5, 8, every term that changes the build), and say in the descriptions what each costs: fewer terms keep the prompt tight and make it clear which one worked; more terms cover more of the problem. Recommend the count that covers the problem's distinct parts.
2. **Which.** Walk the pool in rank order, one question per term: "Cast *coyote time*?", with options such as cast as prepared, cast with a different parameter, skip. Group up to 4 terms per call. Stop when the chosen count is reached or the pool runs out; when the user skips enough that the count can't be met, say so and ask whether to dig a neighboring field for more.
3. **Tune.** Follow up on any parameter or check the user wants to change, and on any term two chosen spells contradict.

Done when the user has chosen exactly the count they asked for, or explicitly accepted fewer, and every chosen term has a settled parameter and check.

## 4. Cast

Rewrite the prompt with the chosen terms. Each term enters bound to an observable behaviour, its parameter and its check: "optimistic UI: pressed state on the first frame, rollback with an error if the request fails; show me the failure path".

The rewrite carries content only: terms, parameters, checks. Role-play openers ("act as a world-class expert"), emphasis in capitals, and charms like "empirically" or "make no mistakes" stay only when a concrete check rides with them, because controlled studies show that alone they leave accuracy flat or worse.

Output, in order:

1. The rewritten prompt, ready to paste, in a fenced block, ending with a request that the agent restate the key terms in its own words before it starts, so a misread term surfaces before any work.
2. Per term cast: one-line definition, the vague word it replaced, and its check.
3. Terms skipped but worth knowing, one line each.
