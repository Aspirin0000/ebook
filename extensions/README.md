# Optional Extension Source

This folder contains curated source excerpts from the architecture optimization
track behind the e-book store. They are intentionally kept outside `backend/`
and `frontend/` so the default branch remains easy to run from a clean clone.

The extensions are useful as implementation references:

| Extension | What it demonstrates |
| --- | --- |
| `redis-cache` | Redis cache configuration and safe catalog cache helpers. |
| `websocket-order-events` | Kafka-backed checkout events and user-scoped WebSocket notifications. |
| `graphql-api` | A GraphQL query layer over the existing book service. |
| `microservices/order-function-service` | A stateless pricing function extracted from checkout. |
| `agent-mcp` | Read-only MCP tools for querying bookstore data from an agent. |

These files are sanitized for public release. They do not include course
handouts, grading data, screenshots, Canvas links, submitted archives, local
virtual environments, or credentials.
