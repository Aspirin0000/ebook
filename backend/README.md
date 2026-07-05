# Backend

Spring Boot REST API for the E-Book Store. It powers session-based authentication, catalog management, cart checkout, order history, user administration, and ranking analytics.

## Requirements

- Java 17+
- MariaDB 10.6+ or MySQL-compatible server
- The schema in `../database/schema.sql`

## Configuration

The backend reads runtime settings from environment variables:

| Variable | Default |
| --- | --- |
| `SERVER_PORT` | `8080` |
| `DB_URL` | `jdbc:mariadb://localhost:3306/online_bookstore?useSSL=false&serverTimezone=Asia/Shanghai` |
| `DB_USERNAME` | `root` |
| `DB_PASSWORD` | empty |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://localhost:3000` |
| `JPA_DDL_AUTO` | `update` |
| `JPA_SHOW_SQL` | `true` |

Example:

```bash
export DB_USERNAME=root
export DB_PASSWORD=your_local_password
./mvnw spring-boot:run
```

## API Surface

- `POST /api/auth/login`
- `PUT /api/auth/logout`
- `POST /api/user/register`
- `GET|PUT /api/user/profile`
- `PUT /api/user/password`
- `GET|POST /api/user/avatar`
- `GET /api/user/all`
- `GET /api/user/rank`
- `PUT /api/user/{id}/ban`
- `GET /api/books/all`
- `GET /api/books/{id}`
- `POST /api/books/create`
- `PUT /api/books/edit/{id}`
- `POST /api/books/{id}/cover`
- `DELETE /api/books/delete/{id}`
- `GET|POST /api/cart`
- `PUT|DELETE /api/cart/{id}`
- `GET|POST /api/orders`
- `GET /api/orders/all`
- `POST /api/orders/{bookId}`
- `GET /api/orders/statistics`

## Validation

```bash
./mvnw -DskipTests package
```

The default CI compiles the backend without requiring a live database.
