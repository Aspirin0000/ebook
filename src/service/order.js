
import { DUMMY_RESPONSE, PREFIX, getJson, post } from './common';

export async function getOrders(keyword, page, size, startTime, endTime) {
  const url = `${PREFIX}/orders?keyword=${keyword}&pageIndex=${page}&pageSize=${size}&startTime=${startTime}&endTime=${endTime}`;
  let orders;

  try {
      orders = await getJson(url);
  } catch (e) {
      console.log(e);
      orders = null;
  }

  return orders;
}

// 添加新的搜索方法
export async function searchOrders(keyword, startTime, endTime) {
  const url = `${PREFIX}/orders/search?keyword=${keyword}&startTime=${startTime}&endTime=${endTime}`;
  let orders;

  try {
      orders = await getJson(url);
  } catch (e) {
      console.log(e);
      orders = null;
  }

  return orders;
}

export async function getAllOrders(keyword, page, size, startTime, endTime) {
  const url = `${PREFIX}/orders/all?keyword=${keyword}&pageIndex=${page}&pageSize=${size}&startTime=${startTime}&endTime=${endTime}`;
  let orders;

  try {
      orders = await getJson(url);
  } catch (e) {
      console.log(e);
      orders = null;
  }

  return orders;
}

export async function submitOrderFromCart(data) {
  const url = `${PREFIX}/orders`;
  try {
    const userId = localStorage.getItem('userId');
    return await post(url, data);
  } catch (e) {
    console.error('Error submitting order from cart:', e);
    return DUMMY_RESPONSE;
  }
}

export async function submitOrderFromBook(data, bookId, handleOrderResult) {
  const url = `${PREFIX}/orders/${bookId}`;
  let res;
  console.log(data);

  try {
      const userId = localStorage.getItem('userId');
      res = await post(url, data);
  } catch (e) {
      console.log(e);
      res = DUMMY_RESPONSE;
  }

  return res;
}
