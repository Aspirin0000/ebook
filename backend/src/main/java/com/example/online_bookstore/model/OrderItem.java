package com.example.online_bookstore.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "order_item")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    // 添加关联到Order实体
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    private Order order;

    @ManyToOne
    @JoinColumn(name = "book_id")
    private Book book;

    @Column(name = "price")
    private int price;

    @Column(name = "amount")
    private int amount;


    public OrderItem(Book book, Order order, int price, int amount) {
        this.book = book;
        this.order = order;
        this.price = price;
        this.amount = amount;
    }

    public OrderItem() {

    }

    public OrderItem(Cart cartItem, Order order) {
        this.order = order;
        this.book = cartItem.getBook();
        this.amount = cartItem.getAmount();
        this.price = cartItem.getBook().getPrice();
    }
}