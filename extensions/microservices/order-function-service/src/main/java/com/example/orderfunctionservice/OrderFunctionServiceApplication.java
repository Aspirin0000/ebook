package com.example.orderfunctionservice;

import java.util.function.Function;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import reactor.core.publisher.Flux;

@SpringBootApplication
public class OrderFunctionServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(OrderFunctionServiceApplication.class, args);
    }

    @Bean
    public Function<Flux<BookItem>, Flux<Integer>> calculateBookTotal() {
        return items -> items.map(item -> item.price() * item.quantity());
    }

    @Bean
    public Function<Flux<OrderRequest>, Flux<Integer>> calculateOrderTotal() {
        return orders -> orders.map(order -> order.bookItems().stream()
                .mapToInt(item -> item.price() * item.quantity())
                .sum());
    }

    @Bean
    public Function<Flux<OrderRequest>, Flux<OrderResponse>> calculateMultipleOrders() {
        return orders -> orders.map(order -> new OrderResponse(
                order.orderId(),
                order.bookItems().stream()
                        .mapToInt(item -> item.price() * item.quantity())
                        .sum()));
    }
}
