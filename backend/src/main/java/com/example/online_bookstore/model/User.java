package com.example.online_bookstore.model;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "user")
@JsonIgnoreProperties({"orders", "cartItems"})
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name")
    private String name;

    @Column(name = "email")
    private String email;

    @Column(columnDefinition = "LONGTEXT")
    private String avatar;

    @Column(name = "phone")
    private String phone;

    @Column(name = "address")
    private String address;

    @Column(name = "level")
    private int level;

    @Column(name = "is_ban")
    private boolean isBan;

    @JsonIgnore
    @OneToOne(cascade = CascadeType.ALL, mappedBy = "user")
    private UserAuth userAuth;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")

    private List<Order> orders;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")

    private List<Cart> cartItems;

public User(String name, String email, String avatar, String phone, String address, int level) {
    this.name = name;
    this.email = email;
    this.avatar = avatar;
    this.phone = phone;
    this.address = address;
    this.level = level;
    this.isBan = false;
}

    public User() {

    }
}
