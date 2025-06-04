package com.example.online_bookstore.controller;

import com.example.online_bookstore.model.OrderDetail;
import com.example.online_bookstore.service.OrderDetailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orderdetails")
public class OrderDetailController {

    @Autowired
    private OrderDetailService orderDetailService;


    @GetMapping("/order/{orderId}")
    public OrderDetail getOrderDetailsByOrderId(@PathVariable int orderId) {
        return orderDetailService.getOrderDetailsByOrderId(orderId);
    }

    @PostMapping
    public void saveOrderDetail(@RequestBody OrderDetail orderDetail) {
        orderDetailService.saveOrderDetail(orderDetail);
    }

    @PutMapping("/{detailId}")
    public void updateOrderDetail(@PathVariable int detailId, @RequestBody OrderDetail orderDetail) {
        orderDetail.setDetailId(detailId);
        orderDetailService.updateOrderDetail(orderDetail);
    }

    @DeleteMapping("/{detailId}")
    public void deleteOrderDetail(@PathVariable int detailId) {
        orderDetailService.deleteOrderDetail(detailId);
    }
}