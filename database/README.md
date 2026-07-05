# Database

This folder contains a MariaDB-compatible development schema and seed dataset for the full-stack e-book store.

```bash
mysql -u root -p < database/schema.sql
```

The schema includes query-path indexes for catalog search, cart lookup, order
history filters, and ranking joins. See [performance-and-data-strategy.md](../docs/performance-and-data-strategy.md)
for the reasoning behind those choices.

The seed creates a development administrator:

| Field | Value |
| --- | --- |
| Username | `admin` |
| Password | `admin123` |

Change this password immediately outside local demos. The current backend keeps password handling intentionally simple because the project is positioned as a course-scale commerce workflow demo, not a production identity service.
