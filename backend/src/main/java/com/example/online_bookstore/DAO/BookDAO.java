package com.example.online_bookstore.DAO;

import com.example.online_bookstore.model.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;


public interface BookDAO {

    List<Book> findAll() ;

    Page<Book> findAll(Pageable pageable) ;

    Page<Book> findByTitleContaining(String keyword, Pageable pageable) ;

    Book findById(Integer id) ;

    Book createBook(Book book, String cover) ;

    void updateCover(Integer bookId, String cover) ;

    Book updateBook(Book book) ;

    void deleteBook(Integer bookId) ;
}
