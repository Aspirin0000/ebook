import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Tag, 
  Button, 
  Popconfirm, 
  message, 
  Card, 
  Spin,
  Form,
  Input,
  DatePicker,
  Row,
  Col
} from 'antd';
import { HistoryOutlined, SearchOutlined } from '@ant-design/icons';
import { getOrders } from '../service/order';
import moment from 'moment';

const { RangePicker } = DatePicker;

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm();
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    startTime: '',
    endTime: ''
  });
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        
        
        // 调用API获取订单数据（使用默认参数）
        const response = await getOrders('', 0, 10, '', '');
        console.log(response);

        // 转换API响应为前端所需格式
        const formattedOrders = response.orders.map(order => ({
          id: order.id.toString(),
          date: new Date(order.createAt).toLocaleString(),
          amount: order.totalPrice / 100,
          status: order.status === 0 ? '已取消' : 
                  order.status === 1 ? '已支付' : 
                  order.status === 2 ? '已发货' : 
                  order.status === 3 ? '已完成' : '待支付',
          items: order.items.map(item => ({
            id: item.bookId,
            title: item.bookTitle,
            price: item.price / 100,
            count: item.amount
          }))
        }));
        
        setOrders(formattedOrders);
    } catch (error) {
      console.error('获取订单失败:', error);
      messageApi.error('获取订单数据失败');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, []);
  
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
  
  const columns = [
    {
      title: '订单号',
      dataIndex: 'id',
      key: 'id',
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>
    },
    {
      title: '下单日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '订单金额',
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
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <div>
          <Button type="link" onClick={() => handleViewDetail(record)}>查看详情</Button>
          {record.status === '待支付' && (
            <Button type="link" onClick={() => handlePay(record.id)}>支付</Button>
          )}
          {record.status === '待支付' && (
            <Popconfirm 
              title="确定要取消订单吗?" 
              onConfirm={() => handleCancel(record.id)}
              okText="是" 
              cancelText="否"
            >
              <Button type="link" danger>取消</Button>
            </Popconfirm>
          )}
        </div>
      ),
    },
  ];
  
  const expandedRowRender = (record) => {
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
      <Table 
        columns={itemColumns} 
        dataSource={record.items} 
        pagination={false}
        rowKey="id"
      />
    );
  };
  
  const handleViewDetail = (order) => {
    console.log('查看订单详情:', order);
    // TODO: 跳转到订单详情页
  };
  
  const handlePay = (orderId) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: '已支付' } : order
    ));
    messageApi.success('支付成功！');
  };
  
  const handleCancel = (orderId) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: '已取消' } : order
    ));
    messageApi.success('订单已取消');
  };
  
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === '已完成').length;
  
  // 处理搜索表单提交
  const handleSearch = (values) => {
    const params = {
      keyword: values.keyword || '',
      startTime: values.dateRange?.[0] ? values.dateRange[0].format('YYYY-MM-DDTHH:mm:ss') : '',
      endTime: values.dateRange?.[1] ? values.dateRange[1].format('YYYY-MM-DDTHH:mm:ss') : ''
    };
    setSearchParams(params);
  };

  // 重置搜索条件
  const handleReset = () => {
    form.resetFields();
    setSearchParams({
      keyword: '',
      startTime: '',
      endTime: ''
    });
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        
        // 调用API获取订单数据（使用搜索参数）
        const response = await getOrders(
          searchParams.keyword, 
          0, 
          10, 
          searchParams.startTime, 
          searchParams.endTime
        );
        console.log(response);

        // 转换API响应为前端所需格式
        const formattedOrders = response.orders.map(order => ({
          id: order.id.toString(),
          date: new Date(order.createAt).toLocaleString(),
          amount: order.totalPrice / 100,
          status: order.status === 0 ? '已取消' : 
                  order.status === 1 ? '已支付' : 
                  order.status === 2 ? '已发货' : 
                  order.status === 3 ? '已完成' : '待支付',
          items: order.items.map(item => ({
            id: item.bookId,
            title: item.bookTitle,
            price: item.price / 100,
            count: item.amount
          }))
        }));
        
        setOrders(formattedOrders);
    } catch (error) {
      console.error('获取订单失败:', error);
      messageApi.error('获取订单数据失败');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, [searchParams]); // 当搜索参数变化时重新获取数据
  
  return (
    <div style={{ padding: '24px' }}>
      {contextHolder}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2>
          <HistoryOutlined style={{ marginRight: 8 }} />
          我的订单
        </h2>
        <div>
          <span style={{ marginRight: 16 }}>总订单数: {orders.length}</span>
          <span>已完成: {orders.filter(o => o.status === '已完成').length}</span>
        </div>
      </div>
      
      {/* 搜索表单 */}
      <Card style={{ marginBottom: 16 }}>
        <Form form={form} onFinish={handleSearch} layout="vertical">
          <Row gutter={24}>
            <Col span={8}>
              <Form.Item name="keyword" label="书籍名称">
                <Input placeholder="输入书籍名称" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="dateRange" label="下单时间">
                <RangePicker
                  showTime={{ format: 'HH:mm' }}
                  format="YYYY-MM-DD HH:mm"
                  placeholder={['开始时间', '结束时间']}
                />
              </Form.Item>
            </Col>
            <Col span={8} style={{ textAlign: 'right' }}>
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />} style={{ marginRight: 8 }}>
                搜索
              </Button>
              <Button onClick={handleReset}>
                重置
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
      
      <Spin spinning={loading}>
        <Card>
          <Table 
            columns={columns} 
            dataSource={orders} 
            rowKey="id"
            expandable={{ expandedRowRender }}
            pagination={{ pageSize: 5 }}
          />
        </Card>
      </Spin>
    </div>
  );
};

export default Order;
