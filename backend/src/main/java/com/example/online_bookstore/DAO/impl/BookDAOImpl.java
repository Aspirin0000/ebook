package com.example.online_bookstore.DAO.impl;

import com.example.online_bookstore.DAO.BookDAO;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.BookCover;
import com.example.online_bookstore.repository.BookCoverRepository;
import com.example.online_bookstore.repository.BookRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class BookDAOImpl implements BookDAO {
    @Autowired
    private BookRepository bookRepository;
    @Autowired
    private BookCoverRepository bookCoverRepository;

    public List<Book> findAll()
    {
        List<Book> books = bookRepository.findAll();
        for(Book book : books)
        {
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> {book.setCover(bookCover.getCoverBase64());});
        }
        return books;
    }

    public Page<Book> findAll(Pageable pageable)
    {
        Page<Book> books = bookRepository.findAll(pageable);
        for(Book book : books)
        {
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> {book.setCover(bookCover.getCoverBase64());});
        }
        return books;
    }

    public Page<Book> findByTitleContaining(String keyword, Pageable pageable)
    {
        Page<Book> books = bookRepository.findByTitleContaining(keyword, pageable);
        for(Book book : books)
        {
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> {book.setCover(bookCover.getCoverBase64());});
        }
        return books;
    }

    public Book findById(Integer id)
    {
        Book book;
        book = bookRepository.findById(id).orElse(null);
        if (book != null) {
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> book.setCover(bookCover.getCoverBase64()));
        }
        return book;
    }

    public Book createBook(Book book, String cover)
    {
        book = bookRepository.save(book);
        bookCoverRepository.save(new BookCover(book.getId(), cover));
        return book;
    }

    public void updateCover(Integer bookId, String cover)
    {
        BookCover bookCover = bookCoverRepository.findByBookId(bookId).orElse(null);
        if (bookCover != null) {
            bookCover.setCoverBase64(cover);
        } else {
            bookCover = new BookCover(bookId, cover);
        }
        bookCoverRepository.save(bookCover);
    }
    //这里更新其他信息但没更新封面
    public Book updateBook(Book book)
    {
        bookRepository.findById(book.getId())
                .orElseThrow(() -> new EntityNotFoundException("Book not found"));
        return bookRepository.save(book);
    }

    public void deleteBook(Integer bookId)
    {
        bookRepository.findById(bookId)
                .orElseThrow(() -> new EntityNotFoundException("Book not found"));
        bookCoverRepository.deleteByBookId(bookId);
        bookRepository.deleteById(bookId);
    }
}
