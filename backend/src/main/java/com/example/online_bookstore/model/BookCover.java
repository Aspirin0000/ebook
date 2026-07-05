package com.example.online_bookstore.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "book_cover")
public class BookCover {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "book_id")
    private int bookId;

    @Column(name = "base64_string")
    private String coverBase64;

    public BookCover() {
    }

    public BookCover(int book_id, String iconBase64) {
        this.bookId = book_id;
        this.coverBase64 = iconBase64;
    }
}
