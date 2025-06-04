import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { Helmet } from 'react-helmet';

const Login = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    if (values.username === 'admin' && values.password === '123456') {
      // 存储登录状态
      localStorage.setItem('isLogin', 'true');
      localStorage.setItem('user', JSON.stringify({ username: values.username }));
      message.success('登录成功！');
      navigate('/');
    } else {
      message.error('用户名或密码错误！');
    }
  };

  return (
    <>
     <Helmet>
        <title>登录 - EBook电子书城</title>
      </Helmet>
     <div className="login-container">
      <div className="login-box">
        
        <h2>EBook 电子书城</h2>
        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名！' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码！' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              登录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
    </>
   
  );
};

export default Login;