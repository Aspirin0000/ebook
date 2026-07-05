package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Order;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {

    // 顾客查看所有自己的订单并过滤（原始方法）
    @Query("SELECT o FROM Order o JOIN o.items i WHERE o.userId = :userId AND i.book.title LIKE %:keyword% " +
            "And o.createAt BETWEEN :startTime AND :endTime ORDER BY o.createAt DESC")
    Page<Order> findAllByUserIdAndKeywordAndCreateAtBetween(@Param("userId") Integer userId,
                                                            @Param("keyword") String keyword,
                                                            @Param("startTime") Instant startTime,
                                                            @Param("endTime") Instant endTime,
                                                            Pageable pageable);

    // 管理员查看所有订单并过滤（原始方法）
    @Query("SELECT o FROM  Order o JOIN o.items i WHERE i.book.title LIKE %:keyword% " +
            "And o.createAt BETWEEN :startTime AND :endTime ORDER BY o.createAt DESC")
    Page<Order> findAllByKeywordAndCreateAtBetween(@Param("keyword") String keyword,
                                                   @Param("startTime") Instant startTime,
                                                   @Param("endTime") Instant endTime,
                                                   Pageable pageable);

    // 顾客查看所有自己的订单并过滤（使用JOIN FETCH加载图书信息）
    @Query("SELECT DISTINCT o FROM Order o JOIN FETCH o.items i JOIN FETCH i.book " +
           "WHERE o.userId = :userId AND i.book.title LIKE %:keyword% " +
           "AND o.createAt BETWEEN :startTime AND :endTime ORDER BY o.createAt DESC")
    Page<Order> findAllByUserIdAndKeywordAndCreateAtBetweenWithBooks(@Param("userId") Integer userId,
                                                            @Param("keyword") String keyword,
                                                            @Param("startTime") Instant startTime,
                                                            @Param("endTime") Instant endTime,
                                                            Pageable pageable);

    // 管理员查看所有订单并过滤（使用JOIN FETCH加载图书信息）
    @Query("SELECT DISTINCT o FROM Order o JOIN FETCH o.items i JOIN FETCH i.book " +
           "WHERE i.book.title LIKE %:keyword% " +
           "AND o.createAt BETWEEN :startTime AND :endTime ORDER BY o.createAt DESC")
    Page<Order> findAllByKeywordAndCreateAtBetweenWithBooks(@Param("keyword") String keyword,
                                                   @Param("startTime") Instant startTime,
                                                   @Param("endTime") Instant endTime,
                                                   Pageable pageable);

    //管理员查看所有订单
    List<Order> findAllByCreateAtBetween(Instant startTime, Instant endTime);

    //管理员查看所有订单
    Page<Order> findAllByCreateAtBetween(Instant startTime, Instant endTime, Pageable pageable);

    //顾客查看所有自己的订单
    Page<Order> findAllByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId, Pageable pageable);

    //管理员查看某个用户所有的订单
    List<Order> findAllByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId);


    //管理员统计指定时间范围内某用户的总订单额
   // Integer sumTotalPriceByCreateAtBetweenAndUserId(Instant startTime, Instant endTime, Integer userId);

}
