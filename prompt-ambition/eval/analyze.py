"""Summarizes a `claude plugin eval --json` result and extracts each run's PROMPT.md.

Usage: python3 -I analyze.py run1.json [outdir]
Writes <outdir>/<case>/<arm>-<n>.md and prints per-case scores, deltas, prompt
lengths (verbosity bias), grounding per arm, and the skill-fired rate.
"""

import json
import pathlib
import statistics
import sys


def runs_of(arm):
    if isinstance(arm, dict):
        return arm.get("runs") or []
    return arm or []


def prompt_md(trace_path: str) -> str:
    text = ""
    path = pathlib.Path(trace_path)
    if not path.exists():
        return ""
    for line in path.read_text().splitlines():
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        message = msg.get("message") if isinstance(msg, dict) else None
        content = message.get("content") if isinstance(message, dict) else []
        if not isinstance(content, list):
            continue
        for block in content:
            if isinstance(block, dict) and block.get("type") == "tool_use" and block.get("name") == "Write":
                args = block.get("input") or {}
                if str(args.get("file_path", "")).endswith("PROMPT.md"):
                    text = args.get("content", "")
    return text


def grader(run, prefix):
    for g in run.get("graders", []):
        if g.get("name", "").startswith(prefix):
            return g.get("passed")
    return None


def main() -> None:
    data = json.loads(pathlib.Path(sys.argv[1]).read_text())
    out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "prompts")
    rows, lengths, grounded, fired = [], {"with": [], "without": []}, {"with": [], "without": []}, []
    for case in data["cases"]:
        agg = case.get("aggregates", {})
        rows.append((case["name"], agg.get("score"), agg.get("scoreWithout"), agg.get("delta")))
        for arm_name, arm in case.get("arms", {}).items():
            for n, run in enumerate(runs_of(arm), 1):
                text = prompt_md(run.get("tracePath") or "")
                dest = out / case["name"] / f"{arm_name}-{n}.md"
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_text(text)
                lengths[arm_name].append(len(text))
                g = grader(run, "12-grounded")
                if g is not None:
                    grounded[arm_name].append(g)
                if arm_name == "with":
                    fired.append(bool(grader(run, "90-skill-fired")))
                if run.get("error"):
                    print(f"  error {case['name']} {arm_name}-{n}: {run['error']}")
    print(f"{'case':18} {'with':>6} {'w/out':>6} {'delta':>6}")
    for name, w, wo, d in rows:
        fmt = lambda x: "  -  " if x is None else f"{x * 100:5.0f}"
        print(f"{name:18} {fmt(w):>6} {fmt(wo):>6} {fmt(d):>6}")
    amb = [d for name, _, _, d in rows if name != "copy-fix" and d is not None]
    if amb:
        print(f"mean delta (ambition cases): {statistics.mean(amb) * 100:+.1f} pts")
    for arm in ("with", "without"):
        if lengths[arm]:
            print(f"PROMPT.md chars {arm}: median {statistics.median(lengths[arm]):.0f}")
        if grounded[arm]:
            print(f"grounded {arm}: {sum(grounded[arm])}/{len(grounded[arm])}")
    if fired:
        print(f"skill fired: {sum(fired)}/{len(fired)}")
    print(f"cost: ${data.get('costUsd', 0):.2f}, partial: {data.get('partial')}")


main()
