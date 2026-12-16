---
id: GOV-NNN
title: Implementation Record Title
status: implementing | in-review | verified
epic: EPIC-NNN
stories:
  - STORY-NNN
tasks:
  - TASK-NNN
repos_touched:
  - fe
implementer: "@username"
branch: feature/TASK-NNN-short-name
date: YYYY-MM-DD
---

# GOV-NNN: Implementation Record Title

## Summary of Changes
What was implemented and why.

## Key Technical / Fabrication Decisions
- Decision 1 (trade-offs & rationale; create `system/07-adr/ADR-NNN-*.md` for major architectural decisions)

## Files & Repos Touched
- `repo`: `path/to/file`

## Verification Checklist (Definition of Done)
- [ ] Automated build, typecheck, and tests pass in all touched repositories
- [ ] Exported fabrication files (STL / PNG / SVG / G-code) or API contracts verified
- [ ] Bilingual `SR` / `EN` copy & responsive UI verified (if `fe` touched)
- [ ] **Living Source of Truth updated (`specs/system/` & `specs/domains/`):**
  - [ ] HLD / Architecture / Diagrams updated (if system boundaries or services changed)
  - [ ] Domain Requirements, Design, Contracts, and Test Cases updated
  - [ ] System Test Plan & DevOps Plan updated (if infra, envs, or CI/CD changed)
- [ ] If Epic is fully delivered, moved `02-explore/EPIC-NNN-*.md` → `02-explore/archive/`
- [ ] Linked to `04-evolve/EVO-NNN-*.md` for real-world outcome tracking
