package com.example.online_bookstore.service;

import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.DAO.BookDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;


public interface BookService {

    GetBooksDto getAllBooks(String keyword, Pageable pageable);

    Book getBookById(Integer id);

    ResponseDto createBook(CreateBookDto createBookDto);

    List<GetRankBookDto> getRankBooks(String startTime, String endTime, Integer topNumber);

    ResponseDto updateCover(Integer id, String cover);

    ResponseDto updateBook(Integer id, EditBookDto editBookDto);

    ResponseDto deleteBook(Integer id);

}
