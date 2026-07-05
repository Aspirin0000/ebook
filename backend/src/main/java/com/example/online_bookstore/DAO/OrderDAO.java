package com.example.online_bookstore.DAO;


import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.model.OrderItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface OrderDAO {
    // 添加新的DAO方法声明
    Page<Order> findOrdersByUserIdAndKeywordAndCreateAtBetweenWithBooks(@Param("userId") Integer userId, @Param("keyword") String keyword, Pageable pageable,
                                                               @Param("startTime") Instant startTime, @Param("endTime") Instant endTime);

    Page<Order> findOrdersByKeywordAndCreateAtBetweenWithBooks(@Param("keyword") String keyword, Pageable pageable,
                                                      @Param("startTime") Instant startTime, @Param("endTime") Instant endTime);

    // 保留原始方法
    Page<Order> findOrdersByUserIdAndKeywordAndCreateAtBetween(@Param("userId") Integer userId, @Param("keyword") String keyword, Pageable pageable,
                                                               @Param("startTime") Instant startTime, @Param("endTime") Instant endTime);

    Page<Order> findOrdersByKeywordAndCreateAtBetween(@Param("keyword") String keyword, Pageable pageable,
                                                      @Param("startTime") Instant startTime, @Param("endTime") Instant endTime);

    //管理员查看所有订单
    List<Order> findOrdersByCreateAtBetween(Instant startTime, Instant endTime);

    //管理员查看所有订单
    Page<Order> findOrdersByCreateAtBetween(Instant startTime, Instant endTime, Pageable pageable);

    //顾客查看所有自己的订单
    Page<Order> findOrdersByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId, Pageable pageable);

    //管理员查看某个用户所有的订单
    List<Order> findOrdersByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId);


    //管理员统计指定时间范围内某用户的总订单额
   // Integer sumOrderTotalPriceByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId);


    Order addOrder(Order order);

    void setOrderItems(int orderId, List<OrderItem> orderItems);

    //暂时不考虑订单删除与修改！！！
}
