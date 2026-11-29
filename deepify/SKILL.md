---
name: deepify
description: Research an idea or optimization to the best answer, with effort sized to the question. One lead plans, delegates and writes; cheaper workers search in parallel with capped budgets; every decisive claim carries a verbatim quote checked against the raw page or the code line; for measurable optimizations the code that computes the metric is audited first, critics attack the shortlist and the experiment plan, and pre-registered experiments and a tuning loop follow. Use for "deepify", "deep research", "investiga a fondo", "find the best way to", hard optimization or ideation problems where the first idea is rarely the best.
---

# Deepify

One lead, many workers. The lead (you, on the strongest model) plans, decides,
verifies and writes. Workers only search and extract; they never write the
final answer. Size the run to the question before starting anything.

Working folder: `research/<slug>/` in the repo, or the scratchpad outside a
repo. Write only the files of the stages you run.

## 0. Triage (always, before any delegate)

Classify the question and tell the user the tier and what it will start:

- **T1 lookup** (one fact, one definition, one current version): no
  delegates. Answer yourself with at most 10 tool calls. Fetch the one
  decisive primary source and quote it. Escalate to T2 only if no primary
  source is found within the cap, or two primary sources disagree on the
  asked fact. Minor disagreement elsewhere is not a reason to escalate.
- **T2 survey** (compare, explain, review the evidence; no number to
  optimize): stages 1, 2 and the report.
- **T3 optimization** (there is a baseline and a metric that can be
  measured here): all stages. If there is no metric, agree one with the
  user; if no test is feasible, run T2 and say the winner is untested.

Write `brief.md` for T2/T3: the question, the decision it informs, the
budget (tokens, time), and for T3 the metric, baseline, the smallest useful
gain, and constraints that must not get worse.

## Models

Lead, verifier and final writer: the strongest available model. Workers: a
cheaper model of the same family (for example Sonnet under an Opus lead).
Critics: the lead's model, or a different family if one is available and
cheap to reach; never mix models for generating the answer itself. Use the
model the user names. If one is unavailable, say so; do not substitute
silently. Start delegates with what the harness offers (T3 Code
`delegate_task`, Claude Code `Agent` with an explicit `model`, or a CLI in
read-only mode). Workers need web search.

## 1. Research (T2/T3)

Assign the requested subquestions to 3 to 5 distinct tracks with a time
frame and source scope. Start one worker per track in parallel. For T3
include mechanisms and first-principles limits on one track and failed
attempts and postmortems on another. Use older work where relevant.

**Instrument audit (T3, when local code computes the metric).** Add one more
track that reads code, not the web: follow the metric from input to number
and write `harness.md`, every point with `path:line`:

- what gets scored and what is silently skipped (input types, devices,
  fields, masks), and how many units each split really scores;
- what the writer, exporter or renderer changes by default (a "no change"
  candidate may not come out unchanged);
- the official splits, selectors and protocols by name, and what each
  candidate is fit on or indexed on, so leaks between splits show up;
- switches that are on in one path and off in another.

The lead checks the decisive points in the files before using them. Every
hypothesis and experiment must be possible on this harness as it is, or
include the change to the harness and its cost.

Workers have at most 12 search queries and 20 page fetches each
(10 fetches per critic). On web tracks, use an early fetch on an allowed
field overview, catalogue or key source's references. Map the cases and competing
explanations it identifies to the assigned subquestions. Follow leads to
the originals, prioritizing uncovered parts and cases that add a different
outcome or distinguish competing explanations. Extract the specific finding
and what it helps explain.

Every worker summarizes its reasoning in prose, then gives one record per
decisive claim.

```
claim | verbatim quote (<= 30 words, copied exactly) | URL or path:line | primary/secondary | date | confidence
```

End with "Gaps", naming uncovered parts and the best remaining source lead
for each, if known. Wait for all essential tracks. Use at most one targeted
follow-up worker for a gap that could change the answer.

Merge the records by subquestion into `findings.md`. For T3, turn them into
4 to 10 hypotheses: mechanism, evidence (records), known failures, expected gain,
cost to test, how to measure.

## 2. Verify citations (T2/T3, and the one source in T1)

Never trust a fetcher that summarizes pages. Put every decisive claim's
`URL<TAB>quote` in `quotes.tsv` and run the checker on raw pages:

```
python3 -I <this skill's dir>/scripts/check_quotes.py quotes.tsv
```

- NOT_FOUND: re-fetch once; if still missing, drop the claim or mark it
  unverified. Never keep a number whose quote was not found.
