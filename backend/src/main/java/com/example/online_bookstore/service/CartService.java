package com.example.online_bookstore.service;

import com.example.online_bookstore.DTO.AddToCartDto;
import com.example.online_bookstore.DTO.ResponseDto;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.model.OrderItem;

import java.util.List;

public interface CartService {
    List<Cart> getCart(int userId, String keyword) ;

    int addToCart(AddToCartDto addToCartDto, int userId) ;
    ResponseDto changeNumber(int id, int number, int userId) ;

    ResponseDto deleteItem(int id, int userId) ;

    void checkCartItem(Cart cartItem, int userId) ;

    void checkBookAndNumber(Book book, int number);
}
