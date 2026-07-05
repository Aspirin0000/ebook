package com.example.online_bookstore.DAO.impl;

import com.example.online_bookstore.DAO.CartDAO;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.repository.BookCoverRepository;
import com.example.online_bookstore.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class CartDAOImpl implements CartDAO {
    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private BookCoverRepository bookCoverRepository;

    public List<Cart> findAllInCartByUserId(Integer userId)
    {
        List<Cart> carts = cartRepository.findAllByUserIdOrderByIdDesc(userId);
        for(Cart cart : carts)
        {
            Book book = cart.getBook();
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> book.setCover(bookCover.getCoverBase64()));
            cart.setBook(book); //触发懒加载 + 传封面
        }
        return carts;
    }

    public List<Cart> findAllInCartByUserIdAndKeyword(Integer userId, String keyword)
    {
        List<Cart> carts = cartRepository.findAllByUserIdAndBookTitleContaining(userId, keyword);
        for(Cart cart : carts)
        {
            Book book = cart.getBook();
            bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> book.setCover(bookCover.getCoverBase64()));
            cart.setBook(book); //触发懒加载 + 传封面
        }
        return carts;
    }

    public Cart findById(Integer id)
    {
        return cartRepository.findById(id).orElse(null);
    }

    public List<Cart> findByItemIds(List<Integer> cartIds)
    {
        return cartRepository.findByIdIn(cartIds);
    }

    public Cart addItem(Cart cart)
    {
        return cartRepository.save(cart);
    }

    public Cart updateCartItemNumber(Cart cart, Integer number)
    {
        cart.setAmount(number);
        return cartRepository.save(cart);
    }

    public void deleteItem(Integer id) {
        cartRepository.deleteById(id);
    }
}
