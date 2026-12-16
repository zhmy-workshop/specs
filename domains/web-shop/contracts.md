# Domain Contracts — Web Shop (`web-shop`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

## Public Storefront API (`be` — Planned)

| Method | Path | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/catalog/categories` | List active workshop categories | Public |
| `GET` | `/api/v1/catalog/products` | List/filter active products (`?category=...`) | Public |
| `GET` | `/api/v1/catalog/products/{slug}` | Get single product with variants & gallery | Public |
| `POST` | `/api/v1/cart/quote` | Validate cart items & return authoritative `RSD`/`EUR` subtotal + shipping estimate | Public |

## Admin Catalog Management API (`be` — Planned)

| Method | Path | Description | Auth |
|---|---|---|---|
| `POST` | `/api/v1/admin/products` | Create product | Admin JWT |
| `PATCH` | `/api/v1/admin/products/{id}` | Update product details, pricing, or visibility | Admin JWT |
| `DELETE` | `/api/v1/admin/products/{id}` | Archive/soft-delete product | Admin JWT |

> Exact OpenAPI JSON/YAML schemas will be finalized in `EPIC-002` and promoted here on delivery.
