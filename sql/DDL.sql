-- 创建数据库
CREATE DATABASE IF NOT EXISTS online_bookstore;

-- 使用数据库
USE online_bookstore;

-- 创建用户表
CREATE TABLE user (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  address VARCHAR(200)
);
-- 创建认证信息表
CREATE TABLE userAuth (
    user_id INT PRIMARY KEY,
    password VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES user (user_id) ON DELETE CASCADE
);

-- 创建图书表
CREATE TABLE book (
  book_id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  author VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,x
  stock INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  isbn VARCHAR(20),
  rating DECIMAL(2, 1)
);

-- 创建购物车表
CREATE TABLE cart (
  cart_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  book_id INT NOT NULL,
  quantity INT NOT NULL,
  add_time DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user (user_id),
  FOREIGN KEY (book_id) REFERENCES book (book_id)
);

-- 创建订单表
CREATE TABLE `order` (
  order_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  order_amount DECIMAL(10, 2) NOT NULL,
  order_status VARCHAR(20) NOT NULL,
  create_time DATETIME NOT NULL,
  update_time DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user (user_id)
);

-- 创建订单明细表
CREATE TABLE order_detail (
  detail_id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  book_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  book_original_price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES `order` (order_id),
  FOREIGN KEY (book_id) REFERENCES book (book_id)
);


-- 插入管理员数据
INSERT INTO user (username, email, phone, address) 
VALUES ('admin', 'admin@example.com', '12345678902', '上海交通大学闵行校区');

-- 获取刚刚插入的 user_id
SET @last_user_id = LAST_INSERT_ID();

-- 插入用户认证信息到 userAuth 表
INSERT INTO userAuth (user_id, password)
VALUES (@last_user_id, '2371');


