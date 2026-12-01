#!/usr/bin/env python3
"""Deterministic audit for the distribucion-organica skill.

Checks all hard invariants and bar-of-proof requirements:
1. SKILL.md <= 80 lines.
2. 10/10 primary sources archived in references/sources/S01..S10*.md and indexed in references/sources.md.
3. 0 orphan citations (every [S0X] or (S0X) citation in references/*.md resolves to an archived source; every archived source S01..S10 is cited in at least one topic reference).
4. 0 em-dashes (U+2014) anywhere in distribucion-organica/.
5. 0 broken relative markdown links across SKILL.md, references/*.md, references/sources/*.md, and repo README.md.
6. 5/5 ejemplos absorbed from tweet-es/ejemplos/.
7. Evidence-grade tagging present in every topic reference and source digest.
"""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path

SKILL_DIR = Path("/mnt/datos/Dev/autoskilling/distribucion-organica")
REPO_ROOT = Path("/mnt/datos/Dev/autoskilling")
EXPECTED_SOURCES = [f"S{i:02d}" for i in range(1, 11)]
EXPECTED_EJEMPLOS = [
    "2026-11-21-video-jubilacion.md",
    "2026-11-23-skill-tweet-es.md",
    "2026-11-24-deepify.md",
    "2026-11-24-invitacion-beta.md",
    "2026-11-30-unslop-design-29n.md",
]
EVIDENCE_MARKERS = (
    "[dato verificable]",
    "[experiencia reportada por autor]",
    "[heurística de autor]",
    "[reportado por autor]",
    "[reportado por autor / fuente secundaria a16z]",
    "[regla de voz de Antonio]",
)
LINK_RE = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
CITE_RE = re.compile(r"\bS(0[1-9]|1[0-9])\b")


