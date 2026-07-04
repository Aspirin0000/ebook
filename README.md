# E-Book Store Frontend

React frontend for a bookstore web application with customer-facing shopping
flows and admin management pages.

This repository currently contains the frontend side of the project. It expects
a backend API service to be available locally at `http://localhost:8080/api`.

## Features

- Book browsing and ranking pages.
- User registration and login views.
- Cart, order, and profile pages for customers.
- Admin pages for books, users, orders, and consumption rankings.
- Shared request helpers with cookie-based session support.
- Ant Design based UI components and routing.

## Tech Stack

- React 19
- React Router
- Ant Design
- Create React App

## Project Structure

```text
src/
  components/       Shared layout, book list, and router components
  pages/            Customer-facing pages
  pages/admin/      Admin management pages
  service/          API request helpers grouped by domain
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm start
```

The frontend expects API endpoints under:

```text
http://localhost:8080/api
```

## Notes

This is a course/project frontend rather than a standalone production service.
Before making the repository public, confirm that the matching backend contract
can be described safely and that no private deployment details are included.
