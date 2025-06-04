import React, { useState } from 'react';
import { Card, Form, Input, Button, message, Avatar, Divider } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet';
import './Profile.css';

const { TextArea } = Input;

const ProfilePage = () => {
  const userStr = localStorage.getItem('user');
  const initialUser = userStr ? JSON.parse(userStr) : { username: 'admin' };
  
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (values) => {
    const updatedUser = { ...initialUser, ...values };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    message.success('个人信息更新成功！');
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    if (isEditing) {
      // 触发文件选择
      document.getElementById('avatar-upload').click();
    }
  };

  return (
    <>
      <Helmet>
        <title>个人信息 - EBook电子书城</title>
      </Helmet>
      <div className="profile-container">
        <Card className="profile-card">
          <div className="profile-header">
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  // 处理头像上传
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const updatedUser = {
                      ...initialUser,
                      avatar: event.target.result
                    };
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                    message.success('头像更新成功！');
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <Avatar 
              size={100}
              src={initialUser.avatar || '/default-avatar.png'} // 设置默认头像
              icon={!initialUser.avatar && !'/default-avatar.png' && <UserOutlined />}
              className="profile-avatar"
              style={{
                cursor: isEditing ? 'pointer' : 'default',
                border: '2px solid #303030',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
              }}
              onClick={handleAvatarClick}
            />
            <h1 className="profile-title">个人信息</h1>
          </div>

          <Divider />

          <Form
            form={form}
            layout="vertical"
            initialValues={{
              username: initialUser.username,
              signature: initialUser.signature || '',
              email: initialUser.email || '',
            }}
            onFinish={handleSubmit}
          >
            <Form.Item
              label="用户名"
              name="username"
            >
              <Input 
                disabled={!isEditing}
                placeholder="请输入用户名"
              />
            </Form.Item>

            <Form.Item
              label="电子邮箱"
              name="email"
            >
              <Input 
                disabled={!isEditing}
                placeholder="请输入电子邮箱"
              />
            </Form.Item>

            <Form.Item
              label="个性签名"
              name="signature"
            >
              <TextArea
                disabled={!isEditing}
                placeholder="写点什么来介绍自己吧"
                autoSize={{ minRows: 3, maxRows: 6 }}
              />
            </Form.Item>

            <Form.Item>
              {!isEditing ? (
                <Button 
                  type="primary" 
                  onClick={() => setIsEditing(true)}
                >
                  编辑资料
                </Button>
              ) : (
                <div className="button-group">
                  <Button 
                    type="primary" 
                    htmlType="submit"
                  >
                    保存
                  </Button>
                  <Button 
                    onClick={() => {
                      setIsEditing(false);
                      form.resetFields();
                    }}
                  >
                    取消
                  </Button>
                </div>
              )}
            </Form.Item>
          </Form>
        </Card>
      </div>
    </>
  );
};

export default ProfilePage;