import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Tag, Popconfirm, message, Card, Space, DatePicker } from 'antd';
import { SearchOutlined, UserDeleteOutlined, UserSwitchOutlined } from '@ant-design/icons';
import { getAllUsers, changeUserBanStatus } from '../../service/user';

const { RangePicker } = DatePicker;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  
  // 空状态提示（作为派生状态）
  const isEmpty = users.length === 0 && !loading;
  
  const fetchUsers = async (page = pagination.current, size = pagination.pageSize) => {
    setLoading(true);
    setShowLoading(true);
    
    try {
      const backendPage = page - 1; // 转换为后端页码
      const formattedStartTime = startTime ? startTime.format('YYYY-MM-DD') : null;
      const formattedEndTime = endTime ? endTime.format('YYYY-MM-DD') : null;
      
      const response = await getAllUsers(
        searchText, 
        backendPage, 
        size,
        formattedStartTime,
        formattedEndTime
      );
      
      if (response && response.error) {
        message.error(`获取用户列表失败: ${response.error}`);
        setUsers([]);
        setPagination({...pagination, total: 0});
      } else if (response && response.users && Array.isArray(response.users)) {
        // 正确处理分页响应
        setUsers(response.users);
        setPagination({
          ...pagination,
          total: response.total,
          current: page
        });
      } else {
        setUsers([]);
        setPagination({...pagination, total: 0});
      }
      
    } catch (error) {
      console.error('获取用户列表失败:', error);
      message.error('获取用户列表失败: ' + error.message);
    } finally {
      setLoading(false);
      setTimeout(() => setShowLoading(false), 300);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  const handleSearch = (value) => {
    setSearchText(value);
    fetchUsers(1); // 搜索时回到第一页
  };
  
  const handleDateChange = (dates) => {
    if (dates) {
      setStartTime(dates[0]);
      setEndTime(dates[1]);
    } else {
      setStartTime(null);
      setEndTime(null);
    }
  };
  
  const handleApplyFilter = () => {
    fetchUsers(1);
  };
  
  const handleBanUser = async (id) => {
    try {
      const result = await changeUserBanStatus(id, true);
      if (result) {
        message.success('用户已封禁');
        fetchUsers(); // 刷新数据
      }
    } catch (error) {
      console.error('封禁用户失败:', error);
      message.error('封禁用户失败: ' + error.message);
    }
  };
  
  const handleUnbanUser = async (id) => {
    try {
      const result = await changeUserBanStatus(id, false);
      if (result) {
        message.success('用户已解封');
        fetchUsers(); // 刷新数据
      }
    } catch (error) {
      console.error('解封用户失败:', error);
      message.error('解封用户失败: ' + error.message);
    }
  };
  
  const columns = [
    {
      title: '用户ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: '用户名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '用户类型',
      dataIndex: 'level',
      key: 'level',
      render: (level) => (
        <Tag color={level === 1 ? 'gold' : 'blue'}>
          {level === 1 ? '管理员' : '普通用户'}
        </Tag>
      ),
    },
    {
      title: '注册日期',
      dataIndex: 'createTime',
      key: 'createTime',
      sorter: (a, b) => new Date(a.createTime) - new Date(b.createTime),
    },
    {
      title: '状态',
      key: 'status',
      render: (_, record) => (
        <Tag color={record.ban ? 'red' : 'green'}>
          {record.ban ? '已封禁' : '正常'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          {record.level === 0 && !record.ban && (
            <Popconfirm 
              title="确定要封禁此用户吗?" 
              onConfirm={() => handleBanUser(record.id)}
              okText="是" 
              cancelText="否"
            >
              <Button type="link" danger icon={<UserDeleteOutlined />}>封禁</Button>
            </Popconfirm>
          )}
          {record.level === 0 && record.ban && (
            <Popconfirm 
              title="确定要解封此用户吗?" 
              onConfirm={() => handleUnbanUser(record.id)}
              okText="是" 
              cancelText="否"
            >
              <Button type="link" icon={<UserSwitchOutlined />}>解封</Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];
  
  return (
    <div style={{ padding: '24px' }}>
      <h2>用户管理</h2>
      
      <Card style={{ marginBottom: 24 }}>
        <Space>
          <Input
            placeholder="搜索用户名或邮箱"
            prefix={<SearchOutlined />}
            style={{ width: 200 }}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <RangePicker 
            onChange={handleDateChange}
            placeholder={['开始日期', '结束日期']}
          />
          <Button type="primary" onClick={handleApplyFilter}>应用筛选</Button>
        </Space>
      </Card>
      
      {showLoading ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p>正在加载用户数据...</p>
            <div style={{ marginTop: 20 }}>
              <div className="ant-spin ant-spin-lg ant-spin-spinning">
                <span className="ant-spin-dot ant-spin-dot-spin">
                  <i className="ant-spin-dot-item"></i>
                  <i className="ant-spin-dot-item"></i>
                  <i className="ant-spin-dot-item"></i>
                  <i className="ant-spin-dot-item"></i>
                </span>
              </div>
            </div>
          </div>
        </Card>
      ) : isEmpty ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p>暂无用户数据</p>
            <Button type="primary" onClick={() => fetchUsers()} loading={loading}>
              重新加载
            </Button>
          </div>
        </Card>
      ) : (
        <Table 
          columns={columns} 
          dataSource={users} 
          rowKey="id"
          loading={loading}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            onChange: (page, pageSize) => {
              setPagination({ ...pagination, current: page, pageSize });
              fetchUsers(page, pageSize);
            },
            onShowSizeChange: (current, size) => {
              setPagination({ ...pagination, current: 1, pageSize: size });
              fetchUsers(1, size);
            }
          }}
        />
      )}
    </div>
  );
};

export default UserManagement;
