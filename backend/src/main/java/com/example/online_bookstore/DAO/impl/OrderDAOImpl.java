package com.example.online_bookstore.DAO.impl;

import com.example.online_bookstore.DAO.OrderDAO;
import com.example.online_bookstore.model.Book;
import com.example.online_bookstore.model.OrderItem;
import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.repository.BookCoverRepository;
import com.example.online_bookstore.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;

@Component
public class OrderDAOImpl implements OrderDAO {
    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private BookCoverRepository bookCoverRepository;

    private List<Order> getCoverForOrderList(List<Order> orderList) {
        for (Order order : orderList) {
            List<OrderItem> items = order.getItems();
            for (OrderItem item : order.getItems()) {
                Book book = item.getBook();
                bookCoverRepository.findByBookId(book.getId()).ifPresent(bookCover -> book.setCover(bookCover.getCoverBase64()));
                item.setBook(book);
            }
        }
        return orderList;
    }
    private Page<Order> getCoverForOrderPage(Page<Order> orderPage) {
        for (Order order : orderPage) {
            List<OrderItem> items = order.getItems();
            for (OrderItem item : order.getItems()) {
                Book book = item.getBook();
                bookCoverRepository.findById(book.getId()).ifPresent(bookCover -> book.setCover(bookCover.getCoverBase64()));
                item.setBook(book);
            }
        }
        return orderPage;
    }


    // 添加JOIN FETCH查询加载图书信息
    public Page<Order> findOrdersByUserIdAndKeywordAndCreateAtBetweenWithBooks(@Param("userId") Integer userId, @Param("keyword") String keyword, Pageable pageable,
                                                               @Param("startTime") Instant startTime, @Param("endTime") Instant endTime)
    {
        //System.out.println("调用findAllByUserIdAndKeywordAndCreateAtBetweenWithBooks查询方法");
        Page<Order> orders = orderRepository.findAllByUserIdAndKeywordAndCreateAtBetweenWithBooks(userId, keyword, startTime, endTime, pageable);
        //System.out.println("获取到订单数量: " + orders.getNumberOfElements());

        for (Order order : orders) {
            //System.out.println("订单ID: " + order.getId());
            List<OrderItem> items = order.getItems();
            //System.out.println("订单项数量: " + items.size());

            for (OrderItem item : items) {
                Book book = item.getBook();
                if (book != null) {
                    //System.out.println("图书信息 - ID: " + book.getId() + ", 标题: " + book.getTitle());
                } else {
                    //System.out.println("警告: 订单项" + item.getId() + "缺少图书信息!");
                }
            }
        }

        return getCoverForOrderPage(orders);
    }

    public Page<Order> findOrdersByKeywordAndCreateAtBetweenWithBooks(@Param("keyword") String keyword, Pageable pageable,
                                                      @Param("startTime") Instant startTime, @Param("endTime") Instant endTime)
    {
        return getCoverForOrderPage(orderRepository.findAllByKeywordAndCreateAtBetweenWithBooks(keyword, startTime, endTime, pageable));
    }

    // 保留原始方法作为重载
    public Page<Order> findOrdersByUserIdAndKeywordAndCreateAtBetween(@Param("userId") Integer userId, @Param("keyword") String keyword, Pageable pageable,
                                                               @Param("startTime") Instant startTime, @Param("endTime") Instant endTime)
    {
        return getCoverForOrderPage(orderRepository.findAllByUserIdAndKeywordAndCreateAtBetweenWithBooks(userId, keyword, startTime, endTime, pageable));
    }

    public Page<Order> findOrdersByKeywordAndCreateAtBetween(@Param("keyword") String keyword, Pageable pageable,
                                                      @Param("startTime") Instant startTime, @Param("endTime") Instant endTime)
    {
        return getCoverForOrderPage(orderRepository.findAllByKeywordAndCreateAtBetweenWithBooks(keyword, startTime, endTime, pageable));
    }


    //管理员查看所有订单
    public List<Order> findOrdersByCreateAtBetween(Instant startTime, Instant endTime)
    {
        return getCoverForOrderList(orderRepository.findAllByCreateAtBetween(startTime, endTime));
    }


    //管理员查看所有订单
    public Page<Order> findOrdersByCreateAtBetween(Instant startTime, Instant endTime, Pageable pageable)
    {
        return getCoverForOrderPage(orderRepository.findAllByCreateAtBetween(startTime, endTime, pageable));
    }

    //顾客查看所有自己的订单
    public Page<Order> findOrdersByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId, Pageable pageable)
    {
        return getCoverForOrderPage(orderRepository.findAllByCreateAtBetweenAndUserId(startTime, endTime, userId, pageable));
    }

    //管理员查看某个用户所有的订单
    public List<Order> findOrdersByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId)
    {
        return getCoverForOrderList(orderRepository.findAllByCreateAtBetweenAndUserId(startTime, endTime, userId));
    }


    //管理员统计指定时间范围内某用户的总订单额
    //public Integer sumOrderTotalPriceByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId)
    //{
   //     return orderRepository.sumTotalPriceByCreateAtBetweenAndUserId(startTime, endTime, userId);
    //}

    public Order addOrder(Order order)
    {
        return orderRepository.save(order);
    }

    public void setOrderItems(int orderId, List<OrderItem> orderItems)
    {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return;
        }
        order.setItems(orderItems);
        orderRepository.save(order);
    }
}
