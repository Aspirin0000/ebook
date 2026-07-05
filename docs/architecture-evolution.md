# Architecture Evolution

This project is kept runnable as a compact full-stack bookstore, but it is also
structured as an architecture workbench. The roadmap below is distilled from a
semester-long optimization track on the same e-book domain. Original course
materials, private submissions, screenshots, grading data, and Canvas links are
not part of this public repository.

## Current Mainline

The public `main` branch intentionally stays small:

- React/Vite storefront and admin console.
- Spring Boot REST API with session-aware route protection.
- JPA repositories over a MariaDB-compatible schema.
- Customer flows for catalog browsing, cart checkout, profile updates, and order
  history.
- Admin flows for catalog, user, order, and ranking management.

That shape makes the repository useful from a clean clone. The extension tracks
below document how the system can grow without turning the default branch into a
heavy lab environment.

## Evolution Tracks

| Track | System pressure addressed | Public direction |
| --- | --- | --- |
| Stateful service boundary | Session state, login context, user-scoped actions | Keep session access isolated behind backend utilities and avoid leaking it into controllers. |
| Messaging and checkout | Order processing latency and eventual notification | Introduce an order event channel after the synchronous checkout path is stable. |
| Transaction design | Partial orders, failed order items, rollback behavior | Keep checkout writes inside one transaction boundary; document propagation choices before splitting services. |
| WebSocket notification | User-visible async status | Push order completion to the authenticated user session instead of exposing broker credentials to the browser. |
| Concurrent connection handling | Many users and async consumers | Store WebSocket sessions in a thread-safe registry and make disconnect cleanup idempotent. |
| Redis cache layer | Repeated catalog and cover reads | Cache list/detail/cover reads; invalidate after successful writes; fail open to MariaDB when Redis is unavailable. |
| Microservice extraction | Independent scale and deployment units | Extract catalog and pricing only after their API contracts are stable; keep the monolith as the reference implementation. |
| MySQL optimization | Search, ranking, and order timeline queries | Add query-path indexes and keep large binary-like fields away from hot rows. |
| Backup and partitioning | Data lifecycle and recovery | Use logical backup for portability; consider time partitioning for large order/history tables. |
| Polyglot persistence | Covers, tags, graph search, recommendations | Treat MongoDB/Neo4j/vector storage as optional adapters, not required core dependencies. |
| Agent and MCP interface | Natural-language operations over store data | Keep agent tools read-first, permission-scoped, and separate from public checkout mutation paths. |
| Deployment and analytics | Load balancing, containers, batch analysis | Add Docker Compose first, then load-balanced replicas and Hadoop/Spark-style offline analysis only when datasets justify it. |

## Target Architecture

```text
React/Vite UI
  |
  | cookie-capable API requests
  v
Spring Boot API gateway boundary
  |
  | transactional services
  v
MariaDB core data model
  |
  | optional adapters
  +--> Redis catalog/cache layer
  +--> WebSocket order notifications
  +--> Search/vector/tag graph extensions
  +--> Offline analytics pipeline
```

The repository does not claim these optional adapters are all enabled on the
default branch. It documents them as a credible path from course-scale product to
systems-scale design.

## Public Release Boundary

The public version should include:

- Source code needed to run the current bookstore.
- Stable API contracts and database schema.
- Architecture decisions and sanitized design notes.
- Reproducible local setup and CI.

The public version should exclude:

- Course handouts, assignment prompts, grading details, screenshots, and Canvas
  URLs.
- Submitted archive files and generated local indexes.
- Local virtual environments, database data directories, compiled artifacts, and
  service credentials.

That boundary keeps the project open-source friendly while still showing the
engineering depth behind the system.
