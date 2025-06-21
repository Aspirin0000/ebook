import { getJson, post, PREFIX, del, put } from './common';

// 获取购物车
export async function getCart(userId) {
    const url = `${PREFIX}/cart?keyword=`;
    return await getJson(url);
}

// 添加商品到购物车
export async function addItemToCart(bookId, number) {
    const url = `${PREFIX}/cart`;
    return await post(url, { bookId, number });
}

// 修改购物车商品数量
export async function changeItemNumber(cartItemId, number) {
    const url = `${PREFIX}/cart/${cartItemId}?number=${number}`;
    return await put(url, null);
}

// 从购物车删除商品
export async function deleteItemFromCart(cartItemId) {
    const url = `${PREFIX}/cart/${cartItemId}`;
    return await del(url, null);
}


