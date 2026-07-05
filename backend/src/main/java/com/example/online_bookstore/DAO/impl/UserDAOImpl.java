package com.example.online_bookstore.DAO.impl;


import com.example.online_bookstore.DAO.UserDAO;
import com.example.online_bookstore.model.User;
import com.example.online_bookstore.model.UserAuth;
import com.example.online_bookstore.repository.UserAuthRepository;
import com.example.online_bookstore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

@Component
public class UserDAOImpl implements UserDAO {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserAuthRepository userAuthRepository;

    public User saveUser(User user)
    {
        return userRepository.save(user);
    }

    public void saveUserAuth(UserAuth userAuth)
    {
        userAuthRepository.save(userAuth);
    }

    public Page<User> findAllUsers(Pageable pageable)
    {
        return userRepository.findAll(pageable);
    }

    public Page<User> findUsersByKeyword(String keyword, Pageable pageable)
    {
        return userRepository.findAllByNameContaining(keyword, pageable);
    }

    public User findUserById(int id)
    {
        return userRepository.findById(id).orElse(null);
    }

    public User findUserByName(String name){
        return userRepository.findByName(name).orElse(null);
    }

    public Boolean existsIdAndPassword(int id, String password)
    {
        return  userAuthRepository.existsByUserIdAndPassword(id, password);
    }

    public User updateUser(User user)
    {
        return userRepository.save(user);
    }

    public void changePassword(int UserId, String newPassword)
    {
        UserAuth userAuth = userAuthRepository.findById(UserId).orElse(null);
        assert userAuth != null;
        userAuth.setPassword(newPassword);
        userAuthRepository.save(userAuth);
    }


}
