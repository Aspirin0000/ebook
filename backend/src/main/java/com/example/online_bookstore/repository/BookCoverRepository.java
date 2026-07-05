package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.BookCover;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BookCoverRepository extends JpaRepository<BookCover, Integer> {


    Optional<BookCover> findByBookId(int bookId);

    boolean existsByBookId(int bookId);

    void deleteByBookId(Integer bookId);
}