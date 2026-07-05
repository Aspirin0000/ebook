package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserAuthRepository extends JpaRepository<UserAuth, Integer> {
    boolean existsByUserIdAndPassword(int id, String password);
}