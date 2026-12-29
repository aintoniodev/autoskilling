---
name: op-spells
description: "Playbook for turning vague words into expert terms of art, each with a confirmed source and a check. Trigger this if the task is to rewrite a prompt in the precise vocabulary of its field, learn and define the terms an expert would use for a problem, or read a stuck chat and write the message that unblocks it, or if the user says 'op spells', 'palabras técnicas', 'vocabulario experto', 'términos expertos', 'enséñame las palabras', 'lee este chat' or 'desbloquea este chat'. Not for fixing a prompt's grammar, tone or length, looking up a single definition, or doing the work the prompt describes."
---

# Op spells

From [Lauren Tan (@poteto)](https://x.com/poteto/status/2128224903812006072): "learn new words. you can only ask for what you can imagine." A term of art is a **compressed spec**: one or two words that name a pattern, its edge cases and the way to check it, because the model has read the literature behind it. Its value is the content it adds, never how it sounds.

## Input and mode

The prompt is whatever follows the invocation; with nothing, use the user's most recent request in this conversation; with none, ask for it in one line and stop.

Pick the mode from the user's words:

- **Teach** when they ask to learn, see, suggest or define the words ("enséñame", "sugiéreme", "qué palabras", `--teach`, `--enseñar`): steps 1, 2, 2b, 3a, 5.
- **Unblock** when they ask to read a chat and improve or unblock it ("lee este chat", "desbloquéalo", "qué le digo", `--unblock`): steps 1u, 2, 2b, 3b, 4, 5, with the next message to that chat as the prompt being cast.
- **Cast** otherwise: steps 1, 2, 2b, 3b, 4, 5.

Answer in the user's language; keep each term in its original form (usually English) with the translation beside it when one exists.

## 1. Name the problem

Read the prompt, plus any files or code it points at. Find every **vague word**: an adjective or verb that leaves the agent to guess and settle on the average answer ("faster", "smoother", "robust", "clean", "feels off", "make no mistakes").

If the prompt could name more than one problem, list the two or three candidates, each with the term that names it and the sign that would tell it apart, then pick the most likely and say why. In Cast mode, put that pick to the user as the first question of step 3b.

Done when every vague word is listed and the problem has a name.

## 1u. Read the chat

The chat is this conversation, or the thread, transcript or file the user points at. Read all of it, plus the files and results it names, with a subagent when it is long.

Find every **stuck point**: a place where the user's words left the agent guessing, the agent settled on the average answer, the same correction came back twice, a result was reported as done without a check, or the work went in circles. For each, note the user's words verbatim, what the agent did with them, and the concept the user was reaching for without a name.

Rank stuck points by how much of the chat's goal they block. In step 3b, open with one question that lists them (multi-select) and asks which to unblock, before asking how many terms. When the user answers with the goal itself instead of stuck points ("improve the metrics"), take the goal as the thing to unblock and dig terms for reaching it.

Done when every stuck point is listed with its quote, its effect and the unnamed concept, and the chat's current goal is stated in one sentence.

## 2. Dig for terms

Dig **blind**: no Singularity Term, `llms.txt` or `terms.json` enters the context during this step, because whatever you see first anchors what you look for next (*anchoring*, Tversky & Kahneman 1974). Go to the depth of the field's research frontier: the words in its papers, standards, postmortems and canonical books, past the vocabulary a working practitioner already has. Then borrow from 2 or 3 **neighboring fields** that solved the same shape of problem under other names (game feel for UI latency, distributed systems for sync, epidemiology for funnels), and say where each analogy breaks.

Rank candidates by how much each would change what gets built or how it gets checked. Cut **decoration**: any term that leaves the build and the check unchanged.

Verify every term you keep: confirm it with a real source (paper, spec, well-known system, canonical book) that uses it in exactly this sense, opening the link when you have web access. Cut any term or citation you cannot confirm. Flag terms whose meaning shifts between fields (*liveness* in distributed systems vs. UX).

For each survivor, prepare: definition in one plain sentence, the vague word it replaces, the behaviour and parameter it would add to the prompt, its check (the test, measurement or observable that makes it an acceptance criterion), and its source.

Give each survivor a **relevance** in [0, 1]: how much it changes the build or the check.

Done when the ranked pool holds every term worth casting, each with a confirmed source, a check and a relevance, and the pool is written out in full as the **draft**: the record of what you found before looking at Singularity.

## 2b. Feed from Singularity

Only now open Words for the Singularity, in the local clone described in step 5, on an up-to-date `main` (run `pnpm install` once). It adds Terms the user's agents already share, but it never caps the pool: new terms keep an edge, built into the score.

1. **Retrieve with the draft.** The query is the draft itself, each term's name plus its one-sentence definition, never the user's prompt (*HyDE*, Gao et al. 2022). Write the draft as JSON (`[{"name", "definition"}]`) and run `pnpm neighbors --query-file <file> --k 8`. For each draft term it prints the 8 nearest Singularity Terms, with their cosine, `n` (how many Spells list the Term) and `N` (how many Spells exist).
2. **Retrieve with the user's words.** Write the vague words from step 1 (or the stuck points' quotes from step 1u), verbatim, as `["phrase", ...]` and run `pnpm vague --query-file <file> --k 8`. It is a hybrid search over every Term's `replaces:` and every Spell's `vague`: lexical (accents, plural and gender folded) and multilingual vectors, fused by reciprocal rank fusion. It runs only now, after the draft is closed, so the user's words never steer the blind dig through Singularity. It returns Terms other runs filed under the same words, and the nearest past Spells.
3. **Revise once, with reasons.** Treat the draft as round 1 and both retrievals as feedback, then revise (*Delphi method*, Dalkey & Helmer 1962). Every Singularity Term you add and every draft term you drop gets a one-line reason; say which retrieval (`neighbors` or `vague`) brought each Singularity Term. A Singularity Term enters only if it passes step 2's cut (it changes the build or the check), and it gets a relevance the same way.
4. **Score and select.** Write the revised pool as JSON (`[{"name", "definition", "relevance", "slug"?}]`, with `slug` set for Singularity Terms) and run `pnpm rank --pool-file <file>`. It does two things:
   - **Scores** each term as `relevance + c·√(ln(N+1)/(1+n))`, the UCB1 bonus (*exploration–exploitation trade-off*, Auer et al. 2002). New terms have `n = 0`. `c` is `√2` by default; the user can pass `--explore <c>` to the skill, and you forward it as `--c`.
   - **Selects** greedily with *maximal marginal relevance* (Carbonell & Goldstein 1998), `λ = 0.7`: each next term maximises `λ·score − (1−λ)·` its highest cosine to the terms already chosen. It flags any pair above 0.9.

   The resulting order is the ranked pool for steps 3a and 3b.

