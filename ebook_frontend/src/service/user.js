import { getJson, post, PREFIX, put } from './common';

export function getLocalUsername() {
    return localStorage.getItem('username');
}

export async function getProfile() {
    const url = `${PREFIX}/user/profile`;
    let me = null;

    try {
        me = await getJson(url);
        console.log(me);
    } catch(e) {
        console.error('获取个人资料失败:', e);
    }
    
    return me;
}

export async function updateProfile(data) {
    const url = `${PREFIX}/user/profile`;
    let result;

    try {
        result = await put(url, data);
    } catch(e) {
        console.error('更新个人资料失败:', e);
        result = null;
    }

    return result;
}

// 修改密码（后端期望明文密码）
export async function changePassword(oldPassword, newPassword) {
    const url = `${PREFIX}/user/password`;
    let result;

    try {
        // 移除加密逻辑，后端存储明文密码
        result = await put(url, { oldPassword, newPassword });
    } catch(e) {
        console.error('修改密码失败:', e);
        result = null;
    }

    return result;
}

// 获取用户头像
export async function getAvatar() {
    const url = `${PREFIX}/user/avatar`;
    let res = null;

    try {
        res = await getJson(url);
    } catch(e) {
        console.error('获取头像失败:', e);
    }

    return res;
}

// 更新用户头像
export async function updateAvatar(file) {
    const url = `${PREFIX}/user/avatar`;
    const formData = new FormData();
    formData.append('avatar', file);
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            body: formData,
            credentials: 'include'
        });
        
        if (!response.ok) throw new Error('更新头像失败');
        return await response.json();
    } catch(e) {
        console.error('更新头像失败:', e);
        return null;
    }
}

// 获取所有用户
export async function getAllUsers(keyword, page, size, startTime = null, endTime = null) {
  let url = `${PREFIX}/user/all?keyword=${keyword}&pageIndex=${page}&pageSize=${size}`;
  
  // 添加时间参数
  if (startTime) {
    url += `&startTime=${startTime}`;
  }
  if (endTime) {
    url += `&endTime=${endTime}`;
  }
  
  let users;
  
    try {
        console.log('请求用户列表URL:', url);
        const response = await fetch(url, { credentials: 'include' });
        
        // 检查内容类型
        const contentType = response.headers.get('content-type') || '';
        
        if (!contentType.includes('application/json')) {
            const errorText = await response.text();
            throw new Error(`无效的响应格式: ${contentType}. 响应内容: ${errorText.substring(0, 200)}`);
        }
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        
        users = await response.json();
        console.log('用户列表响应:', users);
    } catch (e) {
        console.error('获取用户列表失败:', e.message);
        // 返回错误信息给调用方
        return { error: e.message };
    }
  
    return users;
}

// 获取用户消费排行榜
export async function getRankUsers(startTime, endTime, topNumber) {
    const url = `${PREFIX}/user/rank?startTime=${startTime}&endTime=${endTime}&topNumber=${topNumber}`;
    let res;

    try {
        res = await getJson(url);
    } catch (e) {
        console.error('获取用户排行榜失败:', e);
        res = null;
    }

    return res;
}

// 检查是否为管理员
export async function getIsAdmin() {
    const url = `${PREFIX}/user/isAdmin`;
    let res = null;

    try {
        res = await getJson(url);
    } catch(e) {
        console.error('检查管理员状态失败:', e);
    }

    return res;
}

// 修改用户封禁状态
export async function changeUserBanStatus(id, status) {
    const url = `${PREFIX}/user/${id}/ban`;
    let res;

    try {
        // 后端期望JSON格式的布尔值
        res = await put(url, { status });
    } catch (e) {
        console.error('修改用户封禁状态失败:', e);
        res = null;
    }

    return res;
}

// 用户注销
export async function logout() {
    const url = `${PREFIX}/user/logout`;
    try {
        const response = await fetch(url, {
            method: 'POST',
            credentials: 'include'
        });
        
        if (response.ok) {
            // 清除本地存储的用户凭证
            localStorage.removeItem('username');
            localStorage.removeItem('token');
            return true;
        }
        throw new Error('注销失败');
    } catch (e) {
        console.error('注销失败:', e);
        return false;
    }
}
