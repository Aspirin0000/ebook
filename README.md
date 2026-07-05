# E-Book Store Frontend

![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5-1677FF?style=flat-square&logo=antdesign&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A role-aware bookstore frontend that turns a simple course project into a
complete e-commerce control surface: customers can browse books, manage carts,
place orders, and update profiles, while admins can operate catalog, order,
user, and ranking workflows from one dashboard.

The repository focuses on the frontend layer. It is intentionally backend
agnostic beyond a documented REST contract, so it can be paired with a Java,
Node.js, Go, or mock API service.

## Why This Project Matters

Most bookstore demos stop at a static product list. This one models the
operational surface of a real small e-commerce system:

- Customer lifecycle: register, sign in, browse, search, cart, checkout, order history, profile update.
- Admin operations: catalog CRUD, cover upload, user ban/unban, order inspection, sales ranking, consumption ranking.
- Session-aware navigation: protected routes, admin-only menus, cookie-based API requests.
- Data-driven screens: pagination, keyword filtering, date-range analytics, status tags, expandable order details.
- Clean open-source setup: Vite build, environment-based API endpoint, default public assets, documented API contract.

## Feature Map

| Area | Capability |
| --- | --- |
| Authentication | Login, registration, logout, local role state, protected routes |
| Customer store | Book list, keyword search, detail modal, add-to-cart flow |
| Cart and orders | Cart quantity updates, checkout payload assembly, order history, order status display |
| Profile center | Profile form, password update, avatar upload |
| Admin catalog | Book pagination, search, create/edit/delete, cover upload |
| Admin users | User search, date filtering, ban/unban operations |
| Admin orders | Order search, date filtering, status tags, expandable line items |
| Analytics | Top books by sales and top users by consumption within date ranges |

## Architecture

```text
src/
  components/
    BookList.jsx        Book browsing table and detail modal
    LayoutSider.jsx     Role-aware navigation shell
    router.jsx          Route map and route guards
  pages/
    Cart.jsx            Customer cart and checkout workflow
    Order.jsx           Customer order history
    Profile.jsx         User profile, password, and avatar flows
    Register.jsx        Registration form
    home.jsx            Store landing page
    login.jsx           Login form and role bootstrap
    admin/              Admin operations and ranking pages
  service/
    common.js           Shared fetch helpers and API base URL
    book.js             Book/catalog API wrapper
    cart.js             Cart API wrapper
    login.js            Auth API wrapper
    order.js            Order API wrapper
    rank.js             Ranking API wrapper
    user.js             User/profile/admin API wrapper
```

The frontend talks to a REST API under:

```text
${VITE_API_BASE_URL}/api
```

By default, `VITE_API_BASE_URL` is `http://localhost:8080`.

## Getting Started

```bash
git clone https://github.com/Aspirin0000/ebook.git
cd ebook
npm install
cp .env.example .env
npm run dev
```

Open the dev server URL printed by Vite. If your backend is not running on
`http://localhost:8080`, edit `.env`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Backend Contract

The UI expects cookie-capable API requests and JSON responses. The main endpoint
groups are:

| Domain | Expected paths |
| --- | --- |
| Auth | `POST /api/auth/login`, `PUT /api/auth/logout` |
| User | `/api/user/profile`, `/api/user/avatar`, `/api/user/all`, `/api/user/isAdmin`, `/api/user/{id}/ban`, `/api/user/rank` |
| Books | `/api/books/all`, `/api/books/{id}`, `/api/books/create`, `/api/books/edit/{id}`, `/api/books/{id}/cover`, `/api/books/delete/{id}`, `/api/books/rank` |
| Cart | `/api/cart`, `/api/cart/{cartItemId}` |
| Orders | `/api/orders`, `/api/orders/all`, `/api/orders/search`, `/api/orders/{bookId}` |

See [docs/api-contract.md](docs/api-contract.md) for response-shape notes.

## Engineering Notes

- API endpoint configuration is environment based; no private deployment URL is committed.
- The repo uses Vite instead of Create React App to reduce dependency surface and speed up local builds.
- `npm audit --audit-level=high` is expected to return `0 vulnerabilities`.
- `public/default-book.svg` is used when a cover URL is missing or unavailable.
- Admin access is UI-gated by `localStorage.isAdmin`; the backend must still enforce authorization.

## Roadmap

- Add a mock API mode for standalone demos.
- Add Playwright smoke tests for login, catalog browsing, and admin table rendering.
- Split admin/customer route bundles for smaller initial payloads.
- Add typed API models or migrate service wrappers to TypeScript.

## License

MIT. See [LICENSE](LICENSE).
