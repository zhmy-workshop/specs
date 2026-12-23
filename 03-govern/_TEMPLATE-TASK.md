---
id: TASK-NNN
type: task
title: Concrete Implementation Task Title
status: task-plan                # task-plan | implementing | in-review | verified
story: STORY-NNN
epic: null                       # EPIC-NNN (optional)
domain: map-studio
repo: fe                         # single target repo: fe | be | job-prep-service | deploy
components:
  - src/...
branch: feature/TASK-NNN-short-name
assignee: "@username"
date: YYYY-MM-DD
---

# TASK-NNN: Concrete Implementation Task Title

## Implementation Plan
Describe the exact technical changes to make in `<repo>` (`components`).

## Acceptance Criteria (ACs)
- [ ] `AC-1`: Concrete, verifiable behavior or constraint
- [ ] `AC-2`: Concrete, verifiable behavior or constraint

## Verification Steps
- [ ] All ACs above verified
- [ ] Automated build / typecheck / unit tests pass
- [ ] PR opened into `dev` and linked in `03-govern/GOV-NNN-*.md`
