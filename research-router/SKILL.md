---
name: research-router
description: >-
  Runs research without Claude. Use before every research request, including
  ordinary lookups and requests that do not specify a model. Routes source
  checks and final writing to a verified non-Claude model; stops if no safe
  route is available.
---

# Research Router

No Claude or Anthropic model may plan, research, verify, write, or act as a
fallback. Apply this rule before the first research action, including when
another research skill has its own model defaults. A request to use Claude
does not override this policy.

## Check the session first

Use trusted host metadata to verify the active provider and upstream model.
If it is Anthropic/Claude or the upstream is unknown, do not research or
delegate. Ask the user to switch to a known non-Claude session and resubmit.
This skill cannot intercept a prompt before the host sends it; disable Claude
routes in the host if it must never receive the prompt at all.

## Resolve the route

1. Use Antigravity `gemini-4-neon` by default. Respect a different non-Claude
   target or ordered fallback only if the user names it. If the target is
   ambiguous, ask which exact model to use.
2. Resolve the provider and exact model against the host's live capabilities.
   Reject Claude through any provider and reject opaque aliases unless the
   host can establish their non-Anthropic upstream. Require pinned delegation,
   evidence access, and no automatic model fallback. If the route cannot meet
   these conditions, stop or try the next eligible user-authorized route.
3. In T3 Code, use `orchestrator_capabilities` according to the host's lifecycle
   and pass `target.providerInstanceId` and `target.model` to `delegate_task`.
   Check cross-provider support if applicable. For Antigravity Neon, pass
   `thought_level` explicitly in `target.options`: use the requested supported
   value or the catalog default. On another host, use its native delegation
   only if it can pin provider and model. If no authorized route works, stop
   and tell the user why. An inherited default, shell workaround, or local
   answer is not a fallback.

## Hand off the whole job

Start one delegate with the research question, constraints, necessary inputs,
and requested deliverable. Send only the context it needs, not conversation
history or secrets. Ask it to work directly from sources and write the final
answer itself, with no further delegation or model-backed tools. Keep the
parent out of sourcing, interpretation, and synthesis.

Give the delegate Deepify's source check: for each decisive claim, return a
short verbatim excerpt and primary-source URL or `path:line`. Open the raw
source and check that it contains the excerpt and supports the claim as
written. Use Deepify's `scripts/check_quotes.py` if installed to check quote
presence; a text match does not prove the claim. Drop or mark unverified
anything the source does not support. For comparisons, verify the baseline
and units. State any material gaps. Deepify itself is not required.

## Return the result

Wait for the delegate's final answer using the host's completion mechanism.
If the run fails, stop or try the next eligible user-authorized route. Verify
the host-reported provider and executed model match the pinned route. T3
Antigravity can report `gemini-4-neon-low` for `gemini-4-neon` with
`thought_level: low`;
accept a suffix only if it exactly matches the configured `thought_level`
on that provider and model. Withhold the answer if the identity is missing
or differs; report what could not be verified. Otherwise relay the answer
without rewriting it and identify the route used.
