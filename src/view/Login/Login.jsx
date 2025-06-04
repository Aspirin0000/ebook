import React, { useState, useContext } from 'react';
import { Form, Input, Button, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import './login.css';
import { Helmet } from 'react-helmet';
import { loginUser } from '../../service/user';

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const [errorMessage, setErrorMessage] = useState('');

  const onFinish = async (values) => {
    try {
      const response = await loginUser(values.username, values.password);
      
      if (response.success) {
        // 存储登录状态
        setUser({
          username: values.username,
          ...response.userData
        });
        setErrorMessage('');
        navigate('/');
      } else {
        if (response.errorType === 'username') {
          setErrorMessage('用户名不存在，请检查后重试');
        } else if (response.errorType === 'password') {
          setErrorMessage('密码错误，请重新输入');
        } else {
          setErrorMessage('用户名或密码错误！');
        }
      }
    } catch (error) {
      console.error('登录失败:', error);
      setErrorMessage('登录失败，请稍后重试');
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
        {errorMessage && (
          <Alert
            message={errorMessage}
            type="error"
            showIcon
            style={{ marginBottom: 24 }}
          />
        )}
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