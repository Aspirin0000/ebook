import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { register } from '../service/login';
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const onFinish = async (values) => {
    console.log('注册信息:', values);
    let res = await register(values.username, values.password, "", values.email);

    messageApi.success('注册成功！');
    navigate("/");
  };
  
  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: '24px' }}>
      {contextHolder}
      <h2>用户注册</h2>
      <Form form={form} onFinish={onFinish}>
        <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input placeholder="用户名" />
        </Form.Item>
        <Form.Item name="email" rules={[{ type: 'email', message: '邮箱格式不正确' }, { required: true }]}>
          <Input placeholder="邮箱" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password placeholder="密码" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          dependencies={['password']}
          rules={[
            { required: true, message: '请确认密码' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('两次输入的密码不一致'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="确认密码" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>注册</Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Register;
