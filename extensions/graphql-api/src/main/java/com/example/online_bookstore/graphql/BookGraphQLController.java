package com.example.online_bookstore.graphql;

import java.util.List;

import com.example.online_bookstore.DTO.GetBooksDto;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.service.BookService;
import org.springframework.data.domain.PageRequest;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

@Controller
public class BookGraphQLController {

    private final BookService bookService;

    public BookGraphQLController(BookService bookService) {
        this.bookService = bookService;
    }

    @QueryMapping
    public BookPage searchBooksByTitle(
            @Argument String keyword,
            @Argument Integer pageIndex,
            @Argument Integer pageSize) {
        int page = pageIndex == null ? 0 : pageIndex;
        int size = pageSize == null ? 10 : pageSize;
        GetBooksDto result = bookService.getAllBooks(keyword, PageRequest.of(page, size));
        return new BookPage(result.getTotal(), result.getBooks());
    }

    @QueryMapping
    public Book bookById(@Argument String id) {
        return bookService.getBookById(Integer.parseInt(id));
    }

    public record BookPage(Long total, List<Book> books) {
    }
}
