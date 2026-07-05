package com.example.online_bookstore.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "cart")
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "user_id")
    private int userId;

    @ManyToOne
    @JoinColumn(name = "book_id")
    private Book book;

    @Column(name = "amount")
    private int amount;

    public Cart() {
    }


    public Cart(Book book, int buyNumber, int userId) {
        this.userId = userId;
        this.book = book;
        this.amount = buyNumber;
    }
}
