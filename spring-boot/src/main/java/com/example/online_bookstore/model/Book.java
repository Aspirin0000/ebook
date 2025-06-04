package com.example.online_bookstore.model;

public class Book {
    private int id;
    private String title;
    private String author;
    private double price;
    private int stock;
    private String category;
    private String description;
    private String isbn;
    private double rating;

    public Book() {}
    public Book(int id, String title, String author, int stock, double price, String description, String isbn, String category, double rating) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.price = price;
        this.description = description;
        this.isbn = isbn;
        this.category = category;
        this.rating = rating;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getIsbn() {
        return isbn;
    }

    public void setIsbn(String isbn) {
        this.isbn = isbn;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }
}
