import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Upload, message, Avatar, Card, Tabs } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons';
import { getProfile, updateProfile, changePassword, updateAvatar } from '../service/user';


const Profile = () => {
  const [form] = Form.useForm();
  const [avatar, setAvatar] = useState('https://randomuser.me/api/portraits/men/1.jpg');
  const [activeTab, setActiveTab] = useState('profile');
  const [userInfo, setUserInfo] = useState(null);
  

  const [messageApi, contextHolder] = message.useMessage();


  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      console.log('用户数据响应:', response);
      
      // 检查返回数据格式
      const userData = response?.data || response;
      console.log('实际用户数据:', userData);
      
      setUserInfo(userData);
      
      // 如果有头像数据，更新头像状态
      if (userData?.avatar) {
        setAvatar(userData.avatar);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
      messageApi.error('获取用户信息失败');
    }
  };
  
  useEffect(() => {
    fetchProfile();
  }, []);
  
  // 添加effect监听userInfo变化，同步到表单
  useEffect(() => {
    if (userInfo) {
      form.setFieldsValue(userInfo);
    }
  }, [userInfo, form]);
  
  const onFinishProfile = async (values) => {
    try {
      await updateProfile(values);
      // 更新本地状态
      setUserInfo({ ...userInfo, ...values });
      messageApi.success('个人信息更新成功！');
    } catch (error) {
      console.error('更新个人信息失败:', error);
      messageApi.error('更新个人信息失败');
    }
  };
  
  const onFinishPassword = async (values) => {
    try {
      await changePassword(values.currentPassword, values.newPassword);
      messageApi.success('密码更新成功！');
    } catch (error) {
      console.error('更新密码失败:', error);
      messageApi.error('更新密码失败');
    }
  };
  
  const handleAvatarChange = async (info) => {
    if (info.file) {
      try {
        const file = info.file.originFileObj;
        const result = await updateAvatar(file);
        
        if (result) {
          messageApi.success('头像上传成功');
          window.location.href = window.location.href;
        } else {
          messageApi.error('头像上传失败');
        }
      } catch (error) {
        console.error('头像上传失败:', error);
        messageApi.error('头像上传失败');
      }
    }
  };
  
  const uploadProps = {
    name: 'avatar',
    showUploadList: false,
    onChange: handleAvatarChange,
    customRequest: ({ file, onSuccess }) => {
      // 空函数防止默认上传
      setTimeout(() => onSuccess("ok"), 0);
    }
  };
  
  return (
    <div style={{ padding: '24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Upload {...uploadProps}>
          <Avatar 
            size={120} 
            src={avatar} 
            icon={<UserOutlined />} 
            style={{ cursor: 'pointer' }}
          />
        </Upload>
        <h2 style={{ marginTop: 16 }}>
          {userInfo ? (userInfo.name || '未设置用户名') : '加载中...'}
        </h2>
      </div>
      {contextHolder}
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <Tabs.TabPane tab="个人信息" key="profile">
              <Form
              form={form}
              layout="vertical"
              initialValues={userInfo || {}}
              onFinish={onFinishProfile}
              style={{ maxWidth: 600, margin: '0 auto' }}
            >
              <Form.Item 
                name="name" 
                label="用户名"
                rules={[{ required: true, message: '请输入用户名' }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
              
              <Form.Item 
                name="email" 
                label="邮箱"
                rules={[{ type: 'email', message: '邮箱格式不正确' }, { required: true }]}
              >
                <Input prefix={<MailOutlined />} />
              </Form.Item>
              
              <Form.Item 
                name="phone" 
                label="电话"
                rules={[{ pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码' }]}
              >
                <Input prefix={<PhoneOutlined />} />
              </Form.Item>
              
              <Form.Item 
                name="address" 
                label="地址"
              >
                <Input prefix={<HomeOutlined />} />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  更新信息
                </Button>
              </Form.Item>
            </Form>
          </Tabs.TabPane>
          
          <Tabs.TabPane tab="修改密码" key="password">
            <Form
              layout="vertical"
              onFinish={onFinishPassword}
              style={{ maxWidth: 600, margin: '0 auto' }}
            >
              <Form.Item 
                name="currentPassword" 
                label="当前密码"
                rules={[{ required: true, message: '请输入当前密码' }]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item 
                name="newPassword" 
                label="新密码"
                rules={[{ required: true, message: '请输入新密码' }]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item 
                name="confirmPassword" 
                label="确认新密码"
                dependencies={['newPassword']}
                rules={[
                  { required: true, message: '请确认新密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPassword') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不匹配'));
                    },
                  }),
                ]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit">
                  修改密码
                </Button>
              </Form.Item>
            </Form>
          </Tabs.TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default Profile;
