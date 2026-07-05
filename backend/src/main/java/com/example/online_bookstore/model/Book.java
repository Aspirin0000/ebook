package com.example.online_bookstore.model;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "book")
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "title")
    private String title;

    @Column(name = "author")
    private String author;

    @Column(name = "description")
    private String description;

    @Column(name = "price")
    private int price;

    @Column(name = "isbn")
    private String isbn;

    @Column(name = "amount")
    private int amount;

    @Transient
    private String cover;

    public Book() {}


    public Book(String title, String author, String description, String isbn, int price, int i, int stock, boolean b) {
        this.amount = stock;
        this.isbn = isbn;
        this.price = price;
        this.description = description;
        this.author = author;
        this.title = title;
    }
}
