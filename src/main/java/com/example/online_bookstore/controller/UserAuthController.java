package com.example.online_bookstore.controller;

import com.example.online_bookstore.model.UserAuth;
import com.example.online_bookstore.service.UserAuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class UserAuthController {

    @Autowired
    private UserAuthService userAuthService;

    @GetMapping("/{userId}")
    public UserAuth getUserAuthByUserId(@PathVariable int userId) {
        return userAuthService.getUserAuthByUserId(userId);
    }

    @PostMapping
    public void saveUserAuth(@RequestBody UserAuth userAuth) {
        userAuthService.saveUserAuth(userAuth);
    }

    @PutMapping("/{userId}")
    public void updateUserAuth(@PathVariable int userId, @RequestBody UserAuth userAuth) {
        userAuthService.updateUserAuth(userAuth);
    }

    @DeleteMapping("/{userId}")
    public void deleteUserAuth(@PathVariable int userId) {
        userAuthService.deleteUserAuth(userId);
    }
}