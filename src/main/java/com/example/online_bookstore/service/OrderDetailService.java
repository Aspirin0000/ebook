package com.example.online_bookstore.service;

import com.example.online_bookstore.model.OrderDetail;
import com.example.online_bookstore.repository.OrderDetailDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderDetailService {

    @Autowired
    private OrderDetailDAO orderDetailDAO;

    public OrderDetail getOrderDetailsByOrderId(int orderId) {
        return orderDetailDAO.getOrderDetailById(orderId);
    }

    public void saveOrderDetail(OrderDetail orderDetail) {
        orderDetailDAO.saveOrderDetail(orderDetail);
    }

    public void updateOrderDetail(OrderDetail orderDetail) {
        orderDetailDAO.updateOrderDetail(orderDetail);
    }

    public void deleteOrderDetail(int detailId) {
        orderDetailDAO.deleteOrderDetail(detailId);
    }
}