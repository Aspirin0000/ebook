package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.model.Order;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public class OrderDAO {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public OrderDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Order> getOrdersByUserId(int userId) {
        String sql = "SELECT * FROM `order` WHERE user_id = ?";
        return jdbcTemplate.query(sql, new Object[]{userId}, (rs, rowNum) -> {
            Order order = new Order();
            order.setOrderId(rs.getInt("order_id"));
            order.setUserId(rs.getInt("user_id"));
            order.setOrderAmount(rs.getInt("order_amount"));
            order.setOrderStatus(rs.getString("order_status"));
            order.setOrderDate(rs.getTimestamp("create_time").toLocalDateTime());
            order.setUpdateDate(rs.getTimestamp("update_time").toLocalDateTime());
            return order;
        });
    }



    public Order getOrderById(int orderId) {
        String sql = "SELECT * FROM `order` WHERE order_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{orderId}, (rs, rowNum) -> {
            Order order = new Order();
            order.setOrderId(rs.getInt("order_id"));
            order.setUserId(rs.getInt("user_id"));
            order.setOrderAmount(rs.getInt("order_amount"));
            order.setOrderStatus(rs.getString("order_status"));
            order.setOrderDate(rs.getTimestamp( "create_time").toLocalDateTime());
            order.setUpdateDate(rs.getTimestamp("update_time").toLocalDateTime());
            return order;
        });
    }


    public void saveOrder(Order order) {
        String sql = "INSERT INTO `order` (user_id, order_amount, order_status, create_time, update_time) VALUES (?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, order.getUserId(), order.getOrderAmount(), order.getOrderStatus(), order.getOrderDate(), order.getUpdateDate());
    }


    public void updateOrder(Order order) {
        String sql = "UPDATE `order` SET user_id = ?, order_amount = ?, order_status = ?, update_time = ? WHERE order_id = ?";
        jdbcTemplate.update(sql, order.getUserId(), order.getOrderAmount(), order.getOrderStatus(), order.getUpdateDate(), order.getOrderId());
    }


    public void deleteOrder(int orderId) {
        String sql = "DELETE FROM `order` WHERE order_id = ?";
        jdbcTemplate.update(sql, orderId);
    }
}