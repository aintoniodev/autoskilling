# deepify-experimental

Same as [deepify](../deepify/), except for the worker briefs: how tracks are
assigned, what a worker does first, and how gaps are reported. The briefs
were tuned by a hillclimb loop (GPT-6.2 Astra xhigh proposing one change per
round, scored on DeepResearch Bench II). It stays experimental because the
gain on unseen tasks is inside the noise.

## Results (DeepResearch Bench II, each answer set scored twice)

| | dev tasks (seen by the optimizer) | 3 held-out tasks | cost per task |
|---|---|---|---|
| original method | n/a | 63.6 | 0.80M tokens |
| deepify (v2) | 55.7 | 60.2 | 0.26M tokens |
| deepify-experimental | 61.8 (replicated: 61.85) | 62.2 | 0.27M tokens |

- Most of the gain is in analysis (held out: 55 vs 41 for v2). Information
  recall stays at about 46, below the original method's 51.
- On held-out tasks it beats v2 on 2 of 3 tasks and the original method on
  1 of 3. Noise is about 5 points per task, so no difference is decisive.
- Three later rounds aimed at recall all scored lower and were reverted.
