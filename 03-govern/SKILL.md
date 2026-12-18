---
name: stage-03-govern
description: Plan 1-repo Tasks with binary ACs, track execution states, verify PRs, and promote changes into the Living Source of Truth inside work/govern/.
---

# Stage 03 — Govern Skill

## Purpose
Break `ready` Stories/Iterations into **1-repo implementation Tasks (`TASK-NNN`)**, track execution states, enforce automated & physical QA, and keep the **Living Source of Truth** (`ontology/`, `system/`, `domains/`) 100% in sync.

## Working Folder (Never Flat — One Folder Per Story/Iteration)
- **Active execution:** `work/govern/active/<STORY-or-CHG-folder>/` containing `GOV-NNN-gate.md` (or `tasks.md`) + per-task files `TASK-NNN-repo-slug.md`
- **Completed governance:** `work/govern/done/<STORY-or-GOV-folder>/`
- **Templates:** [`_TEMPLATE.md`](./_TEMPLATE.md) (Gov Gate), [`_TEMPLATE-TASK.md`](./_TEMPLATE-TASK.md)

## Task Execution Lifecycle
`pending-planning` → `planned` → `implementing` → `validating` → `done` *(or `blocked`)*

## Procedure
1. **Task Plan (`pending-planning` → `planned`):** Create `work/govern/active/<STORY-slug>/` with one `TASK-NNN-*.md` per target repository (`fe`, `be`, `job-prep-service`, `deploy`), each with binary `AC-1..N`.
2. **Implement (`implementing`):** Execute on `feature/TASK-NNN-*` branch in the target repo; open PR into `dev`.
3. **Validate (`validating`):** Run repo CI, check every `AC-1..N`, and verify cross-repo contracts / E2E User Journeys.
4. **Promote Living Source of Truth (`done`):**
   - Update affected `ontology/*.yaml`, `system/*`, and `domains/*`.
   - Run `npm run ontology:build` in `specs` (must pass with `0` errors).
   - Move `work/govern/active/<folder>/` → `work/govern/done/` and archive the Explore item (`work/explore/archive/`).
   - Open/update `work/evolve/active/EVO-NNN-*.md`.
