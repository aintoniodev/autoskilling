# Layer 3 (2026-12-12): run the prompts, measure the code

Two cases from run 1 whose outcome needs no services: `dead-code` and `web-load`. For each, the run-1 prompt `with-1` and `without-1` went to `claude -p --model opus --max-budget-usd 20` in its own copy of the fixture (git repo with no remote, deps installed, 75-minute timeout), with one appended system prompt for both arms: unattended, treat "wait for my OK" as given within the prompt's own limits, commit locally, start no services. k = 1 per arm, so these are two worked examples, not a rate.

Checks ran afterwards on each arm's final tree and on `main`: ruff, import contracts, pyright, `pytest -m "not integration and not perf"`, and typecheck + tests per frontend, web lint. On `main` pytest gives 3,667 passed and 22 errors (Postgres-only tests not marked `integration`), and the web suite fails 35 of 1,135 tests on 5-second timeouts because the host was loaded; arms are read against that.

## dead-code

| | with skill | without |
|---|---|---|
| Net lines removed (excluding new tooling and lockfiles) | **859** | 258 |
| Dependencies removed | 2 Python, 4 web | 0 |
| Leaves a gate behind | `make dead` (vulture + knip, per-area count, whitelist with reasons) | no |
| ruff, imports, pyright, pytest, extension, web lint | same as `main` | same as `main` |
| site `astro check` | **fails**: adding `knip` to `site/` makes astro think `@astrojs/check` is missing (reverting only that dependency fixes it) | passes |
| Shape | tool branch + 9 per-area branches + a merge branch | one branch, 15 commits |

The skill prompt got 3.3× the deletion and a lasting measure, and broke one frontend check through the very tool it asked to add. Its own report says the honest part: 650 lines of ~380,000 changed, and the big remaining block is two slices no use case covers, which it listed instead of deleting.

## web-load

| | with skill | without |
|---|---|---|
| Initial JS, gzip (scripts + modulepreload in `index.html`) | **643 → 437 KB (−32 %)** | 643 → 643 KB |
| Initial files | 54 → 47 | 54 |
| Code changes | perf harness (`perf:load`, `perf:bundle`) + 3 levers: lazy PostHog, lazy language catalog, lazy video drawer; one lever measured and discarded | none: diagnosis only, as its prompt asked |
| web typecheck, lint | pass | pass |
| web tests | 32 failed (29 timeouts) vs 35 on `main` | 35 on `main` |
| Finished | no, hit the 75-minute timeout during a 5th lever (uncommitted, not counted) | yes, 5 minutes |

The skill prompt asked for 2× and reached −32 % of initial JS before the timeout; it did not reach its own target. The control prompt told the agent to stop after the diagnosis, and it did.

Measured with `measure_web.py` (vite build, gzip -9 of every script and modulepreload `index.html` references). LCP numbers the agent collected came from a host at load average ~20 and are not reported.
