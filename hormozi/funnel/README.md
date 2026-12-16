# hormozi funnel

How the `hormozi` skill (`../SKILL.md`, `../references/`) is built from Alex Hormozi's videos, books and articles. Nothing in this folder is needed to use the skill.

- `manifest.tsv`: the 50 latest long-form uploads on @AlexHormozi with status; `scripts/fetch.py` rebuilds it and refetches transcripts into `raw/` (gitignored).
- `../references/videos/`: one digest per video, written from `TEMPLATE.md`; `scripts/check_digests.py [--promote]` validates sections, timestamps and verbatim quotes, then marks rows `extracted` and deletes the transcript.
- `sources/prior-research/`: web-research notes (2026-11-12). `sources/extra/`: primary-source gap filling (book audiobook readings, Acquisition.com courses, podcast, EU/Spain law).
- `scripts/check_skill.py` validates the skill: frontmatter, links, manifest state, no leftover transcripts, every digest listed in `references/sources.md`.
