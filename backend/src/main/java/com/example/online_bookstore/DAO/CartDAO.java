package com.example.online_bookstore.DAO;


import com.example.online_bookstore.model.Cart;

import java.util.List;

public interface CartDAO {

    List<Cart> findAllInCartByUserId(Integer userId) ;

    List<Cart> findAllInCartByUserIdAndKeyword(Integer userId, String keyword) ;

    Cart findById(Integer id) ;

    List<Cart> findByItemIds(List<Integer> cartIds) ;

    Cart addItem(Cart cart) ;

    Cart updateCartItemNumber(Cart cart, Integer number) ;

    void deleteItem(Integer id) ;

}