// 购物车服务
const API_BASE_URL = '/api/carts';

// 获取购物车商品(包含图书详情)
export const getCartItems = async (userId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/user/${userId}?withBooks=true`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const cartItems = await response.json();
        
        // 确保每个购物车项都有book数据
        return cartItems.map(item => ({
            ...item,
            book: {
                ...(item.book || {}),
                title: item.book?.title || '未知图书',
                price: item.book?.price || 0,
                cover: item.book?.cover || '/default-book.png',
                stock: item.book?.stock || 99
            }
        }));
    } catch (error) {
        console.error('Error fetching cart items:', error);
        throw error;
    }
};

// 保存购物车商品
export const saveCart = async (cartItem) => {
    try {
        const cartData = {
            userId: cartItem.userId,
            bookId: cartItem.bookId,
            quantity: cartItem.quantity,
            dateTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString() // 北京时间(UTC+8)
        };

        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(cartData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // 处理空响应情况
        const text = await response.text();
        return text ? JSON.parse(text) : { success: true };
    } catch (error) {
        console.error('Error saving cart:', error);
        throw error;
    }
};

// 更新购物车商品
export const updateCartItem = async (cartItem) => {
    try {
        const response = await fetch(`${API_BASE_URL}/${cartItem.cart_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cartItem)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error updating cart item:', error);
        throw error;
    }
};

// 删除购物车商品
export const deleteCartItem = async (cartId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/${cartId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const text = await response.text();
        return text ? JSON.parse(text) : { success: true };
    } catch (error) {
        console.error('Error deleting cart item:', error);
        throw error;
    }
};

// 保持向后兼容的旧API
export const addToCart = saveCart;
export const getCartsByUserId = getCartItems;