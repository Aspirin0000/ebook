-- Development schema for the E-Book Store backend.
-- Passwords in this seed file are demo-only. Change them before any shared deployment.

CREATE DATABASE IF NOT EXISTS online_bookstore
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE online_bookstore;

DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS `order`;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS book_cover;
DROP TABLE IF EXISTS user_auth;
DROP TABLE IF EXISTS book;
DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100),
  avatar LONGTEXT,
  phone VARCHAR(20),
  address VARCHAR(200),
  level INT NOT NULL DEFAULT 0,
  is_ban BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE user_auth (
  user_id INT PRIMARY KEY,
  password VARCHAR(100) NOT NULL,
  CONSTRAINT fk_user_auth_user
    FOREIGN KEY (user_id) REFERENCES `user` (id)
    ON DELETE CASCADE
);

CREATE TABLE book (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  author VARCHAR(100) NOT NULL,
  description TEXT,
  price INT NOT NULL,
  isbn VARCHAR(32),
  amount INT NOT NULL DEFAULT 0
);

CREATE TABLE book_cover (
  id INT PRIMARY KEY AUTO_INCREMENT,
  book_id INT NOT NULL UNIQUE,
  base64_string LONGTEXT,
  CONSTRAINT fk_book_cover_book
    FOREIGN KEY (book_id) REFERENCES book (id)
    ON DELETE CASCADE
);

CREATE TABLE cart (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  book_id INT NOT NULL,
  amount INT NOT NULL DEFAULT 1,
  CONSTRAINT fk_cart_user
    FOREIGN KEY (user_id) REFERENCES `user` (id)
    ON DELETE CASCADE,
  CONSTRAINT fk_cart_book
    FOREIGN KEY (book_id) REFERENCES book (id)
    ON DELETE CASCADE
);

CREATE TABLE `order` (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status INT NOT NULL DEFAULT 0,
  address VARCHAR(200),
  phone VARCHAR(20),
  total_price INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_order_user
    FOREIGN KEY (user_id) REFERENCES `user` (id)
    ON DELETE CASCADE
);

CREATE TABLE order_item (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  book_id INT NOT NULL,
  price INT NOT NULL,
  amount INT NOT NULL,
  CONSTRAINT fk_order_item_order
    FOREIGN KEY (order_id) REFERENCES `order` (id)
    ON DELETE CASCADE,
  CONSTRAINT fk_order_item_book
    FOREIGN KEY (book_id) REFERENCES book (id)
);

-- Query-path indexes distilled from the architecture optimization track.
-- They target catalog search, per-user carts, order timelines, and ranking joins.
CREATE UNIQUE INDEX uk_book_isbn ON book (isbn);
CREATE INDEX idx_book_title ON book (title);
CREATE INDEX idx_book_author_price ON book (author, price);
CREATE INDEX idx_cart_user_book ON cart (user_id, book_id);
CREATE INDEX idx_order_user_time ON `order` (user_id, create_time);
CREATE INDEX idx_order_time_status ON `order` (create_time, status);
CREATE INDEX idx_order_item_order_book ON order_item (order_id, book_id);
CREATE INDEX idx_order_item_book_order ON order_item (book_id, order_id);

INSERT INTO `user` (name, email, avatar, phone, address, level, is_ban)
VALUES ('admin', 'admin@example.com', '/defaultAvatar.jpg', '12345678902', 'Shanghai Jiao Tong University', 1, FALSE);

SET @admin_id = LAST_INSERT_ID();

INSERT INTO user_auth (user_id, password)
VALUES (@admin_id, 'admin123');

INSERT INTO book(title, author, description, price, isbn, amount) VALUES
('Algorithms, 4th Edition', 'Robert Sedgewick / Kevin Wayne', 'A practical algorithm and data-structure reference for production-minded engineering.', 9900, '9787115293800', 50),
('Computer Systems: A Programmer''s Perspective', 'Randal E. Bryant / David R. O''Hallaron', 'A systems classic covering program execution, memory, linking, networking, and concurrency.', 13900, '9787111544937', 45),
('Clean Code', 'Robert C. Martin', 'A professional guide to naming, structure, testing, and maintainable software design.', 5900, '9787115216878', 60),
('Professional JavaScript for Web Developers', 'Matt Frisbie', 'A comprehensive JavaScript reference for modern frontend development.', 12900, '9787115545381', 70),
('Illustrated HTTP', 'Takashi Ueno', 'A visual introduction to HTTP semantics, status codes, headers, and web security.', 4900, '9787115351531', 55),
('Python Crash Course', 'Eric Matthes', 'A project-first route into Python fundamentals and practical application development.', 8900, '9787115546081', 80),
('Designing Data-Intensive Applications', 'Martin Kleppmann', 'A modern systems text on storage, replication, streams, and distributed data tradeoffs.', 12800, '9787519826338', 40),
('The Go Programming Language', 'Alan A. A. Donovan / Brian W. Kernighan', 'A concise guide to Go syntax, concurrency, interfaces, and engineering practice.', 7900, '9787111558422', 65),
('Code: The Hidden Language of Computer Hardware and Software', 'Charles Petzold', 'A ground-up explanation of how computers represent information and execute logic.', 5900, '9787121016196', 45),
('Head First Design Patterns', 'Eric Freeman / Elisabeth Robson', 'A visual and example-driven guide to reusable object-oriented design patterns.', 11900, '9787111637325', 50);
