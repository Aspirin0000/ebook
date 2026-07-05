package com.example.online_bookstore.service.impl;

import com.example.online_bookstore.DAO.CartDAO;
import com.example.online_bookstore.DAO.OrderItemDAO;
import com.example.online_bookstore.DTO.AddToCartDto;
import com.example.online_bookstore.DTO.ResponseDto;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.model.OrderItem;
import com.example.online_bookstore.service.BookService;
import com.example.online_bookstore.service.CartService;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Objects;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartDAO cartItemDao;

    @Autowired
    private BookService bookService;

    public List<Cart> getCart(int userId, String keyword) {
        if (Objects.equals(keyword, ""))  {
            return cartItemDao.findAllInCartByUserId(userId);
        } else {
            return cartItemDao.findAllInCartByUserIdAndKeyword(userId, keyword);
        }
    }

    @Transactional("transactionManager")
    public int addToCart(AddToCartDto addToCartDto, int userId) {
        int bookId = addToCartDto.getBookId();
        Book book = bookService.getBookById(bookId);

        int buyNumber = addToCartDto.getNumber();
        checkBookAndNumber(book, buyNumber);

        List<Cart> cartItems = cartItemDao.findAllInCartByUserId(userId);
        for (Cart cartItem : cartItems) {
            if (cartItem.getBook().getId() == bookId) {
                throw new IllegalArgumentException("Book already in cart");
            }
        }

        Cart cartItem = new Cart(book, buyNumber, userId);
        cartItemDao.addItem(cartItem);
        return cartItem.getId();
    }

    @Transactional("transactionManager")
    public ResponseDto changeNumber(int id, int number, int userId) {
        Cart cartItem = cartItemDao.findById(id);
        Book book = cartItem.getBook();

        checkCartItem(cartItem, userId);
        checkBookAndNumber(book, number);

        cartItemDao.updateCartItemNumber(cartItem, number);
        System.out.println("Cart Number changed successfully");
        return new ResponseDto(true, "Number changed successfully");
    }

    @Transactional("transactionManager")
    public ResponseDto deleteItem(int id, int userId) {
        Cart cartItem = cartItemDao.findById(id);

        checkCartItem(cartItem, userId);

        cartItemDao.deleteItem(id);
        System.out.println("Item deleted successfully");
        return new ResponseDto(true, "Item deleted successfully");
    }

    public void checkCartItem(Cart cartItem, int userId) {
        if (cartItem.getUserId() != userId) {
            throw new IllegalArgumentException("Item does not belong to user");
        }
    }

    public void checkBookAndNumber(Book book, int number) {
        if (book == null) {
            throw new NoSuchElementException("Book not found");
        }
        if (number <= 0) {
            throw new IllegalArgumentException("Number should be greater than 0");
        }
        if (book.getAmount() < number) {
            throw new IllegalArgumentException("Not enough stock");
        }
    }

}
