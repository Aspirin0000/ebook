package com.example.online_bookstore.service;

import com.example.online_bookstore.model.UserAuth;
import com.example.online_bookstore.repository.UserAuthDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserAuthService {

    @Autowired
    private UserAuthDAO userAuthDAO;

    public UserAuth getUserAuthByUserId(int userId) {
        return userAuthDAO.getUserAuthById(userId);
    }

    public void saveUserAuth(UserAuth userAuth) {
        userAuthDAO.saveUserAuth(userAuth);
    }

    public void updateUserAuth(UserAuth userAuth) {
        userAuthDAO.updateUserAuth(userAuth);
    }

    public void deleteUserAuth(int userId) {
        userAuthDAO.deleteUserAuth(userId);
    }
}