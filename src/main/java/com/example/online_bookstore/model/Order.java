package com.example.online_bookstore.model;

import java.time.LocalDateTime;

public class Order {
    private int orderId;
    private int userId;
    private int orderAmount;
    private String orderStatus;
    private LocalDateTime orderDate;
    private LocalDateTime updateDate;
    public Order() {};

    public Order(int orderId, int userId, int orderAmount, String orderStatus, LocalDateTime orderDate, LocalDateTime updateDate) {
        this.orderId = orderId;
        this.userId = userId;
        this.orderAmount = orderAmount;
        this.orderStatus = orderStatus;
        this.orderDate = orderDate;
        this.updateDate = updateDate;
    }

    public int getOrderId() {
        return orderId;
    }

    public void setOrderId(int orderId) {
        this.orderId = orderId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getOrderAmount() {
        return orderAmount;
    }

    public void setOrderAmount(int orderAmount) {
        this.orderAmount = orderAmount;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }

    public String getOrderStatus() {
        return orderStatus;
    }

    public void setOrderStatus(String orderStatus) {
        this.orderStatus = orderStatus;
    }

    public LocalDateTime getUpdateDate() {
        return updateDate;
    }

    public void setUpdateDate(LocalDateTime updateDate) {
        this.updateDate = updateDate;
    }
}
