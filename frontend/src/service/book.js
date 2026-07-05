import { getJson, post, PREFIX, put } from './common';


export async function getAllBooks(keyword, page, size) {
    const url = `${PREFIX}/books/all?keyword=${keyword}&pageIndex=${page}&pageSize=${size}`;
    
    try {
        const response = await getJson(url);
        // 返回API响应的数据部分，与getAllActiveBooks保持一致
        return response?.data || response;
    } catch (e) {
        console.error('获取书籍列表失败:', e);
        return null;
    }
}


export async function getAllActiveBooks(keyword, page, size) {
    return getAllBooks(keyword,page, size);
}

// 根据ID获取书籍详情
export async function getBookById(id) {
    const url = `${PREFIX}/books/${id}`;
    let book;

    try {
        book = await getJson(url);
    } catch (e) {
        console.error(`获取书籍详情失败 (ID: ${id}):`, e);
        book = null;
    }

    return book;
}

// 创建新书籍
export async function createBook(data) {
    const url = `${PREFIX}/books/create`;
    let res;

    try {
        res = await post(url, data);
    } catch (e) {
        console.error('创建书籍失败:', e);
        res = null;
    }

    return res;
}

// 更新书籍信息
export async function updateBook(id, data) {
    const url = `${PREFIX}/books/edit/${id}`;
    let res;

    try {
        res = await put(url, data);
    } catch (e) {
        console.error(`更新书籍失败 (ID: ${id}):`, e);
        res = null;
    }

    return res;
}

// 更新书籍封面
export async function updateCover(id, file) {
    const url = `${PREFIX}/books/${id}/cover`;
    const formData = new FormData();
    formData.append('cover', file);
    
    let res;
    try {
        // 注意：这里使用自定义的fetch请求，因为common.js中的put可能不支持FormData
        res = await fetch(url, {
            method: 'POST',
            body: formData,
            credentials: 'include'
        });
        
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return await res.json();
    } catch (e) {
        console.error(`更新封面失败 (ID: ${id}):`, e);
        return null;
    }
}

// 获取排行榜书籍
export async function getRankBooks(startTime, endTime, topNumber) {
    const url = `${PREFIX}/books/rank?startTime=${startTime}&endTime=${endTime}&topNumber=${topNumber}`;
    let res;

    try {
        res = await getJson(url);
    } catch (e) {
        console.error('获取排行榜失败:', e);
        res = null;
    }

    return res;
}

// 删除书籍
export async function deleteBook(id) {
    const url = `${PREFIX}/books/delete/${id}`;
    let res;

    try {
        // 使用自定义的fetch请求，因为common.js可能没有delete方法
        res = await fetch(url, {
            method: 'DELETE',
            credentials: 'include'
        });
        
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return await res.json();
    } catch (e) {
        console.error(`删除书籍失败 (ID: ${id}):`, e);
        return null;
    }
}
