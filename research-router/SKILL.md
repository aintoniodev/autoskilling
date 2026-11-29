---
name: research-router
description: >-
  Routes an entire research task to a user-selected model, including source
  checks and final writing. Use when the user invokes research-router or
  asks to run research on a particular model or without a particular model,
  such as "investiga esto con Neon, sin Claude". Leave ordinary research
  requests alone.
---

# Research Router

The current session routes and relays. The selected delegate researches,
checks the evidence, and writes the answer. Apply the route before any
research, even if the question is a one-source lookup.

## Resolve the route

1. Read the target and exclusions from the request. Honor an ordered fallback
   only when the user explicitly authorizes it. If there is no target, or a
   nickname matches multiple usable targets, ask which exact model to use.
2. Resolve provider and model against the host's live capabilities. A usable
   route is a provider that can accept a delegate with the exact selected model,
   can access the required evidence, and is not excluded. Check the model as
   well as the provider: `sin Claude` excludes Claude models through any
   provider. Accept a nickname only if it uniquely identifies a catalog entry.
3. In T3 Code, use `orchestrator_capabilities` according to the host's lifecycle
   and pass `target.providerInstanceId` and `target.model` to `delegate_task`.
   Check cross-provider support if applicable. For Antigravity Neon, pass
   `thought_level` explicitly in `target.options`: use the requested supported
   value or the catalog default. On another host, use its native delegation
   only if it can pin provider and model. If no authorized route works, stop
   and tell the user why. An inherited default, shell workaround, or answer
   from the current session is not a fallback.

## Hand off the whole job

Start one delegate with the research question, constraints, necessary inputs,
and requested deliverable. Send only the context it needs, not conversation
history or secrets. Ask it to write the final answer itself, with no further
delegation or external model calls. Keep the parent out of sourcing,
interpretation, and synthesis.

Give the delegate Deepify's source check: for each decisive claim, return a
short verbatim excerpt and primary-source URL or `path:line`. Open the raw
source and check that it contains the excerpt and supports the claim as
written. Use Deepify's `scripts/check_quotes.py` if installed to check quote
presence; a text match does not prove the claim. Drop or mark unverified
anything the source does not support. For comparisons, verify the baseline
and units. State any material gaps. Deepify itself is not required.

## Return the result

Wait for the delegate's final answer using the host's completion mechanism.
If the run fails, stop or try the next user-authorized route. Compare the
host-reported execution identity with the selected route. T3 Antigravity can
report `gemini-4-neon-low` for `gemini-4-neon` with `thought_level: low`;
accept a suffix only if it exactly matches the configured `thought_level`
on that provider and model. Withhold the answer and report any other
mismatch. If the host reports no executed identity, label the route as
configured, not independently verified. Relay the answer without rewriting
it and identify the route used.

This is a per-request routing workflow, not a host-level block. It cannot
change the active model or stop it from seeing the initial request. To keep
even the initial request away from a model, start on a different one.
