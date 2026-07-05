package com.example.online_bookstore.cache;

import java.util.Set;
import java.util.concurrent.TimeUnit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

@Component
public class BookCacheSupport {

    private static final Logger log = LoggerFactory.getLogger(BookCacheSupport.class);

    private final RedisTemplate<String, Object> redisTemplate;

    public BookCacheSupport(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public Object get(String key) {
        try {
            return redisTemplate.opsForValue().get(key);
        } catch (RuntimeException ex) {
            log.warn("Redis read failed for key={}. Falling back to database.", key, ex);
            return null;
        }
    }

    public void put(String key, Object value, long ttl, TimeUnit unit) {
        try {
            redisTemplate.opsForValue().set(key, value, ttl, unit);
        } catch (RuntimeException ex) {
            log.warn("Redis write failed for key={}. The request remains valid.", key, ex);
        }
    }

    public void evict(String key) {
        try {
            redisTemplate.delete(key);
        } catch (RuntimeException ex) {
            log.warn("Redis evict failed for key={}.", key, ex);
        }
    }

    public void evictByPattern(String pattern) {
        try {
            Set<String> keys = redisTemplate.keys(pattern);
            if (keys != null && !keys.isEmpty()) {
                redisTemplate.delete(keys);
            }
        } catch (RuntimeException ex) {
            log.warn("Redis pattern evict failed for pattern={}.", pattern, ex);
        }
    }

    public static String bookInfoKey(Integer bookId) {
        return "book:info:" + bookId;
    }

    public static String bookCoverKey(Integer bookId) {
        return "book:cover:" + bookId;
    }

    public static String bookListKey(String keyword, int pageIndex, int pageSize) {
        return "book:list:" + keyword + ":" + pageIndex + ":" + pageSize;
    }
}