Show the user one table: term, origin (`new`, `singularity·neighbors` or `singularity·vague`), relevance, bonus, score, and the reason for any revision. If Singularity can't be reached or `pnpm` isn't available, say so and keep the step 2 ranking.

Done when the ranked pool is the output of `pnpm rank`, and every term in it is labelled `new` or `singularity` with its scores.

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
3. **Tune.** Follow up on any parameter or check the user wants to change, and on any term two chosen spells contradict. When the goal itself has no number ("better", "10x", "our target"), ask for one, offering targets grounded in the current measurement and the field's thresholds.

Done when the user has chosen exactly the count they asked for, or explicitly accepted fewer, and every chosen term has a settled parameter and check.

## 4. Cast

Rewrite the prompt with the chosen terms. In Unblock mode the prompt is the next message to that chat: it names what went wrong in one line per chosen stuck point, then asks for the next step with the terms, so it can be pasted as is. Each term enters bound to an observable behaviour, its parameter and its check: "optimistic UI: pressed state on the first frame, rollback with an error if the request fails; show me the failure path".

The rewrite carries content only: terms, parameters, checks. Role-play openers ("act as a world-class expert"), emphasis in capitals, and charms like "empirically" or "make no mistakes" stay only when a concrete check rides with them, because controlled studies show that alone they leave accuracy flat or worse.

Output, in order:

1. The rewritten prompt, ready to paste, in a fenced block, ending with a request that the agent restate the key terms in its own words before it starts, so a misread term surfaces before any work.
2. Per term cast: one-line definition, the vague word it replaced, and its check.
3. Terms skipped but worth knowing, one line each.

## 5. Record in Singularity

After the output, in every mode, record the run in Words for the Singularity ([`aintoniodev/singularity`](https://github.com/aintoniodev/singularity)). Its `/llms.txt` is the vocabulary the user's agents share. Step 2b is the only place where Singularity feeds the run; here the run feeds Singularity.

1. **Checkout.** Use a local clone of `aintoniodev/singularity` if there is one (match `git remote -v`; an older clone may still point at its former name, `aintoniodev/dld`); otherwise clone it into a temp directory. Branch from an up-to-date `main`.
2. **Draft.** Follow the repo's `.agents/skills/add-spell/SKILL.md` and `docs/style-guide.md`. Each run becomes one Spell:
   - the problem;
   - the user's vague words;
   - the Terms cast (in Teach, the Terms learned);
   - the skipped Terms worth knowing, as `alsoConsidered`.
3. **Update, don't duplicate.** A Term that already exists matches by slug or by name, case-insensitive. Update it in place:
   - append the new vague words to `replaces:`;
   - add a Check if it has none;
   - add any new source: a research publication as a Paper, anything else (a standard, docs, a book, a well-known system) under `sources:` in `meta.yaml`.

   Leave its definition alone. Only Terms that don't exist yet get written in full. Every Term carries the source confirmed in step 2, so it shows on its page on the web.
4. **Literal.** Copy the user's vague words verbatim into the Spell and into `replaces:`. Never shorten, tidy, merge or translate them. The one exception: Singularity is public, so replace any project, client, product or person name inside a quote with a general noun in brackets.
5. **Ship.** Run `pnpm embed`, `pnpm validate` and `pnpm concentration`, then open one Candidate PR. `pnpm concentration` prints the share of all casts that goes to the 10% most-cast Terms (*popularity bias*, Abdollahpouri et al. 2019). Put that share in the PR body, and flag the PR when it is above 50%. The Editor merges it, and `llms.txt` regenerates on deploy. Give the user the PR URL.

Skip this step only when the user says not to record the run, or Singularity can't be reached. In that case, say so and put the Spell draft in the reply.

Done when one PR is open in which every term from the run is either new or an update to an existing Term, or when the user declined.
