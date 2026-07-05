package com.example.online_bookstore.service;

import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.Order;
import org.springframework.data.domain.Pageable;


import java.util.List;

public interface OrderService {
    String addOrderFromCart(AddOrderFromCartDto addOrderFromCartDto, int userId) throws InterruptedException;

    String addOrderFromBook(int bookId, AddOrderFromBookDto addOrderFromBookDto, int userId) throws InterruptedException;

    GetOrdersDto getOrders(int userId, String keyword, Pageable pageable, String startTime, String endTime);

    GetOrdersDto getAllOrders(int userId, String keyword, Pageable pageable, String startTime, String endTime);

    List<GetBuyBookDto> getBuyBooks(String startTime, String endTime, int userId);
}
