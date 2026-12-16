# Domain Test Cases — Web Shop (`web-shop`)

> **Status:** Draft (Planned)
> **Last Updated:** 2026-12-16

| Test ID | Linked Req | Given / Precondition | When / Action | Then / Expected Result | Type |
|---|---|---|---|---|---|
| `TC-SHOP-001` | `REQ-SHOP-003` | Products exist in `be` (active & draft) | Buyer requests `GET /api/v1/catalog/products` | Only `active` products are returned with `SR` and `EN` fields | Integration |
| `TC-SHOP-002` | `REQ-SHOP-004` | Buyer adds custom 3D Map + standard toy to cart | Request `POST /api/v1/cart/quote` | Server recalculates authoritative `RSD` total ignoring any tampered client price | Integration |
| `TC-SHOP-003` | `REQ-SHOP-005` | Valid cart and Serbian shipping details | Buyer completes checkout (`pouzećem` or `uplatnica`) | Order is created with unique `orderNumber` and buyer sees confirmation in active language (`SR`/`EN`) | E2E |
