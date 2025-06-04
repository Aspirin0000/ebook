package com.example.online_bookstore.repository;


import com.example.online_bookstore.model.Book;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class BookDAO {
    private final JdbcTemplate jdbcTemplate;
    public BookDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
    public List<Book> getAllBooks() {
        String sql = "select * from book";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Book book = new Book();
            book.setId(rs.getInt("book_id"));
            book.setTitle(rs.getString("title"));
            book.setAuthor(rs.getString("author"));
            book.setPrice(rs.getDouble("price"));
            book.setStock(rs.getInt("stock"));
            book.setCategory(rs.getString("category"));
            book.setDescription(rs.getString("description"));
            book.setIsbn(rs.getString("isbn"));
            book.setRating(rs.getDouble("rating"));
            return book;
        });
    }
    public Book getBookById(int id){
        String sql = "select * from book where book_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{id}, (rs, rowNum) -> {
            Book book = new Book();
            book.setId(rs.getInt("book_id"));
            book.setTitle(rs.getString("title"));
            book.setAuthor(rs.getString("author"));
            book.setPrice(rs.getDouble("price"));
            book.setStock(rs.getInt("stock"));
            book.setCategory(rs.getString("category"));
            book.setDescription(rs.getString("description"));
            book.setIsbn(rs.getString("isbn"));
            book.setRating(rs.getDouble("rating"));
            return book;
        });
    }

    public void saveBook(Book book) {
        String sql = "INSERT INTO book (title, author, price, stock, category, description, isbn, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, book.getTitle(), book.getAuthor(), book.getPrice(), book.getStock(), book.getCategory(), book.getDescription(), book.getIsbn(), book.getRating());
    }

    public void updateBook(Book book) {
        String sql = "UPDATE book SET title = ?, author = ?, price = ?, stock = ?, category = ?, description = ?, isbn = ?, rating = ? WHERE book_id = ?";
        jdbcTemplate.update(sql, book.getTitle(), book.getAuthor(), book.getPrice(), book.getStock(), book.getCategory(), book.getDescription(), book.getIsbn(), book.getRating(), book.getId());
    }

    public void deleteBook(int id) {
        String sql = "DELETE FROM book WHERE book_id = ?";
        jdbcTemplate.update(sql, id);
    }
}
