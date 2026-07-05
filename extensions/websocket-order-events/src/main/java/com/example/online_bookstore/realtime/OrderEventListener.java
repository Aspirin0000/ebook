package com.example.online_bookstore.realtime;

import com.example.online_bookstore.DTO.AddOrderFromCartDto;
import com.example.online_bookstore.service.OrderService;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class OrderEventListener {

    private final OrderService orderService;
    private final KafkaTemplate<String, String> resultEvents;
    private final OrderNotificationSocket notifications;

    public OrderEventListener(
            OrderService orderService,
            KafkaTemplate<String, String> resultEvents,
            OrderNotificationSocket notifications) {
        this.orderService = orderService;
        this.resultEvents = resultEvents;
        this.notifications = notifications;
    }

    @KafkaListener(topics = "order.checkout.requested", groupId = "ebook-order-worker")
    public void onCheckoutRequested(ConsumerRecord<String, AddOrderFromCartDto> record) {
        Integer userId = Integer.parseInt(record.key());
        String result = "success";

        try {
            orderService.addOrderFromCart(record.value(), userId);
        } catch (Exception ex) {
            result = "failed";
        }

        resultEvents.send("order.checkout.completed", userId.toString(), result);
    }

    @KafkaListener(topics = "order.checkout.completed", groupId = "ebook-order-notifier")
    public void onCheckoutCompleted(ConsumerRecord<String, String> record) {
        notifications.sendToUser(record.key(), record.value());
    }
}
