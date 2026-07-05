# Performance and Data Strategy

This note turns the architecture optimization work into public, implementation-
oriented guidance for the e-book store. It focuses on choices that fit the
current codebase without adding heavyweight runtime dependencies to the default
branch.

## Hot Paths

| Hot path | Current behavior | Recommended pressure valve |
| --- | --- | --- |
| Catalog list/search | `BookRepository.findByTitleContaining(...)` with pagination | Keep title index now; consider full-text or search service when fuzzy search dominates. |
| Book detail and cover | Repeated lookup by book id and cover row | Cache detail/cover reads; keep cover payloads out of hot book rows. |
| Cart view | Filter by `user_id`, optionally join book title | Index `(user_id, book_id)` and keep cart rows compact. |
| Checkout | Create order and order items from cart/book input | One transaction boundary for order header, items, and cart cleanup. |
| Order history | Filter by user and time range, sorted by creation time | Index `(user_id, create_time)` and `(create_time, status)`. |
| Rankings | Join order items with order time ranges | Index both `order_item(order_id, book_id)` and `order_item(book_id, order_id)`. |

## Schema-Level Improvements

The development schema now includes explicit indexes for the query paths above:

- `uk_book_isbn` for stable catalog identity.
- `idx_book_title` for the current title-search endpoint.
- `idx_book_author_price` for common catalog browsing dimensions.
- `idx_cart_user_book` for user cart lookup and duplicate detection.
- `idx_order_user_time` and `idx_order_time_status` for timeline and admin
  filters.
- `idx_order_item_order_book` and `idx_order_item_book_order` for checkout item
  loading and sales ranking joins.

These indexes are deliberately conservative. They improve the current product
surface without forcing a different database engine or query model.

## Cache Policy

Recommended Redis candidates:

- Book list pages, including keyword and pagination parameters.
- Book detail records without mutable inventory fields.
- Cover payloads or cover lookup metadata.

Invalidation policy:

- Create/update/delete book: invalidate affected book detail and all relevant
  list keys.
- Cover update: invalidate cover and book detail keys.
- Inventory/checkout writes: keep inventory authoritative in MariaDB unless a
  dedicated stock reservation model is introduced.
- Redis failure: log the cache error and continue from MariaDB.

This is a write-after-invalidate strategy. It favors correctness over maximum
cache hit rate, which is appropriate for a small commerce system.

## Transaction and Messaging Boundary

Checkout should remain transaction-first:

1. Validate user, cart items, destination, and book availability.
2. Create the order header.
3. Create order items.
4. Update or remove cart rows.
5. Commit, then emit optional notification or analytics events.

If asynchronous processing is added, the browser should receive status through a
backend-owned WebSocket channel. The frontend should not connect directly to a
message broker. Broker credentials and retry behavior belong behind the backend
boundary.

## Microservice Extraction

The monolith is the reference implementation. Extract only seams that have clear
ownership and low coupling:

- Catalog service: book metadata, cover lookup, search adapters.
- Pricing function: stateless order total calculation.
- Order service: checkout transaction and order history.
- Gateway: routing, authentication handoff, and cross-service API stability.

Avoid extracting user/session state first. It is shared by nearly every flow and
would make local development harder without a strong scaling reason.

## Optional Data Extensions

| Extension | Use when | Keep out of mainline until |
| --- | --- | --- |
| MongoDB/GridFS covers | Cover payloads become large or frequently updated | The current SQL cover storage is measured as a bottleneck. |
| Neo4j tag graph | Related-tag discovery matters for search/recommendation | Tags have product value beyond a demo search page. |
| Vector search | Semantic book discovery matters | Embeddings and ranking quality can be evaluated with real queries. |
| Time-series metrics | Operational telemetry becomes a feature | The app emits enough metrics to justify a TSDB. |
| Hadoop/Spark analytics | Batch analytics exceeds SQL comfort | There is enough historical order/catalog data to analyze offline. |

Each extension should enter through an adapter layer so the public demo remains
runnable with only MariaDB.
