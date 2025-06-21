import React, { useState } from 'react';
import { LockOutlined, UserOutlined , UpCircleFilled} from '@ant-design/icons';
import { Button, Checkbox, Form, Input, Flex, message } from 'antd';
import { login } from '../service/login';
import { getIsAdmin } from '../service/user';
import { useNavigate } from "react-router-dom";
import { Typography , Divider} from 'antd';
const { Title } = Typography;

const LoginPage = () => {

  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const onFinish = async (values) => {
    console.log('Received values of form: ', values);
    let res = await login(values.username, values.password);
    console.log(res.ok);
    if(res.ok==true)
    {
      // 存储用户凭证
      localStorage.setItem('username', values.username);
      localStorage.setItem('token', res.token); // 存储token
      
      // 获取管理员状态
      try {
        const adminRes = await getIsAdmin();
        localStorage.setItem('isAdmin', adminRes.isAdmin);
      } catch (error) {
        console.error('获取管理员状态失败:', error);
        localStorage.setItem('isAdmin', false);
      }
      
      messageApi.success('Login success!');
      navigate("/");
    }
    else messageApi.error(res.message);
  };
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundImage: 'linear-gradient(to bottom,rgb(0, 0, 0),rgb(34, 44, 58))',
      padding: '24px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        padding: '32px',
        backgroundColor: '#00002',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      }}>
    {contextHolder}
    <Title style={{ 
      textAlign: 'center', 
      color: 'white',
      textShadow: '0 2px 4px rgba(0,0,0,0.5)',
      marginBottom: '24px'
    }}>欢迎来到电子书城</Title>
    <Divider style={{ 
      color: '#cbd5e0', 
      borderColor: '#4a5568',
      fontStyle: 'italic',
      fontFamily: "'Brush Script MT', cursive",
      fontSize: '0.8em'
    }}>Books are All You Need</Divider>
    <Form
      name="login"
      initialValues={{ remember: true }}
      style={{ width: '100%' }}
      onFinish={onFinish}
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: 'Please input your Username!' }]}
      >
        <Input prefix={<UserOutlined />} placeholder="Username" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please input your Password!' }]}
      >
        <Input prefix={<LockOutlined />} type="password" placeholder="Password" />
      </Form.Item>

      {/*To do 忘记密码功能*/}
      {/* <Form.Item>
        <Flex justify="space-between" align="center">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>Remember me</Checkbox>
          </Form.Item>
          <a href="">Forgot password</a>
        </Flex>
      </Form.Item> */}

      <Form.Item>
        <Button block type="primary" htmlType="submit" icon={<UpCircleFilled />} iconPosition='end'>
          Log in
        </Button>
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <a href="/register">Register now!</a>
        </div>
      </Form.Item>
    </Form>
      </div>
    </div>
  );
};
export default LoginPage;
