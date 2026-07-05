package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {

    //管理员统计指定时间范围内某种书籍的总销量
    @Query("SELECT COALESCE(SUM(oi.amount), 0) FROM OrderItem oi " +
            "JOIN oi.order o " +  // 使用关联关系
            "WHERE oi.book.id = :bookId " +
            "AND o.createAt BETWEEN :startTime AND :endTime")
    Integer sumQuantityByBookAndPeriod(
            @Param("bookId") Integer bookId,
            @Param("startTime") Instant startTime,
            @Param("endTime") Instant endTime);

}