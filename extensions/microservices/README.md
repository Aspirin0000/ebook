# Microservice Extension Source

This folder keeps small, focused source examples for splitting the monolith.

The included `order-function-service` is deliberately stateless. It calculates
book item totals and order totals from request payloads only. That makes it a
safe first extraction candidate because it does not own session state, inventory
state, or checkout transactions.

The main application should still treat MariaDB and the checkout transaction as
the source of truth.
