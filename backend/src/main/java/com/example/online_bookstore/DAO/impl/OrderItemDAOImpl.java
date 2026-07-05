package com.example.online_bookstore.DAO.impl;

import com.example.online_bookstore.DAO.OrderItemDAO;
import com.example.online_bookstore.model.OrderItem;
import com.example.online_bookstore.repository.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Component
public class OrderItemDAOImpl implements OrderItemDAO {

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Transactional("transactionManager")
    public void addOrderItem(OrderItem orderItem) {

        orderItemRepository.save(orderItem);
    }

    @Transactional("transactionManager")
    public void addOrderItems(List<OrderItem> orderItems) {
        orderItemRepository.saveAll(orderItems);
    }

    public Integer sumQuantityByBookAndPeriod(
            @Param("bookId") Integer bookId,
            @Param("startTime") Instant startTime,
            @Param("endTime") Instant endTime)
    {
        return orderItemRepository.sumQuantityByBookAndPeriod(bookId, startTime, endTime);
    }

}
