import React, { useState, useEffect } from 'react';
import { 
  Table, Button, InputNumber, Popconfirm, message, 
  Badge, Card, Breadcrumb, Layout, theme, Spin, Input 
} from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import LayoutSider from '../components/LayoutSider';
import { 
  getCart, 
  changeItemNumber, 
  deleteItemFromCart,
} from '../service/cart';
import { submitOrderFromCart } from '../service/order';

const { Header, Content, Footer } = Layout;

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  // 添加配送信息状态
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    phone: '',
    address: ''
  });
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  
  useEffect(() => {
    fetchCartData();
  }, []);

  const fetchCartData = async () => {
    setLoading(true);
    try {
      const data = await getCart('');
      // 确保数据是数组类型
      if (Array.isArray(data)) {
        setCartItems(data);
      } else {
        console.error('API返回非数组数据:', data);
        setCartItems([]);
        messageApi.error('获取购物车数据格式错误');
      }
    } catch (error) {
      messageApi.error('获取购物车失败');
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };
  
  const totalAmount = cartItems.reduce((sum, item) => sum + item.book.price * item.amount, 0);
  
  const columns = [
    {
      title: '图书',
      key: 'book',
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 'bold' }}>{record.book.title}</div>
          <div style={{ color: '#888' }}>{record.book.author}</div>
        </div>
      ),
    },
    {
      title: '单价',
      key: 'price',
      render: (_, record) => `¥${(record.book.price/100).toFixed(2)}`,
      align: 'right',
    },
    {
      title: '数量',
      key: 'amount',
      render: (_, record) => (
        <InputNumber 
          min={1} 
          max={10} 
          value={record.amount} 
          onChange={(value) => handleQuantityChange(record.id, value)} 
        />
      ),
      align: 'center',
    },
    {
      title: '小计',
      key: 'subtotal',
      render: (_, record) => `¥${(record.book.price * record.amount/100).toFixed(2)}`,
      align: 'right',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Popconfirm 
          title="确定要删除吗?" 
          onConfirm={() => handleRemove(record.id)}
          okText="是" 
          cancelText="否"
        >
          <Button type="link" danger>删除</Button>
        </Popconfirm>
      ),
      align: 'center',
    },
  ];
  
  const handleQuantityChange = async (id, value) => {
    try {
      await changeItemNumber(id, value);
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, amount: value } : item
      ));
      messageApi.success('数量更新成功');
    } catch (error) {
      messageApi.error('更新数量失败');
    }
  };
  
  const handleRemove = async (id) => {
    try {
      await deleteItemFromCart(id);
      setCartItems(cartItems.filter(item => item.id !== id));
      messageApi.success('已从购物车移除');
    } catch (error) {
      messageApi.error('移除商品失败');
    }
  };
  
  const handleCheckout = async () => {
    setCheckoutLoading(true);
    try {
      // 提取购物车项ID列表
      // 构造完整订单数据（匹配后端DTO字段）
      const orderData = {
        itemIds: cartItems.map(item => item.id), // 后端使用itemIds
        receiver: deliveryInfo.name, // 后端使用receiver字段
        phone: deliveryInfo.phone,
        address: deliveryInfo.address
      };
      
      // 提交订单
      const response = await submitOrderFromCart(orderData);
      
      if (response) {
        messageApi.success('结算成功！');
        fetchCartData(); // 刷新购物车
      } else {
        messageApi.error(response?.message || '结算失败');
      }
    } catch (error) {
      messageApi.error('结算过程中发生错误');
      console.error('结算错误:', error);
    } finally {
      setCheckoutLoading(false);
    }
  };
  
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <LayoutSider />
      <Layout>
        {contextHolder}
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} items={[{ title: '购物车' }]} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2>
                <ShoppingCartOutlined style={{ marginRight: 8 }} />
                购物车
                <Badge count={cartItems.length} style={{ marginLeft: 8 }} />
              </h2>
            </div>
            
              <Spin spinning={loading}>
                <Table 
                  columns={columns} 
                  dataSource={cartItems} 
                  pagination={false}
                  rowKey="id"
                />
              </Spin>
              
              <div style={{ marginTop: 24, textAlign: 'right' }}>
                <Card style={{ width: '100%', marginBottom: 24 }}>
                  <h3>配送信息</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <Input 
                      placeholder="收货人姓名" 
                      value={deliveryInfo.name}
                      onChange={e => setDeliveryInfo({...deliveryInfo, name: e.target.value})}
                    />
                    <Input 
                      placeholder="联系电话" 
                      value={deliveryInfo.phone}
                      onChange={e => setDeliveryInfo({...deliveryInfo, phone: e.target.value})}
                    />
                    <Input 
                      placeholder="配送地址" 
                      value={deliveryInfo.address}
                      onChange={e => setDeliveryInfo({...deliveryInfo, address: e.target.value})}
                    />
                  </div>
                </Card>
                
                <Card style={{ width: 300, float: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <span>总计:</span>
                    <span style={{ fontWeight: 'bold', fontSize: 18 }}>¥{(totalAmount/100).toFixed(2)}</span>
                  </div>
                  <Button 
                    type="primary" 
                    size="large" 
                    block
                    onClick={handleCheckout}
                    loading={checkoutLoading}
                    disabled={!deliveryInfo.name || !deliveryInfo.phone || !deliveryInfo.address}
                  >
                    结算
                  </Button>
                </Card>
              </div>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default Cart;
