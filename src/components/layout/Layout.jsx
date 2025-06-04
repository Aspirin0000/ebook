import React, { useState, useContext } from 'react';
import { Layout, Menu, Input, Empty, AutoComplete, Spin } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BooksContext } from '../../context/BooksContext';
import {
  UserOutlined,
  ShoppingOutlined,
  BookOutlined,
  HomeOutlined,
  SearchOutlined
} from '@ant-design/icons';
import './layout.css';

const { Header, Sider, Content, Footer } = Layout;

export default function MyLayout({ children }) {
  const { books, loading, error } = useContext(BooksContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);
  const [options, setOptions] = useState([]);

  if (loading) return <Spin size="large" className="full-page-spin" />;
  if (error) return <div className="text-white text-center p-8">加载失败: {error}</div>;

  // 如果是登录页面，不显示布局
  if (location.pathname === '/login') {
    return children;
  }

  // 搜索处理函数
  const handleSearch = (value) => {
    if (!value.trim()) {
      setOptions([]);
      return;
    }

    const searchResults = books?.filter(book =>
      book.title.toLowerCase().includes(value.toLowerCase()) ||
      book.author.toLowerCase().includes(value.toLowerCase()) ||
      book.category.toLowerCase().includes(value.toLowerCase())
    );

    const formattedOptions = searchResults.map(book => ({
      value: book.title,
      label: (
        <div className="search-option">
          <img src={book.cover} alt={book.title} className="search-option-cover" />
          <div className="search-option-info">
            <div className="search-option-title">{book.title}</div>
            <div className="search-option-author">{book.author}</div>
          </div>
        </div>
      ),
      book: book
    }));

    setOptions(formattedOptions);
  };

  // 选择处理函数
  const handleSelect = (value, option) => {
    navigate(`/books/${option.book.id}`);
  };

  return (
    <Layout className="layout">
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={setCollapsed}
        className="sider"
        theme="dark"
        style={{ background: '#141414' }}
      >
        <div className="logo">
          <h2 className="logo-text">
            {collapsed ? 'E' : 'EBook'}
          </h2>
        </div>
        <Menu 
          theme="dark"
          mode="inline" 
          selectedKeys={[location.pathname]}
          className="menu-divider"
          style={{ background: '#141414' }}
        >
          <Menu.Item key="/" icon={<HomeOutlined />}>
            <Link to="/">首页</Link>
          </Menu.Item>
          <Menu.Item key="/books" icon={<BookOutlined />}>
            <Link to="/books/1">图书详情</Link>
          </Menu.Item>
          <Menu.Item key="/cart" icon={<ShoppingOutlined />}>
            <Link to="/cart">购物车</Link>
          </Menu.Item>
          <Menu.Item key="/orders" icon={<ShoppingOutlined />}>
            <Link to="/orders">我的订单</Link>
          </Menu.Item>
          <Menu.Item key="/profile" icon={<UserOutlined />}>
            <Link to="/profile">个人信息</Link>
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout className={`main-layout ${collapsed ? 'collapsed' : 'expanded'}`}>
        <Header className="header">
          <div className="search-wrapper">
            <AutoComplete
              options={options}
              onSearch={handleSearch}
              onSelect={handleSelect}
              notFoundContent={
                <Empty 
                  image={Empty.PRESENTED_IMAGE_SIMPLE} 
                  description="未找到相关图书"
                />
              }
              style={{ width: '100%' }}
            >
              <Input
                placeholder="搜索书籍、作者..."
                prefix={<SearchOutlined />}
                className="search-input"
              />
            </AutoComplete>
          </div>
          <div className="header-actions">
            <Link to="/cart">
              <ShoppingOutlined className="icon-button" />
            </Link>
            <Link to="/profile">
              <UserOutlined className="icon-button" />
            </Link>
          </div>
        </Header>

        <Content className="content">
          <div className="content-container">
            {children}
          </div>
        </Content>

        <Footer className="footer">
          电子书城 ©{new Date().getFullYear()} 版权所有
        </Footer>
      </Layout>
    </Layout>
  );
}