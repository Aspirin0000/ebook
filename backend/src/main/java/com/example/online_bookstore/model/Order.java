package com.example.online_bookstore.model;

import com.example.online_bookstore.DTO.AddOrderFromBookDto;
import com.example.online_bookstore.DTO.AddOrderFromCartDto;
import jakarta.persistence.*;
import lombok.Data;

import java.security.Timestamp;
import java.time.Instant;
import java.util.List;

@Data
@Entity
@Table(name = "`order`")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "user_id")
    private int userId;

    @Column(name = "create_time")
    private Instant createAt;

    @Column(name = "status")
    private int status;

    @Column(name = "address")
    private String address;

    @Column(name = "phone")
    private String phone;

    @Column(name = "total_price")
    private int totalPrice;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<OrderItem> items;

    public Order() {
    }

    public Order(int userId, Instant createAt, int status, String address, String phone, int totalPrice, List<OrderItem> items) {
        this.userId = userId;
        this.createAt = createAt;
        this.status = status;
        this.address = address;
        this.phone = phone;
        this.totalPrice = totalPrice;
        this.items = items;
    }

    public Order(AddOrderFromCartDto addOrderFromCartDto, int userId, int totalPrice) {
        this.createAt = Instant.now();
        this.address = addOrderFromCartDto.getAddress();
        this.phone = addOrderFromCartDto.getPhone();
        this.totalPrice = totalPrice;
        this.userId = userId;
    }

    public Order(AddOrderFromBookDto addOrderFromBookDto, int userId, int totalPrice) {
        this.createAt = Instant.now();
        this.address = addOrderFromBookDto.getAddress();
        this.phone = addOrderFromBookDto.getPhone();
        this.totalPrice = totalPrice;
        this.userId = userId;
    }
}
