import React from 'react';
import { Table, Button, InputNumber, Empty } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet';
import { books } from '../../components/books/books';
import './Cart.css';

const CartPage = () => {
  // 从 books 数组中选择3本书作为示例
  const cartItems = [
    {
      id: 1,
      book: books[0], // 算法（第4版）
      quantity: 1,
      price: books[0].price
    },
    {
      id: 2,
      book: books[2], // 代码整洁之道
      quantity: 2,
      price: books[2].price
    },
    {
      id: 3,
      book: books[4], // 图解HTTP
      quantity: 1,
      price: books[4].price
    }
  ];

  const columns = [
    {
      title: '商品信息',
      dataIndex: 'book',
      key: 'book',
      render: (book) => (
        <div className="book-info">
          <img 
            src={book.cover} 
            alt={book.title}
            className="cart-book-cover"
          />
          <div className="book-details">
            <div className="book-title">{book.title}</div>
            <div className="book-isbn">ISBN: {book.isbn}</div>
          </div>
        </div>
      ),
    },
    {
      title: '单价',
      dataIndex: 'price',
      key: 'price',
      render: (price) => (
        <span className="text-white">
          ¥{price.toFixed(2)}
        </span>
      ),
    },
    {
      title: '数量',
      key: 'quantity',
      render: (_, record) => (
        <div className="quantity-input">
          <InputNumber
            min={1}
            max={record.book.stock}
            defaultValue={record.quantity}
            onChange={(value) => console.log(value)}
          />
        </div>
      ),
    },
    {
      title: '金额',
      key: 'total',
      render: (_, record) => (
        <span className="text-blue-400">
          ¥{(record.price * record.quantity).toFixed(2)}
        </span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />}
          onClick={() => console.log('删除')}
        >
          删除
        </Button>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>购物车 - EBook电子书城</title>
      </Helmet>
      <div className="cart-container">
        <h1 className="cart-title">购物车</h1>
        
        {cartItems.length > 0 ? (
          <>
            <div className="cart-table">
              <Table 
                columns={columns} 
                dataSource={cartItems}
                pagination={false}
                rowKey="id"
              />
            </div>
            <div className="cart-footer">
              <div>
                <span className="text-white text-lg">总计：</span>
                <span className="total-amount">
                  ¥{cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                </span>
              </div>
              <Button 
                type="primary"
                size="large"
                icon={<ShoppingOutlined />}
                className="checkout-button"
                onClick={() => console.log('结算')}
              >
                结算
              </Button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-white text-lg">购物车是空的</span>
              }
            />
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;