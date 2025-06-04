package com.example.online_bookstore.repository;

import com.example.online_bookstore.model.User;
import com.example.online_bookstore.model.UserAuth;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class UserAuthDAO {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public UserAuthDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    public List<UserAuth> getAllUserAuths() {
        String sql = "SELECT * FROM userAuth";
        return jdbcTemplate.query(sql,(rs, rowNum) -> {
            UserAuth userAuth = new UserAuth();
            userAuth.setId(rs.getInt("user_id"));
            userAuth.setPassword(rs.getString("password"));
            return userAuth;
        });
    }


    public UserAuth getUserAuthById(int user_id) {
        String sql = "SELECT * FROM userAuth WHERE user_id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{user_id}, (rs, rowNum) -> {
            UserAuth userAuth = new UserAuth();
            userAuth.setId(rs.getInt("user_id"));
            userAuth.setPassword(rs.getString("password"));
            return userAuth;
        });
    }


    public void saveUserAuth(UserAuth userAuth) {
        String sql = "INSERT INTO userAuth (user_id, password) VALUES (?, ?, ?)";
        jdbcTemplate.update(sql, userAuth.getId(), userAuth.getPassword(), userAuth.getPassword());
    }


    public void updateUserAuth(UserAuth userAuth) {
        String sql = "UPDATE userAuth SET password = ?, WHERE user_id = ?";
        jdbcTemplate.update(sql, userAuth.getPassword(), userAuth.getId());
    }


    public void deleteUserAuth(int user_id) {
        String sql = "DELETE FROM userAuth WHERE user_id = ?";
        jdbcTemplate.update(sql, user_id);
    }
}