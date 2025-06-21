import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Tag, Card, Space, DatePicker, Badge, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { getAllOrders } from '../../service/order';
import moment from 'moment';

const { RangePicker } = DatePicker;

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    startTime: '',
    endTime: ''
  });
  const [expandedRowKeys, setExpandedRowKeys] = useState([]);
  
  useEffect(() => {
    fetchOrders();
  }, [searchParams]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await getAllOrders(
        searchParams.keyword,
        0,
        100,
        searchParams.startTime,
        searchParams.endTime
      );
      
      if (response && response.orders) {
        const formattedOrders = response.orders.map(order => ({
          id: order.id.toString(),
          userId: order.userId,
          amount: order.totalPrice / 100,
          status: order.status === 0 ? '已取消' : 
                  order.status === 1 ? '已支付' : 
                  order.status === 2 ? '已发货' : 
                  order.status === 3 ? '已完成' : '待支付',
          createTime: new Date(order.createAt).toLocaleString(),
          address: order.address,
          phone: order.phone,
          items: order.items.map(item => ({
            id: item.bookId,
            title: item.bookTitle,
            price: item.price / 100,
            count: item.amount
          }))
        }));
        setOrders(formattedOrders);
      }
    } catch (error) {
      console.error('获取订单失败:', error);
      message.error('获取订单数据失败');
    } finally {
      setLoading(false);
    }
  };
  
  const getStatusColor = (status) => {
    switch(status) {
      case '待支付': return 'orange';
      case '已支付': return 'blue';
      case '已发货': return 'purple';
      case '已完成': return 'green';
      case '已取消': return 'red';
      default: return 'gray';
    }
  };
  
  const handleSearch = (value) => {
    setSearchParams(prev => ({
      ...prev,
      keyword: value
    }));
  };
  
  const handleDateChange = (dates) => {
    if (dates && dates[0] && dates[1]) {
      // 格式化为后端API要求的字符串格式：YYYY-MM-DDTHH:mm:ss
      setSearchParams(prev => ({
        ...prev,
        startTime: dates[0].add(-8,'hours').format('YYYY-MM-DDTHH:mm:ss'),
        endTime: dates[1].add(-8,'hours').format('YYYY-MM-DDTHH:mm:ss')
        
      }));
    } else {
      setSearchParams(prev => ({
        ...prev,
        startTime: '',
        endTime: ''
      }));
    }
  };
  
  const columns = [
    {
      title: '订单号',
      dataIndex: 'id',
      key: 'id',
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>
    },
    {
      title: '用户ID',
      dataIndex: 'userId',
      key: 'userId',
      align: 'center',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `¥${amount.toFixed(2)}`,
      align: 'right',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>,
      align: 'center',
    },
    {
      title: '下单时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '收货地址',
      dataIndex: 'address',
      key: 'address',
      width: 200,
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => {
        const isExpanded = expandedRowKeys.includes(record.id);
        return (
          <Space size="small">
            <Button 
              type="link" 
              onClick={() => toggleExpand(record.id)}
            >
              {isExpanded ? '收起详情' : '查看详情'}
            </Button>
            {record.status === '待支付' && (
              <Button type="link" danger>取消订单</Button>
            )}
            {record.status === '已支付' && (
              <Button type="link">发货</Button>
            )}
          </Space>
        );
      },
    },
  ];
  
  const toggleExpand = (orderId) => {
    setExpandedRowKeys(prevKeys => {
      if (prevKeys.includes(orderId)) {
        return prevKeys.filter(key => key !== orderId);
      } else {
        return [...prevKeys, orderId];
      }
    });
  };
  
  const expandedRowRender = (record) => {
    if (!record.items || record.items.length === 0) {
      return <div style={{ padding: '16px 50px' }}>此订单没有图书信息</div>;
    }
    
    const itemColumns = [
      {
        title: '图书',
        dataIndex: 'title',
        key: 'title',
      },
      {
        title: '单价',
        dataIndex: 'price',
        key: 'price',
        render: (price) => `¥${price.toFixed(2)}`,
        align: 'right',
      },
      {
        title: '数量',
        dataIndex: 'count',
        key: 'count',
        align: 'center',
      },
      {
        title: '小计',
        key: 'subtotal',
        render: (_, item) => `¥${(item.price * item.count).toFixed(2)}`,
        align: 'right',
      },
    ];
    
    return (
      <div style={{ padding: '0 50px 16px 50px' }}>
        <h4 style={{ marginBottom: 16 }}>购买图书</h4>
        <Table 
          columns={itemColumns} 
          dataSource={record.items} 
          pagination={false}
          rowKey="id"
        />
      </div>
    );
  };
  
  const statusOptions = [
    { value: '待支付', label: '待支付' },
    { value: '已支付', label: '已支付' },
    { value: '已发货', label: '已发货' },
    { value: '已完成', label: '已完成' },
    { value: '已取消', label: '已取消' },
  ];
  
  const userIdOptions = [
    { value: 1, label: 'admin (1)' },
    { value: 2, label: 'aspirin (2)' },
    { value: 3, label: 'vip_user (3)' },
    { value: 4, label: 'test_user (4)' },
    { value: 5, label: 'new_user (5)' },
  ];
  
  return (
    <div style={{ padding: '24px' }}>
      <h2>订单管理</h2>
      
      <Card style={{ marginBottom: 24 }}>
        <Space wrap>
          <Input
            placeholder="搜索书籍名称"
            prefix={<SearchOutlined />}
            style={{ width: 250 }}
            value={searchParams.keyword}
            onChange={(e) => handleSearch(e.target.value)}
          />
          
          <RangePicker 
            showTime
            onChange={handleDateChange}
            placeholder={['开始日期', '结束日期']}
          />
        </Space>
      </Card>
      
      <div style={{ marginBottom: 16 }}>
        <Badge status="processing" text={`总订单: ${orders.length}`} style={{ marginRight: 16 }} />
        <Badge status="success" text={`已完成: ${orders.filter(o => o.status === '已完成').length}`} style={{ marginRight: 16 }} />
        <Badge status="error" text={`已取消: ${orders.filter(o => o.status === '已取消').length}`} />
      </div>
      
      <Table 
        columns={columns} 
        dataSource={orders} 
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200 }}
        expandable={{
          expandedRowRender,
          expandedRowKeys,
          rowExpandable: record => record.items && record.items.length > 0,
          expandIcon: () => null, // 隐藏默认展开图标
        }}
      />
    </div>
  );
};

export default OrderManagement;
