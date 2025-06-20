package com.example.online_bookstore.model;

import java.time.LocalDateTime;

public class Cart {
    private int cartId;
    private int userId;
    private int bookId;
    private int quantity;
    private LocalDateTime dateTime;
    public Cart() {}
    public Cart(int cartId, int userId, int bookId, int quantity, LocalDateTime dateTime) {
        this.cartId = cartId;
        this.userId = userId;
        this.bookId = bookId;
        this.quantity = quantity;
        this.dateTime = dateTime;
    }

    public int getCartId() {
        return cartId;
    }

    public void setCartId(int cartId) {
        this.cartId = cartId;
    }

    public int getBookId() {
        return bookId;
    }

    public void setBookId(int bookId) {
        this.bookId = bookId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public LocalDateTime getDateTime() {
        return dateTime;
    }

    public void setDateTime(LocalDateTime dateTime) {
        this.dateTime = dateTime;
    }
}
