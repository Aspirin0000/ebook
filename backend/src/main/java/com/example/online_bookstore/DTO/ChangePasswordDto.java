package com.example.online_bookstore.DTO;

import lombok.Data;

@Data
public class ChangePasswordDto {
    String  oldPassword;
    String  newPassword;
}
