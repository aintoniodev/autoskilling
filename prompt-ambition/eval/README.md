# prompt-ambition eval

Does the skill make Claude write prompts that get more done? Three layers, all on one pinned snapshot of a real repo (Zalto, a Python + React SaaS, commit be1cf75). The repo is private, so `make_fixture.sh` only works where it is checked out; point it at another repo and rewrite the asks in `build_suite.py` to reuse the rest.

1. **Prompt quality, with vs without the skill.** `claude plugin eval` (Claude Code 2.1.334) runs 12 tame asks ("limpia un poco", "optimízala un poco") plus a negative control. Opus writes PROMPT.md with only Read, Glob, Grep, Skill and Write; Sonnet grades it. k = 2 per arm. Preregistered in [PREREG.md](PREREG.md); results in [RESULTS-run1.md](RESULTS-run1.md) and [RESULTS-run2.md](RESULTS-run2.md).
2. **Cross-vendor blind pairwise judge.** GPT judges with/without prompt pairs, labels hidden, each pair twice with A/B swapped. In [RESULTS-run2.md](RESULTS-run2.md).
3. **Outcome.** Opus runs a with and a without prompt unattended in a copy of the repo; the code is measured and checked. [RESULTS-layer3.md](RESULTS-layer3.md).

## Run

```bash
./make_fixture.sh                       # snapshot to ~/.cache/pa-fixtures/
python3 -I build_suite.py               # throwaway plugin + 13 cases in ~/.cache/pa-suite/
cd ~/.cache/pa-suite/evals
TMPDIR=$HOME/.cache/pa-tmp claude plugin eval .. --model opus --judge-model sonnet --scaffold \
  --allow-tools Write --trust-plugin --no-publish --threshold 0 -j 4 --max-cost-usd 80 --keep-temp --json run.json
# unseal the kept dirs (chmod 700 <dir> <dir>/sealed), then:
python3 -I /path/to/eval/analyze.py run.json prompts   # per-case Δ, lengths, grounding; extracts every PROMPT.md
```

`--keep-temp` with `TMPDIR` on disk is needed: the results JSON does not keep PROMPT.md, only the run's trace does. Layer 3 uses `run.sh`, `checks.sh` and `measure_web.py` against copies in `~/.cache/pa-l3/`.

## Headline

| | with skill | without |
|---|---|---|
| Sonnet rubric, mean score Δ (run 2, 12 cases) | +24.7 pts | |
| "Ambitious target" criterion | 17/24 | 0/24 |
| GPT blind pairwise (run-1 prompts, 20 matchups) | 8 | 12 |
| dead-code, net lines removed | 859 (one frontend check broken) | 258 |
| web-load, initial JS gzip | −32 % | 0 (diagnosis only) |

The two judges disagree: GPT reads a target set before a measured baseline as arbitrary and prefers the cautious prompt. On code, the skill prompts moved more, and one of them broke something the cautious one did not.
