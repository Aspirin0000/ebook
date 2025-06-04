package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.model.UserAuth;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class CartDAO {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public CartDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<Cart> getCartsByUserId(int userId) {
        String sql = "SELECT * FROM cart WHERE user_id = ?";
        return jdbcTemplate.query(sql, new Object[]{userId}, (rs, rowNum) -> {
            Cart cart = new Cart();
            cart.setCartId(rs.getInt("cart_id"));
            cart.setUserId(rs.getInt("user_id"));
            cart.setBookId(rs.getInt("book_id"));
            cart.setQuantity(rs.getInt("quantity"));
            cart.setDateTime(rs.getTimestamp("add_time").toLocalDateTime());
            return cart;
        });
    }

    public Cart getCartById(int cartId) {
        String sql = "SELECT * FROM cart WHERE cart_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{cartId},(rs, rowNum) -> {
            Cart cart = new Cart();
            cart.setCartId(rs.getInt("cart_id"));
            cart.setUserId(rs.getInt("user_id"));
            cart.setBookId(rs.getInt("book_id"));
            cart.setQuantity(rs.getInt("quantity"));
            cart.setDateTime(rs.getTimestamp("add_time").toLocalDateTime());
            return cart;
        });
    }


    public void saveCart(Cart cart) {
        String sql = "INSERT INTO cart (user_id, book_id, quantity, add_time) VALUES (?, ?, ?, ?)";
        jdbcTemplate.update(sql, cart.getUserId(), cart.getBookId(), cart.getQuantity(), cart.getDateTime());
    }


    public void updateCart(Cart cart) {
        String sql = "UPDATE cart SET user_id = ?, book_id = ?, quantity = ?, add_time = ? WHERE cart_id = ?";
        jdbcTemplate.update(sql, cart.getUserId(), cart.getBookId(), cart.getQuantity(), cart.getDateTime(), cart.getCartId());
    }


    public void deleteCart(int cartId) {
        String sql = "DELETE FROM cart WHERE cart_id = ?";
        jdbcTemplate.update(sql, cartId);
    }
}