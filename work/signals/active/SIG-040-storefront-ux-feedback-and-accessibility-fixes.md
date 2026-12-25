---
id: SIG-040
title: Storefront UX feedback and accessibility fixes (search, OrderDrawer, sliders, AuthModal)
type: problem
status: enriched
domain: web-shop
actor: buyer
reported_by: "@milicaglumicic-speedstep"
date: 2026-12-25
promoted_to: []
---

# SIG-040: Storefront UX feedback and accessibility fixes (search, OrderDrawer, sliders, AuthModal)

## 1. Captured Observation (Problem or Idea)
Four concrete user-friendliness and accessibility gaps were reproduced in `fe` (`3d6f978`):
1. **Silent search failure (`MapSelector.tsx`):** When Nominatim returns no results or errors, the dropdown stays completely blank with no localized *"No results found / try again"* message.
2. **`OrderDrawer` accessibility & keyboard close (`OrderDrawer.tsx`):** Missing `role="dialog"`, `aria-modal="true"`, close button `aria-label`, and `Escape`-to-close support.
3. **Unlabeled range sliders (`ConfigPanel.tsx`):** All **4 / 4** range inputs in the collapsed relief settings accordion lack linked `<label htmlFor>` or `aria-label` attributes.
4. **No password visibility toggle (`AuthModal.tsx`):** Missing show/hide password button (especially helpful on mobile keyboards).

## 2. Enriched Context
- **Who is affected (`actor`):** `buyer` (clearer error feedback, smoother mobile typing, better keyboard and screen-reader accessibility).
- **Why does it matter:** Fixing these small UX/a11y papercuts removes confusing silent states and brings interactive controls up to baseline WCAG expectations.
- **Evidence / Examples:**
  - Live audit suite `qa/tests/e2e-audit/ux-a11y-cost-audit.spec.ts` (2026-12-25):
    - `TC-UX-001`: `mapSearchWrapText="Nađi"` (zero feedback on empty `[]` Nominatim response).
    - `TC-UX-002`: `role=null, ariaModal=null, closeAriaLabel=null, visibleAfterEsc=true`.
    - `TC-UX-003`: `totalSliders=4, unlabeled=4`.
    - `TC-UX-004`: `passwordToggleButtons=0`.

## 3. Next Step
- [ ] Promoted to `02-explore/` (`STORY-NNN` or `EPIC-NNN`)
