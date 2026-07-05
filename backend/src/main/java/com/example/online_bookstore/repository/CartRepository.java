package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.Cart;
import com.example.online_bookstore.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartRepository extends JpaRepository<Cart, Integer> {

    List<Cart> findAllByUserIdOrderByIdDesc(Integer userId);

    List<Cart> findAllByUserIdAndBookTitleContaining(Integer userId, String keyword);

    List<Cart> findByIdIn(List<Integer> cartIds);

}
