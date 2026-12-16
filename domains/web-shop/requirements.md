# Domain Requirements — Web Shop (`web-shop`)

> **Status:** Planned (v1 category showcase & local order drawer live in `fe`)
> **Last Updated:** 2026-12-16
> **Owner Repo(s):** `fe`, `be`

---

## Functional Requirements

| ID | Priority | Requirement | Status |
|---|---|---|---|
| `REQ-SHOP-001` | Must | Display 4 workshop product categories: Framed 3D/CNC Maps, Wooden & 3D Printed Toys, Custom 3D Prints & Decor, and Custom Kids Furniture. | **Live (Showcase in `fe`)** |
| `REQ-SHOP-002` | Must | Support bilingual `SR` (Latinica) / `EN` copy and `RSD` / `EUR` currency switching across all catalog and checkout screens. | **Live (v1 in `fe`)** |
| `REQ-SHOP-003` | Must | Manage structured product catalog in `be` (variants, wood/PLA finishes, dimensions, lead times, prices in RSD, gallery photos, active/draft status). | **Planned** |
| `REQ-SHOP-004` | Must | Support unified shopping cart holding both standard catalog items and custom-configured 3D Maps (with attached job spec metadata). | **Planned** |
| `REQ-SHOP-005` | Must | Support Serbian checkout flow: customer contact & shipping address, delivery method (`Post Express` / `DExpress` / `Local Pickup`), and payment option (`Cash on Delivery / Pouzećem`, `Bank Transfer / Uplatnica / IPS QR`, future card payment). | **Planned** |
| `REQ-SHOP-006` | Should | Support custom 3D print quote/inquiry submission with optional customer STL/OBJ file upload (stored in Object Storage). | **Planned** |

## Business Rules & Constraints
- Authoritative prices are always calculated/validated server-side in `be` (never trust client-submitted totals).
- All prices are stored in integer `RSD` as base currency; `EUR` is displayed as an informational conversion (`TBD` rate source).
