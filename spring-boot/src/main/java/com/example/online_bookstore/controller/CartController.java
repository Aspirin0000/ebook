package com.example.online_bookstore.controller;

import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/carts")
public class CartController {

    @Autowired
    private CartService cartService;


    @GetMapping("/user/{userId}")
    public List<Cart> getCartsByUserId(@PathVariable int userId) {
        return cartService.getCartsByUserId(userId);
    }

    @PostMapping
    public void saveCart(@RequestBody Cart cart) {
        cartService.saveCart(cart);
    }

    @PutMapping("/{cartId}")
    public void updateCart(@PathVariable int cartId, @RequestBody Cart cart) {
        cart.setCartId(cartId);
        cartService.updateCart(cart);
    }

    @DeleteMapping("/{cartId}")
    public void deleteCart(@PathVariable int cartId) {
        cartService.deleteCart(cartId);
    }
}