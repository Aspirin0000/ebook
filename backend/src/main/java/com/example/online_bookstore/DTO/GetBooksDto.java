package com.example.online_bookstore.DTO;

import com.example.online_bookstore.model.Book;
import lombok.Data;
import lombok.Getter;

import java.util.List;

@Data
@Getter
public class GetBooksDto {
    private long total;
    private List<Book> books;

    public GetBooksDto() {
    }

    public GetBooksDto(long total, List<Book> books) {
        this.total = total;
        this.books = books;
    }
}
