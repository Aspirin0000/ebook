package com.example.online_bookstore.service;

import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.repository.CartDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartDAO cartDAO;

    public List<Cart> getCartsByUserId(int userId) {
        return cartDAO.getCartsByUserId(userId);
    }

    public void saveCart(Cart cart) {
        cartDAO.saveCart(cart);
    }

    public void updateCart(Cart cart) {
        cartDAO.updateCart(cart);
    }

    public void deleteCart(int cartId) {
        cartDAO.deleteCart(cartId);
    }
}