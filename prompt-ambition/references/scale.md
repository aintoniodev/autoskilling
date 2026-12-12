# Scale

Play 6 plus escalation: parallel agents, runs of hours or days, orchestration, and what to do when a model taps out. Load it for the parallelism and escalation lines of a prompt, or to plan an overnight or multi-agent run. Read [brakes](brakes.md) with it: the same authors put a trust condition on all of this.

Keys resolve in [sources](sources.md). Every figure here is self-reported and comes from heavy token budgets and cloud agents. Lines marked (inference) are this file's synthesis.

## Play 6: parallelize, run for hours or days, orchestrate

**Rule.** More agents and more time, only where each agent can verify its own work.

### Evidence

- Lauren, 2026-08-19 [L11]: "i shipped 1000 PRs last month [...] i make heavy use of /goal, /loop, and /swarm inside of pstack to run my Full Autopilot playbook [...] everything runs on cloud agents, so my bots work 24/7".
- Lauren, 2026-08-13 [L12]: "they've allowed me to massively orchestrate swarms of agents, all with their own computer."
- Lauren, 2026-10-10 [L13]: "i have so many cursor Projects running in parallel (16 right now)".
- Lauren, 2026-11-01 [L14], on a side-project game: "started working on the game as a side project 4 days ago, landing ~1,150 PRs".
- Lauren, 2026-10-08 [L8]: "a single engineer with agents can do the work of tens if not hundreds of engineers".
- pstack orchestrate playbook [L26]: "dozens to hundreds of subagents, the human checking in twice a day".
- Theo, [T7] 42:52: "Multiple workflows and sub-agents should be running at all times to maximize parallelism."
- Theo, 2026-08-08 [T11]: "I have over 40 Claude agents/subagents running right now".
- Theo, 2026-05-20 [T10]: "We're not tokenmaxxing hard enough."
- Theo, 2026-02-17 [T12], running three or more agents in parallel: "I am literally trying to hit the limits and still can't".
- Theo, [T6] 28:36: "When I went into these things excited to push the limits of what I could do and build, I came out with my own custom cloud."
- Theo, [T4]: the run that reached 86% "Ran for 12 hours".

### Wording (verbatim prompts)

- "Tell Codex to maintain your repos. Wake up every 5 minutes and direct work to threads." (Theo, [T6] 24:14, describing Pete's workflow as Theo tells it)
- "Multiple workflows and sub-agents should be running at all times to maximize parallelism." [T7] 42:52, usable as a line inside a goal prompt.
- Lauren's overnight template lives in pstack `docs/guide/07-overnight.md` [L25]; read the file for its text.

### Applying it

- The tools Lauren names for this are `/goal`, `/loop` and `/swarm` in pstack [L11]. Theo reads a goal prompt that opens "slash goal, iterate on TS Rust until two things are true." ([T1] 12:15, in [target-and-measure](target-and-measure.md)).
- Parallelism follows trust: "Trying to parallelize agents you don't trust yet is a huge waste of tokens and introduces more slop" [L17]. Add it to the prompt after the measure and invariant slots are filled, since those are what let an agent verify itself (inference joining [L17] with [T1] 5:48).
- A long run needs a check-in cadence; pstack names "the human checking in twice a day" [L26], and Theo reports a run that went "2+ days without me noticing" [T13].

## Escalation: when a model taps out

**Rule.** A ceiling reported by one model is that model's ceiling. Push it to bolder attempts, then give the same ask to another model.

### Evidence

- Theo, [T1] 10:31: "when one model fails to find the opportunities, another often can."
- Theo, [T4]: one model "tapped out at 8% improvement"; he "told it to be bolder and try crazier things" and the ceiling was 30%; another model, given the ask, came back with "an 86% improvement". (The playbook records the 30% without saying which model; reading it as the first model pushed harder is an inference.)
- Theo, [T3] 20:44: against a strict 50% deletion goal, "Astra tapped out under 10%, Neon got all the way to 35%".
- Lauren, pstack hillclimb [L24] step 6: on a stall, "pivot category, combine near-misses, re-read the source, or try something more radical before concluding the hill is climbed."

### Applying it

- Escalation order (inference from [T4]): a bolder ask first, then another model with the original ask, optionally handing it the earlier attempt to use or discard [T1] 14:56.
- Keep the number fixed while escalating (the playbook's own checklist rule; in [T4] and [T3] Theo kept the 50% goal across models).
- Model names in these quotes come from automatic captions and tweets; treat which model won as an anecdote about those runs.

## Gaps

- No source gives a cost per run alongside these results, apart from the title of [T7] ("You can rewrite typescript in rust for $420k").
- Nothing here is sized for a solo founder's budget; the sources describe their authors' setups.
