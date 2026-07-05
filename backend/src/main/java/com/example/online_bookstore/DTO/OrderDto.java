package com.example.online_bookstore.DTO;

import com.example.online_bookstore.model.OrderItem;
import lombok.Data;

import java.time.Instant;
import java.util.List;

@Data
public class OrderDto {
    private Integer id;
    private Integer userId;
    private Integer totalPrice;
    private String address;
    private String phone;
    private String name;
    private Instant createAt;
    private List<OrderItemDto> items;

    @Data
    public static class OrderItemDto {
        private Integer id;
        private Integer bookId;
        private String bookTitle;
        private Integer price;
        private Integer amount;

        public OrderItemDto(OrderItem item) {
            this.id = item.getId();
            this.bookId = item.getBook().getId();
            this.bookTitle = item.getBook().getTitle();
            this.price = item.getPrice();
            this.amount = item.getAmount();
        }
    }

    public OrderDto(com.example.online_bookstore.model.Order order) {
        this.id = order.getId();
        this.userId = order.getUserId();
        this.totalPrice = order.getTotalPrice();
        this.address = order.getAddress();
        this.phone = order.getPhone();
        this.createAt = order.getCreateAt();
        this.items = order.getItems().stream()
                .map(OrderItemDto::new)
                .toList();
    }
}