- FETCH_FAILED (paywall, JS page): keep only if a second source supports it;
  otherwise mark unverified.
- FOUND/CLOSE: start one fresh verifier (strong model, no access to your
  draft reasoning) with the claim and the quote only, asking whether the
  quote supports the claim as stated. Downgrade or fix claims it rejects.
  If it says the quote supports only part of the claim, cut the claim down
  to that part and mark the rest unverified; never keep the full claim.
- Claims of absence or comparison ("X reports no Y baseline", "at matched
  compute", "the only ...") are decisive claims too: quote the passage that
  shows it (for a comparison, the baseline and the budget unit) or mark the
  claim unverified.
- Claims about local code, data or logs carry `path:line`; the checker accepts
  local paths. The verifier opens that line and the code it calls, and
  answers whether the code does what the claim says on the path the
  experiment will use. A code claim without `path:line` is unverified.
- Quotes that critics bring in stage 3 go through the same check before
  they change a decision.

## 3. Critique

- **T2**: one reviewer in a fresh context, with up to 5 web searches, asked
  for the strongest evidence against the draft's main conclusions and for
  decisive considerations it missed. Apply what survives your check.
- **T3**: four critics in parallel, read-only, each with `brief.md` and
  `findings.md`, one fixed stance each, and up to 5 web searches to bring
  evidence that is not in the findings:
  1. Theorist: mechanisms, math, first principles.
  2. Empiricist: evidence quality, transfer, confounders.
  3. Engineer: feasibility, cost, operational risk, and whether the harness
     in `harness.md` can measure each hypothesis as proposed.
  4. Contrarian: the best case for dismissed ideas, plus at least one new
     hypothesis.
  Each ranks the hypotheses, names the smallest detail that breaks each,
  and the experiment that settles it. One round. Run a second round (fresh
  critics given the others' output) only if a disagreement would change
  which hypotheses get tested.

Write `debate.md` (T3): survivors (at most 3 go to experiments), killed with
reason, open disagreements. Keep the argument that survived, do not average.

## 4. Experiments (T3)

Before measuring, write in `experiments.md` for each survivor: the predicted
effect and a kill threshold. Hold out some representative inputs that you
will not use to choose or tune.

- Use the harness's own splits, selectors and protocols by name. If you
  change one, say why.
- Fix the scored set before any arm runs, the same for every arm. Count its
  units, and work out the smallest effect the design can detect and the
  smallest p-value it can reach. If the smallest useful gain is below that,
  change the design (more units, pairing) or call it a pilot.
- Give every margin and threshold as a number in the metric's units.
- Each arm changes one thing against its comparison. If it changes two (for
  example the information and the algorithm), add the arm that separates
  them.
- Check that no candidate was fit on, or indexed on, the inputs it is
  scored on.

**Experiment review (T3, always, before anything runs or is reported as the
plan).** Start two fresh critics, Empiricist and Engineer, with `brief.md`,
`harness.md` and the draft `experiments.md`, asked only to break each
experiment: can every arm be scored on the same set, is it confounded, is it
powered, are the margins numbers, is there a leak. Fix or drop what they
break.

When running:

- Same harness, inputs and machine for baseline and candidate. Record the
  command and raw numbers.
- If the pipeline is deterministic, run the baseline twice to confirm that
  the numbers are identical, then run each arm once. Noise is then the
  spread across scored units, so compare arms with a paired test over
  units. If the pipeline is not deterministic, alternate baseline and
  candidate and do at least 3 paired runs.
- A win must beat baseline by more than the measured run-to-run noise and
  by at least the smallest useful gain. If noise hides a useful gain, say
  "inconclusive", not "no effect". If nothing wins, stop and report it.

## 5. Loop (T3, on the winner)

One small change at a time; keep it only if it beats the best so far beyond
noise; log each in `loop.tsv` (iteration, change, metric, kept/reverted).
Stop after 10 changes, the budget, or 5 in a row with no kept change. Never
change the metric, harness or inputs. Confirm the final candidate once on the
held-out inputs; if it fails there, report the earlier best and do not retune
on the holdout.

## Report

Open with the answer in two sentences. Put each decisive claim's verbatim
quote and link inline. Separate published evidence, local measurement and
inference. For T3 give baseline vs final number with noise. End with
"Unresolved": conflicting sources, unverified claims, gaps left by budgets.
Write `report.md` for T2/T3 and link working files by absolute path.
