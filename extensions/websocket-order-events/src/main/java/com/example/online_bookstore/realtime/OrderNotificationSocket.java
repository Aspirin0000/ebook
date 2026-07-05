package com.example.online_bookstore.realtime;

import java.io.IOException;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

import jakarta.websocket.OnClose;
import jakarta.websocket.OnError;
import jakarta.websocket.OnMessage;
import jakarta.websocket.OnOpen;
import jakarta.websocket.Session;
import jakarta.websocket.server.PathParam;
import jakarta.websocket.server.ServerEndpoint;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@ServerEndpoint(value = "/order-result/{userId}")
@Component
public class OrderNotificationSocket {

    private static final Logger log = LoggerFactory.getLogger(OrderNotificationSocket.class);
    private static final AtomicInteger ACTIVE_CONNECTIONS = new AtomicInteger();
    private static final ConcurrentHashMap<String, Session> SESSIONS = new ConcurrentHashMap<>();

    public void sendToUser(String userId, String message) {
        Session session = SESSIONS.get(userId);
        if (session == null || !session.isOpen()) {
            log.debug("User {} has no active order notification session.", userId);
            return;
        }

        try {
            session.getBasicRemote().sendText(message);
        } catch (IOException ex) {
            log.warn("Failed to send order notification to user={}.", userId, ex);
        }
    }

    @OnOpen
    public void onOpen(Session session, @PathParam("userId") String userId) {
        Session previous = SESSIONS.put(userId, session);
        if (previous == null) {
            ACTIVE_CONNECTIONS.incrementAndGet();
        }
        log.debug("Order notification socket opened for user={}. active={}", userId, ACTIVE_CONNECTIONS.get());
    }

    @OnMessage
    public void onMessage(String message, @PathParam("userId") String userId) {
        log.debug("Received order socket heartbeat from user={}: {}", userId, message);
    }

    @OnClose
    public void onClose(@PathParam("userId") String userId) {
        Session removed = SESSIONS.remove(userId);
        if (removed != null) {
            ACTIVE_CONNECTIONS.decrementAndGet();
        }
        log.debug("Order notification socket closed for user={}. active={}", userId, ACTIVE_CONNECTIONS.get());
    }

    @OnError
    public void onError(@PathParam("userId") String userId, Throwable throwable) {
        log.warn("Order notification socket failed for user={}.", userId, throwable);
    }
}
