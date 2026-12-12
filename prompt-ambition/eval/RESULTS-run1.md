# Run 1 (2026-12-12): prompt-ambition vs no plugin

Command: `TMPDIR=$HOME/.cache/pa-tmp claude plugin eval .. --model opus --judge-model sonnet --scaffold --allow-tools Write --trust-plugin --no-publish --threshold 0 -j 4 --max-cost-usd 70 --keep-temp --json run1.json`. Cost $41.08. Prompts extracted to `prompts-run1/` with `analyze.py`.

| case | with | w/out | Δ |
|---|---|---|---|
| agent-docs | 88 | 67 | +21 |
| credit-tests | 100 | 58 | +42 |
| dead-code | 83 | 75 | +8 |
| discover-latency | 92 | 75 | +17 |
| first-idea | 100 | 71 | +29 |
| ideas-quality | 100 | 79 | +21 |
| script-cost | 92 | 79 | +12 |
| slow-checks | 79 | 75 | +4 |
| web-load | 88 | 79 | +8 |
| worker-robust | 100 | 79 | +21 |
| copy-fix (negative control) | 75 | 75 | 0 |

Mean Δ on ambition cases: **+18.3 pts**. Preregistered rule met (≥ +15, no case below −10, negative control not worse): **promote**.

Per grader, ambition cases (with / without, of 20 runs): ambition 14 / 0; until 15 / 7; verifiable 20 / 16; grounded 19 / 20; usable 20 / 20; number 20 / 19; command 20 / 19. The effect is almost all in the ambition criterion.

Other preregistered reports: PROMPT.md median 5,014 chars with vs 4,032 without (+24%). Skill fired 19/20 in ambition cases and 1/2 in the negative control, which stayed proportionate in both arms.

Read by hand: credit-tests, slow-checks (both arms, run 1), script-cost with-2. Judge verdicts matched my reading. The control prompts are well grounded and respect AGENTS.md; they just set no target. The skill's prompts set one (mutation score ≥ 95%, `make check` to half) and also respected AGENTS.md.

Weaknesses for the next version:
- 5 of 6 ambition failures with the skill loaded hedged the number (script-cost with-2: "−25 % mínimo; si ves −50 %, explóralo"). The skill should forbid a soft floor plus optional stretch: one figure, not relaxed ([L24], Hillclimb "Don't relax the predicate").
- agent-docs run 2 did not fire the skill ("ordénalo un poco" did not match the description).
- slow-checks with-1 judged ungrounded (2 of 3 votes).

Grader notes: number, command, written and usable are saturated in both arms and do not discriminate; `01-short` (≤ 1,500 chars) fails both arms on the negative control and is too tight. The judge is Claude (sonnet); a cross-vendor pairwise judge and layer 3 (running the prompts and measuring what agents achieve) are still to do.
