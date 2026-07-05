# Redis Cache Extension

This optional source shows how the catalog layer can add Redis without changing
the public REST contract.

Recommended cache candidates:

- Book list pages keyed by keyword and pagination.
- Book detail records keyed by book id.
- Cover payloads keyed by book id.

Recommended invalidation:

- Create, update, or delete a book: evict detail and list keys.
- Update a cover: evict cover and detail keys.
- Redis unavailable: log and continue from MariaDB.

Required dependencies when wiring this into `backend/`:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-cache</artifactId>
</dependency>
```
