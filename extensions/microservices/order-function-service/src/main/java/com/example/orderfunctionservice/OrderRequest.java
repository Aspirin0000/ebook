package com.example.orderfunctionservice;

import java.util.List;

public record OrderRequest(String orderId, List<BookItem> bookItems) {
}
