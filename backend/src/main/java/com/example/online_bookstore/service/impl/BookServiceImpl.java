package com.example.online_bookstore.service.impl;

import com.example.online_bookstore.DAO.BookDAO;
import com.example.online_bookstore.DAO.OrderDAO;
import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.model.OrderItem;
import com.example.online_bookstore.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Pageable;
import java.time.Instant;
import java.util.*;

@Service
public class BookServiceImpl implements BookService {

    @Autowired
    private BookDAO bookDAO;

    @Autowired
    private OrderDAO orderDAO;


    public GetBooksDto getAllBooks(String keyword, Pageable pageable) {
        if (Objects.equals(keyword, "")) {
            Page<Book> books = bookDAO.findAll(pageable);
            return new GetBooksDto(books.getTotalElements(), books.get().toList());
        } else {
            Page<Book> books = bookDAO.findByTitleContaining(keyword, pageable);
            return new GetBooksDto(books.getTotalElements(), books.get().toList());
        }
    }

    public Book getBookById(Integer id) {
        return bookDAO.findById(id);
    }


    public ResponseDto createBook(CreateBookDto createBookDto) {
        Book book = new Book(createBookDto.getTitle(), createBookDto.getAuthor(), createBookDto.getDescription(),
                createBookDto.getIsbn(), createBookDto.getPrice(),0, createBookDto.getStock(), true);

        bookDAO.createBook(book, createBookDto.getCover());
        System.out.println("Book" + book.getTitle() + " added successfully");
        return new ResponseDto(true, "Book added successfully");
    }

    public List<GetRankBookDto> getRankBooks(String startTime, String endTime, Integer topNumber) {
        Instant start = Objects.equals(startTime, "") ? Instant.EPOCH : Instant.parse(startTime + "Z");
        Instant end = Objects.equals(endTime, "") ? Instant.now() : Instant.parse(endTime + "Z");
        List<Order> orders = orderDAO.findOrdersByCreateAtBetween(start, end);
        Map<String, Integer> rankBooks = new HashMap<>();

        for (Order order : orders) {
            List<OrderItem> orderItems = order.getItems();
            for (OrderItem orderItem : orderItems) {
                String title = orderItem.getBook().getTitle();
                Integer number = orderItem.getAmount();
                if (rankBooks.containsKey(title)) {
                    rankBooks.put(title, rankBooks.get(title) + number);
                } else {
                    rankBooks.put(title, number);
                }
            }
        }

        List<GetRankBookDto> result = new ArrayList<>();
        rankBooks.entrySet().stream()
                .sorted((o1, o2) -> o2.getValue().compareTo(o1.getValue()))
                .limit(topNumber)
                .forEach(entry -> result.add(new GetRankBookDto(entry.getKey(), entry.getValue())));
        return result;
    }

    public ResponseDto updateCover(Integer id, String cover) {
        bookDAO.updateCover(id, cover);
        System.out.println("Cover updated successfully");
        return new ResponseDto(true, "Cover updated successfully");
    }

    public ResponseDto updateBook(Integer id, EditBookDto editBookDto) {
        Book book = bookDAO.findById(id);
        if (book == null) {
            return new ResponseDto(false, "Book not found");
        }
        book.setTitle(editBookDto.getTitle());
        book.setAuthor(editBookDto.getAuthor());
        book.setDescription(editBookDto.getDescription());
        book.setIsbn(editBookDto.getIsbn());
        book.setPrice(editBookDto.getPrice());
        book.setAmount(editBookDto.getStock());

        bookDAO.updateBook(book);
        return new ResponseDto(true, "Book updated successfully");
    }

    public ResponseDto deleteBook(Integer id) {
        Book book = bookDAO.findById(id);
        if (book == null) {
            return new ResponseDto(false, "Book not found");
        }

        try {
            bookDAO.deleteBook(id);
            return new ResponseDto(true, "Book deleted successfully");
        } catch (Exception e) {
            return new ResponseDto(false, "Delete failed: " + e.getMessage());
        }
    }
}
