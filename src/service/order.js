// 订单服务API
const API_BASE_URL = '/api/orders';

// 创建订单
export const createOrder = async (orderData) => {
  try {
    const requestBody = {
      userId: orderData.userId,
      orderAmount: orderData.totalAmount,
      orderStatus: "未发货",
      orderDate: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 北京时间(UTC+8)
      updateDate: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString() // 北京时间(UTC+8)
    };

    console.log('Creating order with data:', requestBody);

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
             'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Order creation failed:', {
        status: response.status,
        statusText: response.statusText,
        errorText
      });
      throw new Error(`订单创建失败: ${errorText || response.statusText}`);
    }

    if (response.status === 204 || response.headers.get('content-length') === '0') {
      // 处理无响应体的情况
      return {
        id: Date.now(),
        orderNumber: `ORD-${Date.now()}`,
        userId: orderData.userId,
        totalAmount: orderData.totalAmount,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }

    const data = await response.json();
    console.log('Order created successfully:', data);
    return {
      id: data.order_id,
      orderNumber: `ORD-${data.order_id}`,
      userId: data.user_id,
      totalAmount: data.order_amount,
      status: data.order_status,
      createdAt: data.create_time,
      updatedAt: data.update_time
    };
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

// 获取用户订单
export const getOrdersByUserId = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/${userId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const orders = await response.json();
    return orders.map(order => ({
      id: order.orderId,
      orderNumber: `ORD-${order.orderId}`,
      userId: order.userId,
      totalAmount: order.orderAmount,
      status: order.orderStatus,
      createdAt: order.orderDate,
      updatedAt: order.updateDate
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};

