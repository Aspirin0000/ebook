package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.model.OrderDetail;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class OrderDetailDAO {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public OrderDetailDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<OrderDetail> getAllOrderDetails() {
        String sql = "SELECT * FROM order_detail";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            OrderDetail orderDetail = new OrderDetail();
            orderDetail.setDetailId(rs.getInt("detail_id"));
            orderDetail.setOrderId(rs.getInt("order_id"));
            orderDetail.setBookId(rs.getInt("book_id"));
            orderDetail.setQuantity(rs.getInt("quantity"));
            orderDetail.setPrice(rs.getDouble("price"));
            orderDetail.setOriginalPrice(rs.getDouble("book_original_price"));
            return orderDetail;
        });
    }


    public OrderDetail getOrderDetailById(int detailId) {
        String sql = "SELECT * FROM order_detail WHERE detail_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{detailId}, (rs, rowNum) -> {
            OrderDetail orderDetail = new OrderDetail();
            orderDetail.setDetailId(rs.getInt("detail_id"));
            orderDetail.setOrderId(rs.getInt("order_id"));
            orderDetail.setBookId(rs.getInt("book_id"));
            orderDetail.setQuantity(rs.getInt("quantity"));
            orderDetail.setPrice(rs.getDouble("price"));
            orderDetail.setOriginalPrice(rs.getDouble("book_original_price"));
            return orderDetail;
        });
    }

    public OrderDetail getOrderDetailByOrderId(int OrderId) {
        String sql = "SELECT * FROM order_detail WHERE order_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{OrderId}, (rs, rowNum) -> {
            OrderDetail orderDetail = new OrderDetail();
            orderDetail.setDetailId(rs.getInt("detail_id"));
            orderDetail.setOrderId(rs.getInt("order_id"));
            orderDetail.setBookId(rs.getInt("book_id"));
            orderDetail.setQuantity(rs.getInt("quantity"));
            orderDetail.setPrice(rs.getDouble("price"));
            orderDetail.setOriginalPrice(rs.getDouble("book_original_price"));
            return orderDetail;
        });
    }


    public void saveOrderDetail(OrderDetail orderDetail) {
        String sql = "INSERT INTO order_detail (order_id, book_id, quantity, price, book_original_price) VALUES (?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, orderDetail.getOrderId(), orderDetail.getBookId(), orderDetail.getQuantity(), orderDetail.getPrice(), orderDetail.getOriginalPrice());
    }


    public void updateOrderDetail(OrderDetail orderDetail) {
        String sql = "UPDATE order_detail SET order_id = ?, book_id = ?, quantity = ?, price = ?, book_original_price = ? WHERE detail_id = ?";
        jdbcTemplate.update(sql, orderDetail.getOrderId(), orderDetail.getBookId(), orderDetail.getQuantity(), orderDetail.getPrice(), orderDetail.getOriginalPrice(), orderDetail.getDetailId());
    }


    public void deleteOrderDetail(int detailId) {
        String sql = "DELETE FROM order_detail WHERE detail_id = ?";
        jdbcTemplate.update(sql, detailId);
    }
}