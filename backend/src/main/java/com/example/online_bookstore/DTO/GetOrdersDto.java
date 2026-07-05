package com.example.online_bookstore.DTO;

import com.example.online_bookstore.model.Order;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
public class GetOrdersDto {
    private long total;
    private List<OrderDto> orders;

    public GetOrdersDto(long total, List<Order> orders) {
        this.total = total;
        this.orders = orders.stream()
                .map(OrderDto::new)
                .collect(Collectors.toList());
    }
}