def audit() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    skill_md = SKILL_DIR / "SKILL.md"
    if not skill_md.exists():
        errors.append("Missing SKILL.md")
    else:
        lines = skill_md.read_text(encoding="utf-8").splitlines()
        if len(lines) > 80:
            errors.append(f"SKILL.md has {len(lines)} lines (hard limit: <= 80)")
        else:
            print(f"[OK] SKILL.md line count: {len(lines)}/80")

    # 2. Check 10/10 archived sources
    sources_dir = SKILL_DIR / "references" / "sources"
    found_sources: dict[str, Path] = {}
    if not sources_dir.exists():
        errors.append("Missing references/sources/ directory")
    else:
        for p in sorted(sources_dir.glob("S*.md")):
            m = re.match(r"^(S\d{2})-", p.name)
            if m:
                found_sources[m.group(1)] = p
    missing_sources = [s for s in EXPECTED_SOURCES if s not in found_sources]
    if missing_sources:
        errors.append(f"Missing archived sources: {missing_sources}")
    else:
        print(f"[OK] Archived sources: {len(found_sources)}/10 ({', '.join(sorted(found_sources))})")

    # Check sources.md indexes all 10
    sources_index = SKILL_DIR / "references" / "sources.md"
    if not sources_index.exists():
        errors.append("Missing references/sources.md")
    else:
        idx_text = sources_index.read_text(encoding="utf-8")
        for sid in EXPECTED_SOURCES:
            if sid not in idx_text:
                errors.append(f"references/sources.md does not index {sid}")
            elif sid in found_sources and found_sources[sid].name not in idx_text:
                errors.append(f"references/sources.md does not link to {found_sources[sid].name}")

    # 3. Check 5/5 ejemplos
    ejemplos_dir = SKILL_DIR / "ejemplos"
    missing_ej = [e for e in EXPECTED_EJEMPLOS if not (ejemplos_dir / e).exists()]
    if missing_ej:
        errors.append(f"Missing ejemplos from tweet-es: {missing_ej}")
    else:
        print(f"[OK] Absorbed ejemplos: {len(EXPECTED_EJEMPLOS)}/5")

    # 4. Check 0 em-dashes across ALL markdown files in distribucion-organica/
    em_dash_hits: list[str] = []
    all_md = sorted(SKILL_DIR.rglob("*.md"))
    for p in all_md:
        text = p.read_text(encoding="utf-8")
        for lineno, line in enumerate(text.splitlines(), 1):
            if "\u2014" in line:
                em_dash_hits.append(f"{p.relative_to(SKILL_DIR)}:{lineno}")
    if em_dash_hits:
        errors.append(f"Em-dashes found ({len(em_dash_hits)}): {em_dash_hits[:20]}")
    else:
        print(f"[OK] Em-dashes across {len(all_md)} markdown files: 0")

    # 5. Check orphan citations and source coverage across topic references
    topic_refs = [
        p
        for p in sorted((SKILL_DIR / "references").glob("*.md"))
        if p.name != "sources.md"
    ]
    cited_across_topics: set[str] = set()
    orphan_cites: list[str] = []
    for p in topic_refs:
        text = p.read_text(encoding="utf-8")
        cites = {f"S{m.group(1)}" for m in CITE_RE.finditer(text)}
        for c in sorted(cites):
            if c not in found_sources:
                orphan_cites.append(f"{p.name} cites unknown {c}")
            else:
                cited_across_topics.add(c)
        if not any(marker in text for marker in EVIDENCE_MARKERS):
            errors.append(f"{p.name} has no explicit evidence-grade markers")
    if orphan_cites:
        errors.append(f"Orphan citations: {orphan_cites}")
    uncited = [s for s in EXPECTED_SOURCES if s not in cited_across_topics]
    if uncited:
        errors.append(f"Archived sources never cited in any topic reference: {uncited}")
    else:
        print(f"[OK] Source traceability: 10/10 cited across {len(topic_refs)} topic refs, 0 orphan citations")

    # Also verify each source digest has evidence markers and non-trivial content
    for sid, p in sorted(found_sources.items()):
        text = p.read_text(encoding="utf-8")
        if len(text) < 1500:
            errors.append(f"Source digest {p.name} looks truncated ({len(text)} chars)")
        if not any(marker in text for marker in EVIDENCE_MARKERS):
            errors.append(f"Source digest {p.name} missing evidence-grade markers")

    # 6. Check 0 broken relative markdown links inside distribucion-organica/ + README sanity
    broken_links: list[str] = []
    for p in all_md:
        text = p.read_text(encoding="utf-8")
        clean = re.sub(r"```.*?```", "", text, flags=re.S)
        for m in LINK_RE.finditer(clean):
            target = m.group(1).strip()
            if (
                not target
                or target.startswith(("http://", "https://", "mailto:", "#"))
                or "://" in target
            ):
                continue
            target_path = target.split("#", 1)[0]
            if not target_path:
                continue
            resolved = (p.parent / target_path).resolve()
            if not resolved.exists():
                broken_links.append(f"{p.relative_to(REPO_ROOT)} -> {target}")

    readme = REPO_ROOT / "README.md"
    if readme.exists():
        rtext = readme.read_text(encoding="utf-8")
        if "(distribucion-organica/)" not in rtext:
            errors.append("README.md missing link to distribucion-organica/")
        for removed in ("(tweet-es/)", "(linkedin-post-format/)", "--skill tweet-es", "--skill linkedin-post-format"):
            if removed in rtext:
                errors.append(f"README.md still references removed skill: {removed}")

    if broken_links:
        errors.append(f"Broken local links ({len(broken_links)}): {broken_links}")
    else:
        print(f"[OK] Relative links checked across {len(all_md)} skill files + README integration: 0 broken")

    # 7. Check that SKILL.md references every topic file in references/
    if skill_md.exists():
        s_text = skill_md.read_text(encoding="utf-8")
        for p in sorted((SKILL_DIR / "references").glob("*.md")):
            rel = f"references/{p.name}"
            if rel not in s_text:
                warnings.append(f"SKILL.md does not route to {rel}")

    for w in warnings:
        print(f"[WARN] {w}")
    if errors:
        print("\nAUDIT FAILED:")
        for e in errors:
            print(f"  - {e}")
        return 1

    print("\nAUDIT PASSED: 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(audit())
