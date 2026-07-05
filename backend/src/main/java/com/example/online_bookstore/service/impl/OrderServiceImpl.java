package com.example.online_bookstore.service.impl;

import com.example.online_bookstore.DAO.*;
import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.*;
import com.example.online_bookstore.service.CartService;
import com.example.online_bookstore.service.OrderService;
import org.springframework.data.domain.Page;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.Instant;
import java.util.*;

@Service
//@Transactional("transactionManager")
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderDAO orderDao;

    @Autowired
    private OrderItemDAO orderItemDao;

    @Autowired
    private CartDAO cartItemDao;

    @Autowired
    private BookDAO bookDao;

    @Autowired
    private UserDAO userDao;

    @Autowired
    private CartService cartService;


    public GetOrdersDto getOrders(int userId, String keyword, Pageable pageable,
                                  String startTime, String endTime) {
        Instant start = Objects.equals(startTime, "") ? Instant.EPOCH : Instant.parse(startTime + "Z");
        Instant end = Objects.equals(endTime, "") ? Instant.now() : Instant.parse(endTime + "Z");

        // 使用新的DAO方法加载图书信息
        Page<Order> orders = orderDao.findOrdersByUserIdAndKeywordAndCreateAtBetweenWithBooks(userId, keyword, pageable, start, end);

        // 添加调试日志
        // System.out.println("OrderServiceImpl.getOrders() - 获取订单数量: " + orders.getNumberOfElements());
        // for (Order order : orders) {
        //     System.out.println("订单ID: " + order.getId() + ", 总金额: " + order.getTotalPrice());
        //     for (OrderItem item : order.getItems()) {
        //         Book book = item.getBook();
        //         if (book != null) {
        //             System.out.println("  订单项ID: " + item.getId() + ", 图书ID: " + book.getId() + ", 标题: " + book.getTitle());
        //         } else {
        //             System.out.println("  警告: 订单项" + item.getId() + "缺少图书信息!");
        //         }
        //     }
        // }

        return new GetOrdersDto(orders.getTotalElements(), orders.toList());
    }

    public GetOrdersDto getAllOrders(int userId, String keyword, Pageable pageable,
                                     String startTime, String endTime) {
        Instant start = Objects.equals(startTime, "") ? Instant.EPOCH : Instant.parse(startTime + "Z");
        Instant end = Objects.equals(endTime, "") ? Instant.now() : Instant.parse(endTime + "Z");
        User user = userDao.findUserById(userId);
        if(user.getLevel() == 0)throw new IllegalArgumentException("Current user does not have privilege");

        // 使用新的DAO方法加载图书信息
        Page<Order> orders = orderDao.findOrdersByKeywordAndCreateAtBetweenWithBooks(keyword, pageable, start, end);
        return new GetOrdersDto(orders.getTotalElements(), orders.toList());
    }

    @Transactional("transactionManager")
    public String addOrderFromCart(AddOrderFromCartDto addOrderFromCartDto, int userId) throws InterruptedException {
        List<Integer> cartIds = addOrderFromCartDto.getItemIds();
        List<Cart> cartItems = cartItemDao.findByItemIds(cartIds);

        if (cartItems.isEmpty()) {
            throw new IllegalArgumentException("No items in the cart");
        }
        if (cartItems.size() != addOrderFromCartDto.getItemIds().size()) {
            throw new IllegalArgumentException("Some items are not in the cart");
        }
        for (Cart cartItem : cartItems) {
            if (cartItem.getUserId() != userId) {
                throw new IllegalArgumentException("Some items are not in user's cart");
            }
        }

        for (int i = 0; i < cartItems.size(); i++) {
            Cart cartItem = cartItems.get(i);
            Book book = cartItem.getBook();
            checkStock(cartItem, book);
        }

        int totalPrice = cartItems.stream().mapToInt(item -> getTotalPrice(item.getBook().getPrice(), item.getAmount())).sum();
        User user = userDao.findUserById(userId);

        for (int i = 0; i < cartItems.size(); i++) {
            Cart cartItem = cartItems.get(i);
            Book book = cartItem.getBook();
            int number = cartItem.getAmount();
            book.setAmount(book.getAmount() - number);
            bookDao.updateBook(book);
        }


        Order order = new Order(addOrderFromCartDto, userId, totalPrice);
        order = orderDao.addOrder(order);

        int orderId = order.getId();

        List<OrderItem> orderItems = new ArrayList<>();
        for (int i = 0; i < cartItems.size(); i++) {
            Cart cartItem = cartItems.get(i);
            OrderItem orderItem = new OrderItem(cartItem, order);
            orderItems.add(orderItem);
        }

        orderItemDao.addOrderItems(orderItems);
        orderDao.setOrderItems(orderId, orderItems);
        for(int i = 0; i < cartItems.size(); i++) {
            cartItemDao.deleteItem(cartItems.get(i).getId());
        }


        String result = "Add order from cart successfully, order id: " + orderId;

        return result;
    }

    @Transactional("transactionManager")
    public String addOrderFromBook(int bookId, AddOrderFromBookDto addOrderFromBookDto, int userId) throws InterruptedException {
        AddToCartDto addToCartDto = new AddToCartDto(bookId, addOrderFromBookDto.getNumber());
        int itemId = cartService.addToCart(addToCartDto, userId);
        Cart cartItem = cartItemDao.findById(itemId);

        Book book = cartItem.getBook();
        checkStock(cartItem, book);

        int totalPrice = getTotalPrice(cartItem.getBook().getPrice(), cartItem.getAmount());
        //System.out.println("totalPrice: " + totalPrice);
        User user = userDao.findUserById(userId);

        book.setAmount(book.getAmount() - cartItem.getAmount());
        bookDao.updateBook(book);

        Order order = new Order(addOrderFromBookDto, userId, totalPrice);
        Order order1 = orderDao.addOrder(order);
        int orderId = order1.getId();

        OrderItem orderItem = new OrderItem(cartItem, order1);
        orderItemDao.addOrderItem(orderItem);
        List<OrderItem> orderItems = new ArrayList<>();
        orderItems.add(orderItem);
        orderDao.setOrderItems(orderId, orderItems);

        cartItemDao.deleteItem(cartItem.getId());

        String result = "Add order from book successfully, order id: " + orderId;

        return result;
    }

    public List<GetBuyBookDto> getBuyBooks(String startTime, String endTime, int userId) {
        Instant start = Objects.equals(startTime, "") ? Instant.EPOCH : Instant.parse(startTime + "Z");
        Instant end = Objects.equals(endTime, "") ? Instant.now() : Instant.parse(endTime + "Z");
        List<Order> orders = orderDao.findOrdersByCreateAtBetweenAndUserId(start, end, userId);
        Map<Book, Integer> BookNum = new HashMap<>();
        Map<Book, Integer> BookPrice = new HashMap<>();

        for (Order order : orders) {
            List<OrderItem> orderItems = order.getItems();
            for (OrderItem orderItem : orderItems) {
                Book book = orderItem.getBook();
                Integer number = orderItem.getAmount();
                Integer price = orderItem.getPrice();
                if (BookNum.containsKey(book)) {
                    BookNum.put(book, BookNum.get(book) + number);
                    BookPrice.put(book, BookPrice.get(book) + price * number);
                } else {
                    BookNum.put(book, number);
                    BookPrice.put(book, price * number);
                }
            }
        }

        List<GetBuyBookDto> result = new ArrayList<>();
        for (Map.Entry<Book, Integer> entry : BookNum.entrySet()) {
            Book book = entry.getKey();
            Integer number = entry.getValue();
            Integer price = BookPrice.get(book);
            result.add(new GetBuyBookDto(book, price, number));
        }
        return result;
    }

    public void checkStock(Cart cartItem, Book book) {
        int stock = book.getAmount();
        int number = cartItem.getAmount();
        if (stock < number) {
            throw new IllegalArgumentException("Book " + book.getTitle() + " is out of stock");
        }
    }


    private int getTotalPrice(Integer price, Integer number) {
        return price * number;
    }
}
