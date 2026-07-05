from __future__ import annotations

import os
from typing import Optional

import pymysql
from dotenv import load_dotenv
from mcp.server.fastmcp import FastMCP
from pymysql import MySQLError

load_dotenv()

mcp = FastMCP("E-Book Store")

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", ""),
    "database": os.getenv("DB_NAME", "online_bookstore"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "charset": "utf8mb4",
}


def get_db_connection():
    try:
        return pymysql.connect(**DB_CONFIG)
    except MySQLError as exc:
        raise RuntimeError(f"Database connection failed: {exc}") from exc


@mcp.tool()
async def search_books(
    title: Optional[str] = None,
    author: Optional[str] = None,
    isbn: Optional[str] = None,
    limit: int = 10,
) -> str:
    """Search books by title, author, or ISBN."""
    conditions: list[str] = []
    params: list[object] = []

    if title:
        conditions.append("title LIKE %s")
        params.append(f"%{title}%")
    if author:
        conditions.append("author LIKE %s")
        params.append(f"%{author}%")
    if isbn:
        conditions.append("isbn = %s")
        params.append(isbn)

    where_clause = " AND ".join(conditions) if conditions else "1=1"
    params.append(max(1, min(limit, 50)))

    query = f"""
        SELECT id, title, author, isbn, price, amount
        FROM book
        WHERE {where_clause}
        ORDER BY title
        LIMIT %s
    """

    connection = get_db_connection()
    try:
        with connection.cursor(pymysql.cursors.DictCursor) as cursor:
            cursor.execute(query, params)
            books = cursor.fetchall()
    finally:
        connection.close()

    if not books:
        return "No matching books found."

    lines = []
    for book in books:
        lines.append(
            f"{book['id']}: {book['title']} by {book['author']} "
            f"(ISBN {book['isbn']}, price {book['price']}, stock {book['amount']})"
        )
    return "\n".join(lines)


@mcp.tool()
async def get_book_by_id(book_id: int) -> str:
    """Return one book by id."""
    connection = get_db_connection()
    try:
        with connection.cursor(pymysql.cursors.DictCursor) as cursor:
            cursor.execute(
                """
                SELECT id, title, author, description, isbn, price, amount
                FROM book
                WHERE id = %s
                """,
                (book_id,),
            )
            book = cursor.fetchone()
    finally:
        connection.close()

    if not book:
        return f"No book found for id={book_id}."

    return (
        f"{book['id']}: {book['title']} by {book['author']}\n"
        f"ISBN: {book['isbn']}\n"
        f"Price: {book['price']}\n"
        f"Stock: {book['amount']}\n"
        f"Description: {book.get('description') or 'No description'}"
    )


@mcp.tool()
async def get_books_statistics() -> str:
    """Return basic catalog statistics."""
    connection = get_db_connection()
    try:
        with connection.cursor(pymysql.cursors.DictCursor) as cursor:
            cursor.execute(
                """
                SELECT
                  COUNT(*) AS total_books,
                  COALESCE(SUM(amount), 0) AS total_stock,
                  COUNT(DISTINCT author) AS total_authors,
                  COALESCE(MIN(price), 0) AS min_price,
                  COALESCE(MAX(price), 0) AS max_price,
                  COALESCE(AVG(price), 0) AS avg_price
                FROM book
                """
            )
            stats = cursor.fetchone()
    finally:
        connection.close()

    return (
        f"Books: {stats['total_books']}\n"
        f"Stock: {stats['total_stock']}\n"
        f"Authors: {stats['total_authors']}\n"
        f"Price range: {stats['min_price']} - {stats['max_price']}\n"
        f"Average price: {stats['avg_price']:.2f}"
    )


def main() -> None:
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