-- 插入图书数据
INSERT INTO book(title, author, price, stock, category, description, isbn, rating) VALUES
('算法（第4版）', '[美] Robert Sedgewick / [美] Kevin Wayne', 99.00, 50, '算法', '本书是算法领域经典的参考书，全面介绍了关于算法和数据结构的必备知识，并特别针对排序、搜索、图处理和字符串处理进行了论述。第4版进行了全面更新，把更多注意力集中在抽象数据类型上，并反映了Java语言的发展，有助于读者更好地理解面向对象编程。全书共分为5篇，包括基础知识、排序、查找、图和字符串等内容。每一章都从数据类型的抽象表示开始，接着讨论如何实现数据类型，最后分析实现的性能特点。各章包含大量练习题，帮助读者巩固所学。第4版的特色包括：使用Java实现所有算法，代码简洁优雅；精心设计的示例，深入解释每个算法的工作原理；提供大量练习题，涵盖不同难度级别；包含对科学、工程和商业应用的深入讨论；提供可以直接在实际项目中使用的工业级代码；配套网站提供了本书中所有算法的可运行代码。本书适合作为高等院校教材，也是准备面试的程序员的必备参考书。', '9787115293800', 9.4),
('深入理解计算机系统（原书第3版）', '[美] Randal E. Bryant / [美] David R. O''Hallaron', 139.00, 45, '计算机系统', '本书是计算机科学领域的经典著作，被广泛用作课堂教材。第3版基于最新的计算机系统进行了全面的更新和修订。全书共12章，主要分为三部分：程序结构和执行、在系统中运行程序、程序间的交互和通信。第3版的主要更新：扩充了对数据中心和云计算的讨论；增加了对网络技术的详细介绍；更新了多核处理器和并行系统的内容；新增了系统安全的相关章节；包含最新的Intel和AMD处理器架构介绍；加入了ARM处理器的相关内容。本书的特色在于：站在程序员的视角解释计算机系统；注重实践，包含大量的实验和练习；深入浅出，配有丰富的图示和示例；涵盖现代计算机系统的各个层面。这是一本理解计算机系统整体架构和工作原理的必读经典。', '9787111544937', 9.7),
('代码整洁之道', '[美] Robert C. Martin', 59.00, 60, '软件工程', '本书是业界杰出的软件开发专家Robert C. Martin（Bob大叔）对代码整洁之道的最深刻见解。作者以自己数十年的软件开发经验为基础，系统地讲解了如何编写整洁的代码。全书分为三个主要部分：编写整洁代码的原则、案例研究与重构、代码整洁的度量。本书特色：理论与实践相结合，每个原则都配有详实的代码示例；来源于实战，所有案例均取材自实际项目；提供完整的重构方案，展示了代码改进的完整过程；包含大量经验总结，来自作者多年开发经验；强调编程工艺，将代码整洁上升到专业素养的高度。重点内容：如何为变量、函数和类命名；函数的组织和设计原则；注释的正确使用方式；代码格式化规范；错误处理最佳实践；单元测试的编写要领；类的组织与设计原则；代码重构的实用技巧。本书适合：追求代码质量的专业程序员；希望提高代码可维护性的开发团队；想要学习优秀编程实践的计算机专业学生；任何关心代码质量的软件开发者。这些知识对于提高代码质量、降低维护成本、提升团队协作效率都具有重要的指导意义。', '9787115216878', 9.1),
('JavaScript高级程序设计（第4版）', '[美] Matt Frisbie', 129.00, 70, 'Web开发', 'JavaScript高级程序设计第4版是JavaScript经典图书的最新版本，堪称JavaScript领域的圣经之作。全书从JavaScript的基础概念开始详细讲解，循序渐进地介绍了这门语言的方方面面。本书主要特点：全面覆盖ECMAScript 2019的新特性；详细介绍了JavaScript的核心概念，包括变量、作用域、内存、基本类型、引用类型等；深入讲解面向对象编程、继承、函数表达式、BOM和DOM；新增了Promise、async/await等异步编程内容；包含大量实用的最佳实践和编程技巧；配套完整的示例代码和在线资源。适合各层次的Web开发人员阅读，是前端开发者的必备参考书。', '9787115545381', 9.3),
('图解HTTP', '[日] 上野宣', 49.00, 55, '网络', '本书采用图文并茂的方式，深入浅出地讲解了HTTP协议的原理和实践。通过丰富的图片、表格和示例，让读者轻松理解HTTP协议的各种特性。主要内容包括：详细介绍了Web和HTTP协议的发展历史；深入讲解HTTP报文的结构和通信原理；全面覆盖HTTP方法、状态码、首部字段；阐述了HTTPS的安全机制和SSL/TLS协议；探讨了Web安全与身份认证；介绍了HTTP/2和未来的发展方向。本书特色：通过生动的图解方式展示复杂的网络协议；结合实际案例讲解HTTP的应用；包含大量的工具使用和调试技巧。适合Web开发者、网络工程师以及对HTTP协议感兴趣的读者。', '9787115351531', 9.1),
('Python编程：从入门到实践（第2版）', '[美] Eric Matthes', 89.00, 80, '编程语言', '本书是Python领域的畅销书，以循序渐进的方式帮助读者掌握Python编程。第2版基于Python 3.8进行了全面更新，并增加了大量新内容。全书分为两大部分：基础知识和项目实践。主要特点：注重实践，每章都包含大量可以立即动手的练习；项目驱动，通过实际项目培养编程思维；讲解细致，适合零基础读者；包含大量实用案例和编程技巧；配套详细的在线学习资源。本书适合Python初学者、转行程序员，以及希望系统学习Python的读者。', '9787115546081', 9.5),
('数据密集型应用系统设计', '[美] Martin Kleppmann', 128.00, 40, '分布式系统', '本书是分布式系统设计领域的里程碑式著作，全面讲解了如何设计可扩展的数据密集型应用。作者结合丰富的工程实践经验，深入剖析了分布式系统设计中的核心问题。主要内容：数据系统基础、分布式数据、衍生数据。核心特点：深入浅出地解释复杂的技术概念；提供大量真实世界的系统设计案例；涵盖了NoSQL、消息队列、流处理等现代技术；分析了分布式系统中的各种权衡取舍；包含丰富的图表和技术对比。适合后端开发者、系统架构师，以及对分布式系统感兴趣的工程师阅读。', '9787519826338', 9.6),
('Go程序设计语言', '[美] Alan A. A. Donovan / [美] Brian W. Kernighan', 79.00, 65, '编程语言', '本书由Go语言核心开发者撰写，是学习Go语言的权威指南。书中系统地讲解了Go语言的基本概念、核心特性和实践经验。主要内容：基础知识、高级特性、底层机制、工程实践。特色亮点：由语言设计者编写，观点权威；包含大量精炼的示例代码；深入讲解Go的设计哲学；覆盖了工程实践中的常见问题；配有详细的练习和解答。本书适合想要系统学习Go语言的程序员，尤其是对系统编程感兴趣的开发者。', '9787111558422', 9.2),
('编码：隐匿在计算机软硬件背后的语言', '[美] Charles Petzold', 59.00, 45, '计算机基础', '本书是一部讲述计算机工作原理的经典著作，以生动有趣的方式揭示了计算机系统的本质。作者从最基本的概念开始，逐步展现了计算机系统的演变过程。核心内容：信息的表示、计算机基础、硬件架构、软件层面。本书特点：通俗易懂，几乎不需要技术背景；循序渐进，从简单原理到复杂系统；图文并茂，配有大量示意图；融入历史背景，增加趣味性；注重原理解释，而非技术细节。适合所有对计算机工作原理感兴趣的读者，是理解计算机系统的绝佳入门书籍。', '9787121016196', 9.3),
('Head First 设计模式（最新版）', '[美] Eric Freeman / [美] Elisabeth Robson', 119.00, 50, '软件工程', '本书以独特的方式讲解了23种设计模式，采用大量图片、对话和思维导图，让读者轻松理解设计模式的精髓。最新版本基于Java 8进行了全面更新。主要内容：面向对象基础、设计原则、创建型模式、结构型模式、行为型模式。特色亮点：视觉化学习方法，易于记忆；大量实际案例分析；包含模式应用的最佳实践；结合Java 8新特性的代码示例；提供在线补充资源。本书适合想要掌握设计模式的Java程序员，以及对面向对象设计感兴趣的开发者。', '9787111637325', 9.2);

