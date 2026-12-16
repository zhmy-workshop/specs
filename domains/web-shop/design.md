# Domain Design — Web Shop (`web-shop`)

> **Status:** Planned
> **Last Updated:** 2026-12-16

## Purpose & Boundaries
`web-shop` owns public product browsing, product variants/pricing, shopping cart state, and customer checkout submission.

- **Owns:** Product catalog read/write models, cart validation, checkout submission UX.
- **Delegates to `map-studio`:** Interactive 3D map configuration & job spec generation.
- **Delegates to `order-management`:** Persisting submitted orders, order numbering, status tracking, and notifications.

## Core Entities *(Planned — `TBD` schema refinements)*
- `Category`: `id`, `slug`, `nameSr`, `nameEn`, `status` (`active` | `soon` | `hidden`), `sortOrder`.
- `Product`: `id`, `categoryId`, `slug`, `type` (`standard` | `configurable-map` | `custom-furniture` | `custom-print`), `titleSr`, `titleEn`, `descriptionSr`, `descriptionEn`, `basePriceRsd`, `leadTimeDays`, `images[]`, `active`.
- `ProductVariant`: `id`, `productId`, `sku`, `attributes` (size, wood finish, material), `priceDeltaRsd`, `inStock`.

## Key Flows
1. **Browse:** `fe` fetches active categories & products from `be` (`GET /api/v1/catalog/products`).
2. **Add to Cart:** Standard items add `(productId, variantId, qty)`; Custom Maps attach the serialized `map-studio` job spec JSON.
3. **Checkout:** `fe` submits cart + customer shipping/payment info to `order-management` (`POST /api/v1/orders`), receives `orderNumber` and payment instructions.
