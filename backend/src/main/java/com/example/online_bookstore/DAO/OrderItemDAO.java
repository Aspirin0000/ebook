package com.example.online_bookstore.DAO;

import java.time.Instant;
import java.util.List;
import com.example.online_bookstore.model.OrderItem;
import org.springframework.data.repository.query.Param;

public interface OrderItemDAO {
    void addOrderItem(OrderItem orderItem);

    void addOrderItems(List<OrderItem> orderItems) ;

    Integer sumQuantityByBookAndPeriod(
            @Param("bookId") Integer bookId,
            @Param("startTime") Instant startTime,
            @Param("endTime") Instant endTime);
}