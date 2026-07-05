package com.example.online_bookstore.model;

import jakarta.persistence.*;
import lombok.Data;


@Data
@Entity
@Table(name = "user_auth")
public class UserAuth {
    @Id
    private int id;

    @MapsId
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "password")
    private String password;

public UserAuth(String password, User user) {
    this.password = password;
    this.user = user;
}

    public UserAuth() {
    }
}
