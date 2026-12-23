---
name: stage-02-explore
description: Break validated Signals into optional Epics, Rolling-Wave Iterations, E2E User Journeys, and demoable Stories inside hierarchical work/explore/ folders.
---

# Stage 02 — Explore Skill

## Purpose
Turn validated Signals into clear, demoable slices (**Stories / Iterations**) anchored to **E2E User Journeys (`UJ-NNN`)** before any code is written.

## Working Folder (Never Flat — One Folder Per Initiative)
- **Active exploration:** `work/explore/active/<EPIC-NNN-slug>/` (containing `epic.md` + `iter-N-slug.md` or `STORY-NNN.md`) or `work/explore/active/<STORY-NNN-slug>/` for standalone work.
- **Archived (delivered & promoted to Living Docs):** `work/explore/archive/<EPIC-or-STORY-folder>/`
- **Templates:** [`_TEMPLATE-EPIC.md`](./_TEMPLATE-EPIC.md), [`_TEMPLATE-STORY.md`](./_TEMPLATE-STORY.md)

## Lifecycle
`draft` → `scoped` → `ready` → `archived`

## Procedure
1. **Query Ontology First:** Run `ontology_get_context` and `ontology_impact_analysis` (`zhmy-ontology` MCP) to see affected domains, entities, contracts, and repos.
2. **Choose Entry Point:**
   - **Small / medium work:** Create `work/explore/active/STORY-NNN-slug/story.md` directly (no Epic needed).
   - **Large multi-iteration work:** Create `work/explore/active/EPIC-NNN-slug/epic.md` with a **Rolling-Wave Iteration Roadmap** (`Iteration 1: ready`, `Iteration 2: draft/TBD`).
3. **Define E2E Journeys:** Map impacted or new `UJ-NNN` journeys from `system/08-user-journeys.md`.
4. **Hand Off to Stage 03 (`03-govern`):** Once an Iteration / Story is `ready`, create its corresponding working folder under `work/govern/active/`.
5. **Archive Rule:** Move the Explore folder to `work/explore/archive/` **only after** Stage 03 updates `ontology/`, `system/`, and `domains/`.
