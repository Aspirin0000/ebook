# WebSocket Order Events Extension

This optional source shows how checkout can move from a fully synchronous
request to event-backed processing with user-scoped notifications.

Flow:

1. Checkout request is published to an order topic.
2. Backend consumer executes the existing order transaction.
3. Result is published as `success` or `failed`.
4. A WebSocket endpoint pushes the result to the authenticated user.

The browser never connects directly to Kafka. Broker credentials and retry logic
stay behind the backend boundary.
