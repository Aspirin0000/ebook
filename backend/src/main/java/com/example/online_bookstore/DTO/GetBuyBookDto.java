package com.example.online_bookstore.DTO;

import com.example.online_bookstore.model.Book;
import lombok.Data;

@Data
public class GetBuyBookDto {
    Book book;
    int price;
    int number;

    public GetBuyBookDto(Book book, int price, int number) {
        this.book = book;
        this.price = price;
        this.number = number;
    }
}
