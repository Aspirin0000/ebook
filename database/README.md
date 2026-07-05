# Database

This folder contains a MariaDB-compatible development schema and seed dataset for the full-stack e-book store.

```bash
mysql -u root -p < database/schema.sql
```

The seed creates a development administrator:

| Field | Value |
| --- | --- |
| Username | `admin` |
| Password | `admin123` |

Change this password immediately outside local demos. The current backend keeps password handling intentionally simple because the project is positioned as a course-scale commerce workflow demo, not a production identity service.
