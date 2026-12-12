# Preregistration: prompt-ambition, layers 1 and 2

Frozen 2026-12-12 before the first full run. Change it only with a dated note below.

- **Variant:** the `prompt-ambition` skill loaded (plugin arm) vs no plugin (control arm, `--ablation with-without`), identical `(case, model)` cells.
- **Candidate model:** opus. **Judge:** sonnet (`--judge-model sonnet`), a different model from the candidate; a cross-vendor pairwise judge is layer 2b, not this run.
- **Fixture:** Zalto at be1cf75 (origin/main 2026-12-12), copied fresh per run, without `.claude/`, `.artifacts/`, `pr-evidence/`, `promo/`. Contains no playbook or skill text.
- **Cases:** 10 tame asks (`ambition` tag) + 1 negative control (`copy-fix`). Organic Spanish request; the agent writes PROMPT.md and may only Read, Glob, Grep, Skill, Write.
- **Runs:** k = 2 per arm per case.
- **Graders (ambition cases):** file written; regex for a number or universal scope; regex for a runnable command in backticks; regex for "until"; LLM ×2 weight each for ambition, verifiability, grounding (against the trace), usability. `Skill` call is an unscored indicator.
- **Graders (negative control):** file written; ≤1500 chars; LLM proportionality.
- **Exclusions:** none; errored or timed-out runs count as scored (intention to treat).
- **Promote the skill as is if:** mean Δ on `ambition` cases ≥ +15 pts, no `ambition` case with Δ < −10, and the negative control's with-arm score ≥ its control score.
- **Also report:** PROMPT.md length per arm (verbosity bias), grounding score per arm (invented numbers), skill-fired rate.
- **Reading:** read every PROMPT.md of at least 3 cases in both arms before concluding; disagreement with the judge goes in the report.

## Amendment 2026-12-12, run 2

- **Variant change:** Number step forbids a soft floor plus optional stretch and cites "Don't relax the predicate" [L24]; the description triggers on any brief for a coding agent, however modest. Nothing else changed.
- **Held-out:** two new cases (`export-slow`, `type-ignores`, tag `heldout`) written after run 1, reported apart from the 10 tuned-on cases.
- **Same graders, models, k and fixture.** Promote run 2 over run 1 if the ambition-criterion pass rate with the skill rises and the mean Δ on the 10 cases does not drop by more than 5 pts.
