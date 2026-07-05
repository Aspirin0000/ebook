package com.example.online_bookstore.service.impl;

import com.example.online_bookstore.DAO.OrderDAO;
import com.example.online_bookstore.DAO.UserDAO;
import com.example.online_bookstore.DTO.*;
import com.example.online_bookstore.model.Order;
import com.example.online_bookstore.model.OrderItem;
import com.example.online_bookstore.model.User;
import com.example.online_bookstore.model.UserAuth;
import com.example.online_bookstore.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserDAO userDao;

    @Autowired
    private OrderDAO orderDao;


    @Transactional
    public void registerUser(RegisterDto info) {
        // 添加调试日志
        System.out.println("Registering user: " + info.getName() + ", " + info.getEmail());

        if (userDao.findUserByName(info.getName()) != null) {
            throw new RuntimeException("User already exists");
        }

        // 创建User对象（普通用户level=0）
        User user = new User(info.getName(), info.getEmail(), "/defaultAvatar.jpg",
                            info.getPhone(), "", 0);

        // 创建UserAuth并与User关联
        UserAuth userAuth = new UserAuth(info.getPassword(), user);
        user.setUserAuth(userAuth);

        // 保存User（级联保存UserAuth）
        userDao.saveUser(user);
        System.out.println("User registered successfully: " + user.getId());
    }

    public User login(LoginDto userInfo){

        User user = userDao.findUserByName(userInfo.username);
        if (user == null){
            throw new RuntimeException("Invalid username");
        }
        if (!userDao.existsIdAndPassword(user.getId(), userInfo.password)){
            throw new RuntimeException("Invalid password");
        }
        if (user.isBan()){
            throw new RuntimeException("Your account has been banned");
        }
        return user;
    }

    public User getUserById(int id){
        return userDao.findUserById(id);
    }

    public ResponseDto changePassword(int userId, ChangePasswordDto changePasswordDto){
        if (!userDao.existsIdAndPassword(userId, changePasswordDto.getOldPassword())){
            return new ResponseDto(false, "Old password is incorrect");
        }

        userDao.changePassword(userId, changePasswordDto.getNewPassword());
        return new ResponseDto(true, "Password changed successfully");
    }

    public ResponseDto updateProfile(int userId, EditProfileDto editProfileDto){
        User userInDb = userDao.findUserById(userId);
        if (userInDb == null){
            return new ResponseDto(false, "User not found");
        }

        userInDb.setName(editProfileDto.getName());
        userInDb.setEmail(editProfileDto.getEmail());
        userInDb.setPhone(editProfileDto.getPhone());
        userInDb.setAddress(editProfileDto.getAddress());

        userDao.updateUser(userInDb);
        return new ResponseDto(true, "Profile updated successfully");
    }

    public ResponseDto updateAvatar(int userId, String avatar){
        User userInDb = userDao.findUserById(userId);
        if (userInDb == null){
            return new ResponseDto(false, "User not found");
        }

        userInDb.setAvatar(avatar);
        userDao.saveUser(userInDb);
        return new ResponseDto(true, "Avatar updated successfully");
    }

    public List<GetRankUserDto> getRankUsers(String startTime, String endTime, int topNumber){
        Instant start = Objects.equals(startTime, "") ? Instant.EPOCH : Instant.parse(startTime + "Z");
        Instant end = Objects.equals(endTime, "") ? Instant.now() : Instant.parse(endTime + "Z");
        List<Order> orders = orderDao.findOrdersByCreateAtBetween(start, end);
        Map<Integer, Integer> rankUsers = new HashMap<>();

        for (Order order : orders) {
            List<OrderItem> orderItems = order.getItems();
            Integer userId = order.getUserId();
            for (OrderItem orderItem : orderItems) {
                Integer number = orderItem.getPrice();
                if (rankUsers.containsKey(userId)) {
                    rankUsers.put(userId, rankUsers.get(userId) + number);
                } else {
                    rankUsers.put(userId, number);
                }
            }
        }

        List<GetRankUserDto> result = new ArrayList<>();
        rankUsers.entrySet().stream()
                .sorted((o1, o2) -> o2.getValue().compareTo(o1.getValue()))
                .limit(topNumber)
                .forEach(entry -> {
                    User user = userDao.findUserById(entry.getKey());
                    result.add(new GetRankUserDto(user.getName(), entry.getValue()));
                });
        return result;
    }

    public GetUsersDto getAllUsers(String keyword, Pageable pageable){
        Page<User> users = userDao.findUsersByKeyword(keyword, pageable);
        return new GetUsersDto(users.getTotalElements(), users.toList());
    }

    public ResponseDto changeUserBan(int userId, boolean isBan){
        User user = userDao.findUserById(userId);
        if (user == null){
            return new ResponseDto(false, "User not found");
        }

        user.setBan(isBan);
        userDao.saveUser(user);
        return new ResponseDto(true, "User ban changed successfully");
    }
}
