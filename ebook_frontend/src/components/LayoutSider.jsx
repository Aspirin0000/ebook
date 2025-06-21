import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { Layout, Menu } from 'antd';

const { Sider } = Layout;

function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}

const userItems = [
  getItem('首页', '/home', <PieChartOutlined />),
  getItem('购物车', '/cart', <ShoppingCartOutlined />),
  getItem('我的账户', 'sub1', <UserOutlined />, [
    getItem('个人资料', '/profile'),
    getItem('我的订单', '/orders'),
    getItem('注销', 'logout', <LogoutOutlined />),
  ]),
];

const adminItems = [
  getItem('图书管理', '/admin/books', <DesktopOutlined />),
  getItem('用户管理', '/admin/users', <TeamOutlined />),
  getItem('订单管理', '/admin/orders', <FileOutlined />),
  getItem('数据分析', 'sub2', <PieChartOutlined />, [
    getItem('图书排行', '/admin/book-ranking'),
    getItem('用户消费', '/admin/user-consumption'),
  ]),
];

const LayoutSider = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const [selectedKeys, setSelectedKeys] = useState([]);
  
  // 根据当前路径设置初始选中状态
  useEffect(() => {
    const currentPath = window.location.pathname;
    setSelectedKeys([currentPath]);
  }, []);
  
  // 从localStorage获取用户角色
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  
  // 处理菜单点击事件
  const handleMenuClick = (e) => {
    if (e.key === 'logout') {
      // 调用注销函数
      import('../service/user').then(module => {
        module.logout().then(() => {
          // 清除用户状态并重定向到登录页
          localStorage.removeItem('username');
          localStorage.removeItem('token');
          localStorage.removeItem('isAdmin');
          navigate('/login');
        });
      });
    } else {
      navigate(e.key);
      setSelectedKeys([e.key]); // 更新选中状态
    }
  };
  
  return (
    <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
      <div className="demo-logo-vertical" />
      <Menu 
        theme="dark" 
        selectedKeys={selectedKeys} 
        mode="inline" 
        items={userItems} 
        onClick={handleMenuClick}
      />
      
      {isAdmin && (
        <>
          <div style={{ color: 'rgba(255,255,255,0.5)', padding: '16px 24px 8px', fontSize: 12 }}>
            管理员功能
          </div>
          <Menu 
            theme="dark" 
            mode="inline" 
            items={adminItems} 
            selectedKeys={selectedKeys}
            defaultOpenKeys={['sub2']}
            onClick={handleMenuClick}
          />
        </>
      )}
    </Sider>
  );
};

export default LayoutSider;
