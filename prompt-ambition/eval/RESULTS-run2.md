# Run 2 (2026-12-12): fixed skill, plus two held-out cases

Same command as run 1 with `--max-cost-usd 80 --json run2.json`. Cost $45.55, 52 runs, none partial.

| case | with | w/out | Δ |
|---|---|---|---|
| agent-docs | 79 | 58 | +21 |
| credit-tests | 96 | 67 | +29 |
| dead-code | 100 | 67 | +33 |
| discover-latency | 92 | 79 | +12 |
| first-idea | 92 | 71 | +21 |
| ideas-quality | 92 | 83 | +8 |
| script-cost | 88 | 58 | +29 |
| slow-checks | 96 | 71 | +25 |
| web-load | 100 | 75 | +25 |
| worker-robust | 100 | 58 | +42 |
| **export-slow** (held-out) | 92 | 67 | +25 |
| **type-ignores** (held-out) | 100 | 75 | +25 |
| copy-fix (negative control) | 75 | 75 | 0 |

- Mean Δ, 10 tuned cases: **+24.5** (run 1: +18.3). Held-out: +25, +25. All 12 ambition cases: +24.7.
- Ambition criterion with the skill, 10 tuned cases: **14/20, unchanged from run 1**. Held-out 3/4. Control 0/24.
- Grader pass rates with / without (24 runs each): number 24/14, command 24/21, until 20/4, ambition 17/0, verifiable 24/23, grounded 24/21, usable 24/24.
- Skill fired 26/26 (run 1: 20/22). Median PROMPT.md 4,874 chars with, 3,812 without.

## Reading against the amendment

The run-2 rule asked for a rise in the ambition pass rate on the tuned cases and no drop in mean Δ beyond 5 pts. Δ rose 6 pts but the pass rate stayed at 14/20, so **run 2 is not promoted by its own rule**. The fix did what it targeted at the trigger (skill fired every time) and at "until" wording (20/24 vs 15/20), not at the judge's ambition criterion. Part of the Δ rise is the control scoring lower than in run 1 (worker-robust 79 → 58, script-cost 79 → 58) with k = 2, so treat run-to-run Δ moves under ~6 pts as noise.

## Layer 2b: cross-vendor blind pairwise (run-1 prompts)

GPT-6 Luna (Codex, high effort) judged 20 matchups (10 cases × 2 runs), each shown twice with A/B swapped and labels hidden. Rubric: outcome ambition without scope inflation, verifiability, safety/usability, concision.

- **With the skill 8, without 12, ties 0.** No order flips: every matchup got the same verdict in both orders.
- Wins for the skill: agent-docs ×2, slow-checks ×2, ideas-quality, script-cost, web-load, worker-robust. Losses: dead-code ×2, credit-tests ×2, discover-latency ×2, first-idea ×2, and one each of ideas-quality, script-cost, web-load, worker-robust.
- Length: the with-prompt is longer in 36/40 pairs; the judge picked the longer one in 20/40, so no verbosity bias either way.
- Its stated reasons on losses repeat one objection: a fixed target (−50 %, 2×, zero) set **before** a measured baseline reads as arbitrary, and adding tooling (vulture/knip, mutation testing) widens the task. On wins: the skill turned a vague ask into a number and an invariant.

The two judges disagree. Sonnet with a per-criterion rubric rewards the target; GPT pairwise treats an unmeasured target as risk. Layer 3 runs the prompts to settle it on outcomes.
