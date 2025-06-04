import React from 'react';
import { Card, Row, Col } from 'antd';
import { Link } from 'react-router-dom';
import { books } from '../../components/books/books';
import { Helmet } from 'react-helmet';
import './Home.css';

const { Meta } = Card;

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>首页 - EBook电子书城</title>
      </Helmet>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-white">欢迎来到电子书城</h1>
        
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-white">精选图书</h2>
          <Row gutter={[16, 24]}>
            {books.map(book => (
              <Col xs={24} sm={12} md={8} lg={6} key={book.id}>
                <Link to={`/books/${book.id}`}>
                  <Card
                    hoverable
                    cover={
                      <div className="book-cover-container">
                        <img 
                          alt={book.title}
                          src={book.cover}
                          className="book-cover-image"
                        />
                      </div>
                    }
                    className="book-card"
                    style={{
                      background: '#141414',
                      border: '1px solid #303030'
                    }}
                  >
                    <Meta
                      title={
                        <span className="book-title">
                          {book.title}
                        </span>
                      }
                      description={
                        <div className="book-details">
                          <p className="book-author">{book.author}</p>
                          <p className="book-price">
                            ¥{book.price.toFixed(2)}
                          </p>
                        </div>
                      }
                    />
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </section>
      </div>
    </>
  );
};

export default HomePage;