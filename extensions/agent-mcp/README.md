# Agent MCP Extension

This optional source exposes read-only bookstore queries through an MCP server.
It is intended for local agent experiments where a model can inspect catalog
data without receiving direct database credentials in the prompt.

Copy `.env.example` to `.env` locally before running. Do not commit `.env`.

```bash
cd extensions/agent-mcp
python -m venv .venv
. .venv/bin/activate
pip install -e .
python ebookstore_mcp.py
```

The tools are intentionally read-only:

- `search_books`
- `get_book_by_id`
- `get_books_statistics`
