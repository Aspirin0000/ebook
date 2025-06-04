import React, { useContext, useState, useEffect } from 'react';
import { Table, Button, Empty, message } from 'antd';
import { Helmet } from 'react-helmet';
import { UserContext } from '../../context/UserContext';
import { getOrdersByUserId } from '../../service/order';
import './Order.css';

const OrderPage = () => {
  const { user } = useContext(UserContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        if (user?.id) {
          const data = await getOrdersByUserId(user.id);
          setOrders(data);
        }
      } catch (error) {
        message.error('加载订单失败');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user]);

  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      render: (text) => <span className="text-white">{text}</span>
    },
    {
      title: '下单时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => (
        <span className="text-white">
          {new Date(date).toLocaleString()}
        </span>
      )
    },
    {
      title: '总金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => (
        <span className="text-blue-400">
          ¥{amount.toFixed(2)}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <span className="text-white">
          {status}
        </span>
      )
    },
    // {
    //   title: '操作',
    //   key: 'action',
    //   render: (_, record) => (
    //     <Button
    //       type="text"
    //       className="text-blue-400"
    //       onClick={() => viewOrderDetails(record.id)}
    //     >
    //       查看详情
    //     </Button>
    //   ),
    // },
  ];

  const viewOrderDetails = (orderId) => {
    message.info(`查看订单 ${orderId}`);
  };

  if (loading) return <div className="text-white text-center p-8">加载中...</div>;

  return (
    <>
      <Helmet>
        <title>我的订单 - EBook电子书城</title>
      </Helmet>
      <div className="cart-container">
        <h1 className="cart-title">我的订单</h1>
        
        {orders.length > 0 ? (
          <>
            <div className="cart-table">
              <Table
                columns={columns}
                dataSource={orders}
                pagination={{ pageSize: 10 }}
                rowKey="id"
              />
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-white text-lg">暂无订单</span>
              }
            />
          </div>
        )}
      </div>
    </>
  );
};

export default OrderPage;