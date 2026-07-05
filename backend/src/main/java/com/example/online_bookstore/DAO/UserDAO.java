package com.example.online_bookstore.DAO;


import com.example.online_bookstore.model.User;
import com.example.online_bookstore.model.UserAuth;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface UserDAO {

    User saveUser(User user);

    void saveUserAuth(UserAuth userAuth);

    Page<User> findAllUsers(Pageable pageable);

    Page<User> findUsersByKeyword(String keyword, Pageable pageable);

    User findUserById(int id);

    User findUserByName(String name);


    Boolean existsIdAndPassword(int id, String password);

    User updateUser(User user);

    void changePassword(int UserId, String newPassword);

}
