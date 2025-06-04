import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../../service/order';
import { Table, Button, Empty, message } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet';
import './Cart.css';
import { BooksContext } from '../../context/BooksContext';
import { UserContext } from '../../context/UserContext';
import {
  getCartsByUserId,
  deleteCartItem
} from '../../service/cart';

const CartPage = () => {
  const { books, loading: booksLoading, error: booksError } = useContext(BooksContext);
  const { user } = useContext(UserContext);
  const [cartItems, setCartItems] = useState([]);
  const [mergedCartItems, setMergedCartItems] = useState([]);
  const [, forceUpdate] = useState();
  const [cartLoading, setCartLoading] = useState(true);
  const [cartError, setCartError] = useState(null);

  // 加载用户购物车数据
  useEffect(() => {
    const loadCart = async () => {
      try {
        setCartLoading(true);
        if (user?.id) {
          const data = await getCartsByUserId(user.id);
          // 合并相同图书的购物车项
          const merged = data.reduce((acc, item) => {
            const existing = acc.find(i => i.bookId === item.bookId);
            if (existing) {
              existing.quantity += item.quantity;
            } else {
              acc.push({...item});
            }
            return acc;
          }, []);
          setCartItems(data);
          setMergedCartItems(merged);
        }
      } catch (err) {
        setCartError('加载购物车失败');
        message.error('加载购物车失败');
      } finally {
        setCartLoading(false);
      }
    };

    loadCart();
  }, [user]);

  // 处理删除商品
  const handleDeleteItem = async (bookId) => {
    try {
      const bookIdNum = parseInt(bookId, 10);
      // 删除所有该图书的购物车项
      const itemsToDelete = cartItems.filter(item => item.bookId === bookIdNum);
      await Promise.all(
        itemsToDelete.map(item => deleteCartItem(item.cartId))
      );
      const newCartItems = cartItems.filter(item => item.bookId !== bookIdNum);
      const newMergedItems = mergedCartItems.filter(item => item.bookId !== bookIdNum);
      
      setCartItems(newCartItems);
      setMergedCartItems(newMergedItems);
      message.success('删除成功');
      
      // 强制刷新组件
      forceUpdate();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const navigate = useNavigate();

  // 处理结算
  const handleCheckout = async () => {
    try {
      if (!user?.id) {
        message.warning('请先登录');
        return;
      }

      if (mergedCartItems.length === 0) {
        message.warning('购物车为空');
        return;
      }

      const orderData = {
        userId: user.id,
        items: mergedCartItems.map(item => ({
          bookId: item.bookId,
          quantity: item.quantity,
          price: books.find(b => b.id === item.bookId)?.price || 0
        })),
        totalAmount: mergedCartItems.reduce((total, item) => {
          const book = books.find(b => b.id === item.bookId);
          return total + (book?.price || 0) * item.quantity;
        }, 0)
      };

      await createOrder(orderData);
      message.success('订单创建成功');
      setCartItems([]);
      setMergedCartItems([]);
      navigate('/orders');
    } catch (error) {
      console.error('结算失败:', error);
      message.error('结算失败: ' + error.message);
    }
  };

  if (booksLoading || cartLoading) return <div className="text-white text-center p-8">加载中...</div>;
  if (booksError || cartError) return <div className="text-white text-center p-8">加载失败: {booksError || cartError}</div>;

  const columns = [
    {
      title: '商品信息',
      dataIndex: 'book',
      key: 'book',
      render: (book, record) => {
        // 从BooksContext获取完整的图书信息
        const fullBook = books.find(b => b.id === record.bookId) || book;
        return (
          <div className="book-info">
            <img
              src={fullBook?.cover || '/default-book.png'}
              alt={fullBook?.title || '图书封面'}
              className="cart-book-cover"
              onError={(e) => {
                e.target.src = '/default-book.png';
                e.target.alt = '默认图书封面';
              }}
            />
            <div className="book-details">
              <div className="book-title">{fullBook?.title || '未知图书'}</div>
              {fullBook?.isbn && (
                <div className="book-isbn">ISBN: {fullBook.isbn}</div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      title: '单价',
      dataIndex: 'price',
      key: 'price',
      render: (_, record) => {
        const fullBook = books.find(b => b.id === record.bookId);
        return (
          <span className="text-white">
            ¥{(fullBook?.price || 0).toFixed(2)}
          </span>
        );
      },
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity) => (
        <span className="text-white">{quantity}</span>
      ),
    },
    {
      title: '金额',
      key: 'total',
      render: (_, record) => {
        const fullBook = books.find(b => b.id === record.bookId);
        return (
          <span className="text-blue-400">
            ¥{((fullBook?.price || 0) * record.quantity).toFixed(2)}
          </span>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />}
          onClick={() => handleDeleteItem(parseInt(record.bookId, 10))}
          data-book-id={record.bookId}
          key={`delete-${record.bookId}`}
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
                dataSource={mergedCartItems.map((item, index) => ({
                  ...item,
                  key: `${item.bookId}-${index}`
                }))}
                pagination={false}
                rowKey="id"
              />
            </div>
            <div className="cart-footer">
              <div>
                <span className="text-white text-lg">总计：</span>
                <span className="total-amount">
                  ¥{mergedCartItems.reduce((total, item) => {
                    const book = books.find(b => b.id === item.bookId);
                    return total + (book?.price || 0) * item.quantity;
                  }, 0).toFixed(2)}
                </span>
              </div>
              <Button 
                type="primary"
                size="large"
                icon={<ShoppingOutlined />}
                className="checkout-button"
                onClick={handleCheckout}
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