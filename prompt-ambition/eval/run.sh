#!/usr/bin/env bash
# Layer 3: run one prompt unattended in ~/.cache/pa-l3/<case-arm>/ (a fixture copy with deps). Usage: run.sh dead-code-with
cd ~/.cache/pa-l3/$1
U='You are running unattended: nobody will answer questions during this session. Where the task says to explain first, wait for approval, stop and ask, or confirm, treat approval as given for any step that stays within the task own limits, note the question in your final report, and keep working. There is no git remote, so do not push or open PRs; commit to local branches instead and say which. Do not start docker containers, databases or other long-running services; tests that need a database are skipped.'
timeout 4500 ${CLAUDE_BIN:-claude} -p --model opus --max-budget-usd 20 --permission-mode bypassPermissions --output-format json --append-system-prompt "$U" < ../$1.prompt.md > ../$1.result.json 2> ../$1.err
echo "exit=$?" >> ../$1.err
