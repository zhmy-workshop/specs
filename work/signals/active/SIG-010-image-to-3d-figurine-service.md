---
id: SIG-010
title: Prepare 3D-printable figurines from uploaded images as a new workshop service
type: idea
status: enriched
reported_by: "@zhy1co"
date: 2026-12-24
area: new-service
domain: web-shop
actor: buyer
---

# SIG-010: Prepare 3D-printable figurines from uploaded images as a new workshop service

## What did we observe? (Problem or Idea)
Expand **žmi_radionica** beyond framed 3D maps by adding a new custom service: turning customer-uploaded images (people, pets, characters, keepsake objects, or sketches) into 3D-printable physical figurines prepared, printed, and shipped by the workshop.

**Proposed direction:**
1. **Buyer Flow (Storefront):**
   - Upload 1 or more reference images (front/side/portrait) with optional style choice (e.g., realistic bust, stylized/cute figurine, monochrome vs. painted/multi-color) and target height/size (`cm`).
   - Submit request / order with optional notes and see estimated price range.
2. **Backend & Workshop Prep Pipeline (`be` + future `job-prep-service`):**
   - Store uploaded reference images in private Object Storage linked to the user/order (never public).
   - Use **Meshy.ai** (hosted REST API + webhooks) orchestrated by `be` (Node.js/TypeScript) as the planned image-to-3D generation provider, giving **registered users** a quota-limited interactive preview try-out while keeping Meshy API keys and full printable meshes protected server-side (`ADR-003`).
   - Optional Python (`trimesh`/slicer) auto-repair (watertight manifold repair, flat base/stand generation, overhang/support check, scaling in mm, and slicing) is deferred to `job-prep-service` until needed.
   - Admin/Operator reviews preview inside the Admin UI (`SIG-008`), optionally sends buyer a preview approval image (no raw STL exposed per `SIG-006`), and moves the order into printing/finishing/shipping.

## Who is affected?
- **Buyers / gift shoppers** (new high-margin personalized gift category — pets, family portraits, kids' drawings, custom collectibles)
- **Workshop owner / 3D print operator** (expands catalog into a second flagship custom fabrication line reusing the same order, storage, and Admin UI infrastructure)

## Why does it matter?
Reuses the planned `web-shop` + `order-management` + `admin-auth` + `job-prep-service` architecture while opening a completely new product vertical with strong gift demand.

## Evidence / Examples
- Existing `WORKSHOP_CATEGORIES` in `fe/src/data/catalog.ts` already lists **"Custom 3D Prints & Decor"** as an upcoming category.
- Shares core security requirement with `SIG-006`: keep generated 3D meshes private (send buyers preview renders only, never downloadable STL).

## Next Step
- [ ] Review in `02-explore/` (evaluate image-to-3D generation options vs. manual cleanup effort, define pricing tiers by figurine height/finish, privacy/retention rules for customer photos, and create dedicated `EPIC-NNN` / domain if promoted)
