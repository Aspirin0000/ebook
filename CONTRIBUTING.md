# Contributing

Contributions are welcome for documentation, UI polish, API compatibility, and
test coverage.

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Before opening a pull request, run:

```bash
npm run build
npm audit --audit-level=high
```

## Development Guidelines

- Keep API calls inside `src/service/`.
- Keep route-level screens inside `src/pages/`.
- Keep shared UI components inside `src/components/`.
- Do not commit private backend URLs, credentials, database dumps, or local IDE state.
- Preserve the backend authorization boundary: frontend route guards are not security controls.

## Pull Request Checklist

- The project builds with `npm run build`.
- New environment variables are documented in `.env.example`.
- API shape changes are reflected in `docs/api-contract.md`.
- User-facing text and table states still make sense without seeded backend data.
