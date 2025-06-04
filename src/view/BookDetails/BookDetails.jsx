import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Row, Col, Card, Button, Tag, Rate, Divider, Typography, Alert } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet';
import './BookDetails.css';
import { BooksContext } from '../../context/BooksContext';
import { UserContext } from '../../context/UserContext';
import { addToCart } from '../../service/cart';

const { Text } = Typography;

const BookDetailsPage = () => {
  const { id } = useParams();
  const { books, loading, error } = useContext(BooksContext);
  const { user } = useContext(UserContext);
  const [addingToCart, setAddingToCart] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('info');

  if (loading) return <div className="text-white text-center p-8">加载中...</div>;
  if (error) return <div className="text-white text-center p-8">加载失败: {error}</div>;
  
  const book = books.find(b => b.id === parseInt(id));
  if (!book) {
    return <div className="text-white text-center p-8">图书不存在</div>;
  }

  const handleAddToCart = async () => {
    if (!user) {
      setAlertMessage('请先登录');
      setAlertType('warning');
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart({
        userId: user.id,
        bookId: book.id,
        quantity: 1,
        price: book.price
      });
      setAlertMessage('已添加到购物车');
      setAlertType('success');
    } catch (error) {
      setAlertMessage('添加到购物车失败');
      setAlertType('error');
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{book.title} - EBook电子书城</title>
      </Helmet>
      <div className="book-details-container">
       {alertMessage && (
         <Alert
           message={alertMessage}
           type={alertType}
           showIcon
           closable
           style={{ marginBottom: 16 }}
           onClose={() => setAlertMessage('')}
         />
       )}
        <Card className="book-detail-card">
          <Row gutter={24}>
            {/* 封面图片 */}
            <Col span={6}>
              <div className="book-cover-wrapper">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="details-book-cover"
                />
              </div>
            </Col>

            {/* 基本信息 */}
            <Col span={18}>
              <h1 className="book-title">{book.title}</h1>
              <div className="book-meta">
                <div className="meta-row">
                  <span className="meta-label">作者：</span>
                  <span className="meta-value">{book.author}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">ISBN：</span>
                  <span className="meta-value">{book.isbn}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">分类：</span>
                  <Tag color="blue">{book.category}</Tag>
                </div>
                <div className="meta-row">
                  <span className="meta-label">评分：</span>
                  <Rate disabled defaultValue={book.rating} allowHalf />
                  <span className="rating-value">{book.rating}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">库存：</span>
                  <Text className={book.stock < 10 ? 'stock-low' : 'stock-normal'}>
                    {book.stock < 10 ? '库存紧张' : '库存充足'} ({book.stock}本)
                  </Text>
                </div>
                <div className="price-action">
                  <div className="price">
                    <span className="currency">¥</span>
                    <span className="amount">{book.price.toFixed(2)}</span>
                  </div>
                  <Button
                    type="primary"
                    icon={<ShoppingCartOutlined />}
                    size="large"
                    className="cart-button"
                    onClick={handleAddToCart}
                    loading={addingToCart}
                    disabled={book.stock <= 0}
                  >
                    加入购物车
                  </Button>
                </div>
              </div>
            </Col>
          </Row>

          {/* 图书简介 */}
          <Divider />
          <div className="description">
            <h2 className="description-title">图书简介</h2>
            <div className="description-content">
              {book.description.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default BookDetailsPage;