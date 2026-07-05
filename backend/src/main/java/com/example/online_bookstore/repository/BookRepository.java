package com.example.online_bookstore.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import java.util.List;

import com.example.online_bookstore.model.Book;

@Repository
public interface BookRepository extends JpaRepository<Book, Integer> {
    List<Book> findByTitleContaining(String keyword);

    Page<Book> findByTitleContaining(String keyword, Pageable pageable);
}
