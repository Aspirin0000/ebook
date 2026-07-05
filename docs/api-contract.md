# API Contract Notes

The frontend is intentionally thin: UI state is local, and domain data comes
from a REST backend under `${VITE_API_BASE_URL}/api`.

## Authentication

### `POST /api/auth/login`

Request:

```json
{
  "username": "alice",
  "password": "password"
}
```

Expected response:

```json
{
  "ok": true,
  "token": "optional-session-token",
  "message": "Login success"
}
```

The frontend sends requests with `credentials: "include"`, so a cookie-based
session is supported. The optional `token` is stored locally only for compatibility
with existing backends.

### `PUT /api/auth/logout`

Expected response:

```json
{
  "ok": true
}
```

## Books

### `GET /api/books/all?keyword=&pageIndex=0&pageSize=10`

Expected response can use either of these shapes:

```json
{
  "books": [],
  "total": 0
}
```

```json
{
  "content": [],
  "totalElements": 0
}
```

Book records should include:

```json
{
  "id": 1,
  "isbn": "9780000000000",
  "title": "Example Book",
  "author": "Example Author",
  "description": "Short description",
  "price": 9900,
  "amount": 12,
  "cover": "https://example.com/cover.jpg"
}
```

Prices are represented in cents.

### Mutations

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/books/create` | Create a book |
| `PUT` | `/api/books/edit/{id}` | Update book metadata |
| `POST` | `/api/books/{id}/cover` | Upload a cover image as `multipart/form-data` field `cover` |
| `DELETE` | `/api/books/delete/{id}` | Delete a book |

## Cart

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/cart?keyword=` | Fetch current user's cart |
| `POST` | `/api/cart` | Add `{ "bookId": 1, "number": 1 }` |
| `PUT` | `/api/cart/{cartItemId}?number=2` | Update quantity |
| `DELETE` | `/api/cart/{cartItemId}` | Remove item |

Cart rows should include a nested `book` object with `title`, `price`, and
`cover`, plus an `amount` quantity.

## Orders

### `GET /api/orders`

Query parameters:

```text
keyword=
pageIndex=0
pageSize=10
startTime=YYYY-MM-DDTHH:mm:ss
endTime=YYYY-MM-DDTHH:mm:ss
```

Expected response:

```json
{
  "orders": [
    {
      "id": 1,
      "userId": 100,
      "totalPrice": 12900,
      "status": 1,
      "createAt": "2026-01-01T12:00:00",
      "address": "Shanghai",
      "phone": "13800000000",
      "items": [
        {
          "bookId": 1,
          "bookTitle": "Example Book",
          "price": 9900,
          "amount": 1
        }
      ]
    }
  ]
}
```

Status mapping used by the UI:

| Code | Label |
| --- | --- |
| `0` | Canceled |
| `1` | Paid |
| `2` | Shipped |
| `3` | Completed |
| Other | Pending payment |

## Ranking

| Method | Path | Expected response |
| --- | --- | --- |
| `GET` | `/api/books/rank?startTime=&endTime=&topNumber=10` | Array of `{ "title": "...", "sales": 12 }` |
| `GET` | `/api/user/rank?startTime=&endTime=&topNumber=10` | Array of `{ "name": "...", "number": 12900 }` |

## Authorization Boundary

The frontend hides admin routes unless `localStorage.isAdmin === "true"`. This
is only a UX convenience. The backend must still validate permissions for every
admin endpoint.
