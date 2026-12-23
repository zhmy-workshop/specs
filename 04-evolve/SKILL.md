---
name: stage-04-evolve
description: Track live production behavior, physical 3D print/CNC workshop outcomes, and buyer feedback inside work/evolve/ to feed new Signals.
---

# Stage 04 — Evolve Skill

## Purpose
Close the **Modeled ↔ Learned** feedback loop after release to `main` by measuring real-world results (physical 3D prints, CNC relief carves, wood frame fitment, buyer behavior) and spawning new Signals when friction appears.

## Working Folder
- **Active observation:** `work/evolve/active/EVO-NNN-short-slug.md` (`in-production`, `collecting-feedback`, `iterating`)
- **Validated outcomes:** `work/evolve/validated/EVO-NNN-short-slug.md` (`validated`)
- **Template:** [`_TEMPLATE.md`](./_TEMPLATE.md)

## Lifecycle
`in-production` → `collecting-feedback` → `validated` *(or `iterating`)*

## Procedure
1. When a Story/Release ships to `main`, create `work/evolve/active/EVO-NNN-slug.md` (`status: in-production`).
2. Log physical workshop tests and buyer feedback (`status: collecting-feedback`).
3. Any friction, bug, or new idea spawns a new `SIG-NNN` in `work/signals/active/` (or via `ontology_log_learned_signal`).
4. Once target metrics hold steady, mark `status: validated` and move to `work/evolve/validated/`.
