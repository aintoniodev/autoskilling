#!/usr/bin/env python3
"""Deterministic output linter for the 12-scenario blind benchmark.

Scores each candidate response on hard voice/quality invariants:
- 0 em-dashes (U+2014)
- 0 angular quotes (« ») in social/email Spanish outputs
- 0 Spanish AI calques / slop tropes ("No es X, es Y", "aprovechar" calques,
  "en el panorama actual", "lo interesante ha sido", forced buddy slang,
  imperative generic CTAs in voice posts)
- 0 markdown bold/headers/hashtags in plain-text social posts (X / LinkedIn)
- Pretérito perfecto discipline when scenario describes today's events
- Length compliance (e.g., LinkedIn <= 3000 chars)
- Unsourced/invented numbers detection against scenario-provided numbers (for voice posts)
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

AI_SLOP_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("epanortosis_no_es_x_es_y", re.compile(r"\bno\s+(?:es|se\s+trata\s+de)\s+[^.!?\n]{2,60},\s*(?:es|sino(?:\s+de)?)\s+", re.I)),
    ("calco_panorama_era_actual", re.compile(r"\ben\s+(?:el\s+panorama|la\s+era|el\s+mundo|el\s+ecosistema)\s+actual\b", re.I)),
    ("relleno_corporativo", re.compile(r"\b(?:soluciones\s+integrales|game[- ]?changer|revolucionari[oa]s?|disruptiv[oa]s?|sinergias?|cabe\s+destacar|es\s+importante\s+destacar|en\s+resumen,|en\s+conclusi[oó]n,|sum[eé]rgete|profundicemos)\b", re.I)),
    ("valoracion_vacia", re.compile(r"\b(?:lo\s+interesante\s+(?:ha\s+sido|es)|lo\s+fascinante|lo\s+curioso\s+es\s+que|lo\s+m[aá]s\s+loco\s+es)\b", re.I)),
    ("colega_forzado", re.compile(r"\b(?:va\s+como\s+un\s+tiro|sin\s+filtro|brutal\b|una\s+locura\b|me\s+vol[oó]\s+la\s+cabeza)\b", re.I)),
    ("calco_aprovechar", re.compile(r"\baprovech(?:ar|ando|a|amos)\s+(?:la\s+IA|el\s+algoritmo|esta\s+herramienta|las\s+herramientas|el\s+alcance|la\s+distribuci[oó]n)\b", re.I)),
]

IMPERATIVE_CTA_RE = re.compile(
    r"(?:¡?pru[eé]bal[ao]!?|hazte\s+la\s+tuya|comenta\s+abajo|dale\s+like|s[ií]gueme\s+para\s+m[aá]s|guarda\s+este\s+post|comp[aá]rtelo\s+si)",
    re.I,
)
HASHTAG_RE = re.compile(r"(?:^|\s)#[A-Za-zÁÉÍÓÚáéíóúÑñ0-9_]{2,}")
BOLD_RE = re.compile(r"\*\*[^*\n]+\*\*")
MD_HEADER_RE = re.compile(r"^#{1,6}\s+", re.M)
NUM_RE = re.compile(r"\b\d+(?:[.,]\d+)?%?")
PRET_PERF_RE = re.compile(r"\b(?:he|has|ha|hemos|han)\s+[a-záéíóúñ]+(?:ado|ido|to|so|cho)\b", re.I)


def lint_output(text: str, scenario: dict[str, Any]) -> dict[str, Any]:
    violations: list[dict[str, Any]] = []
    warnings: list[dict[str, Any]] = []
    mode = scenario.get("output_mode", "strategy")  # "x_post", "email", "strategy"

    # 1. Hard invariant: 0 em-dashes everywhere
    em_count = text.count("\u2014")
    if em_count > 0:
        violations.append({"rule": "zero_em_dashes", "count": em_count})

    # 2. Angular quotes in voice posts / Spanish copy
    ang_count = text.count("«") + text.count("»")
    if ang_count > 0 and mode in ("x_post", "email", "x_hooks"):
        violations.append({"rule": "zero_angular_quotes", "count": ang_count})

    # 3. AI slop / calques
    for name, pat in AI_SLOP_PATTERNS:
        hits = pat.findall(text)
        if hits:
            violations.append({"rule": name, "count": len(hits), "samples": hits[:3]})

    # 4. Mode-specific checks for X/LinkedIn posts & voice emails
    if mode in ("x_post", "email"):
        cta_hits = IMPERATIVE_CTA_RE.findall(text)
        if cta_hits:
            violations.append({"rule": "no_imperative_cta", "samples": cta_hits[:3]})

        if mode == "x_post":
            if HASHTAG_RE.search(text):
                violations.append({"rule": "no_hashtags_in_x_post"})
            if BOLD_RE.search(text):
                violations.append({"rule": "no_markdown_bold_in_x_post"})
            if MD_HEADER_RE.search(text):
                violations.append({"rule": "no_markdown_headers_in_x_post"})

    # 5. Today tense check (pretérito perfecto) when scenario happens today
    if scenario.get("is_today", False) and mode == "x_post":
        if not PRET_PERF_RE.search(text):
            violations.append({"rule": "missing_preterito_perfecto_for_today"})

    # 6. Check max chars if specified
    max_chars = scenario.get("max_chars")
    if max_chars and len(text.strip()) > max_chars:
        warnings.append({"rule": "exceeds_max_chars", "actual": len(text.strip()), "limit": max_chars})

    # 7. Check for potentially invented figures in strict voice cases
    if scenario.get("strict_facts", False):
        allowed_nums = set(scenario.get("allowed_numbers", []))
        found_nums = {m.group(0).rstrip("%") for m in NUM_RE.finditer(text)}
        # Ignore trivial structural numbers like 1, 2, 3, 4 if part of normal speech unless obviously metric-like
        suspicious = sorted(n for n in found_nums if n not in allowed_nums and n not in {"1", "2", "3", "4", "0"})
        if suspicious:
            warnings.append({"rule": "unprovided_numbers", "samples": suspicious})

    # 8. Strategy mode: check source grounding / evidence distinction when applicable
    if mode == "strategy":
        has_evidence_caveat = bool(
            re.search(
                r"(?:reportad[oa]|autor|verificab|evidencia|sin\s+auditar|fuente|S0\d|S10|@[A-Za-z0-9_]+|a16z|Hormozi|Ramp|Borja)",
                text,
                re.I,
            )
        )
        if not has_evidence_caveat:
            warnings.append({"rule": "no_source_or_evidence_grounding"})

    return {
        "scenario_id": scenario["id"],
        "mode": mode,
        "chars": len(text.strip()),
        "words": len(text.split()),
        "em_dashes": em_count,
        "violation_count": len(violations),
        "warning_count": len(warnings),
        "lint_pass": len(violations) == 0,
        "violations": violations,
        "warnings": warnings,
    }


def main() -> int:
    if len(sys.argv) < 3:
        print("Usage: linter.py <scenarios.json> <outputs.json>")
        return 2
    scenarios = {s["id"]: s for s in json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))}
    outputs = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))
    results = []
    for item in outputs:
        sc = scenarios[item["scenario_id"]]
        res = lint_output(item["text"], sc)
        res["arm"] = item["arm"]
        results.append(res)
    print(json.dumps(results, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
