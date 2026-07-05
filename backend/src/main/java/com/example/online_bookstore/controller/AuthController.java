package com.example.online_bookstore.controller;

import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.User;
import com.example.online_bookstore.service.UserService;
import com.example.online_bookstore.utils.SessionUtils;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.WebApplicationContext;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private SessionUtils sessionUtils;

    @Autowired
    private UserService userService;

    @Autowired
    WebApplicationContext applicationContext;

    @PostMapping("/login")
    public ResponseEntity<Object> login(@RequestBody LoginDto user,
                                        HttpServletResponse response){
        try {
            User loginUser = userService.login(user);
            sessionUtils.setSession(loginUser);
            String userId = String.valueOf(loginUser.getId());

            return ResponseEntity.ok(new ResponseDto(true, userId));
        } catch (Exception e){
            return ResponseEntity.badRequest().body(new ResponseDto(false, e.getMessage()));
        }
    }

    @PutMapping("logout")
    public ResponseEntity<Object> logout(HttpServletResponse response){
        try {
//            Cookie cookie = new Cookie("token", "");
//            cookie.setMaxAge(0);
//            cookie.setPath("/");
//            response.addCookie(cookie);
            sessionUtils.removeSession();

            return ResponseEntity.ok(new ResponseDto(true,"Logout success. "));
        } catch (Exception e){
            return ResponseEntity.badRequest().body(new ResponseDto(false, e.getMessage()));
        }
    }
}