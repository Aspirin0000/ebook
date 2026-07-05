export async function getJson(url) {
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: "include",
    });
    
    checkStatus(res);
    
    // 检查内容类型是否为JSON
    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        console.warn(`非JSON响应: ${text.substring(0, 100)}...`);
        try {
            // 尝试解析可能是JSON但缺少正确content-type的响应
            return JSON.parse(text);
        } catch (e) {
            throw new Error(`无效JSON响应: ${text.substring(0, 100)}...`);
        }
    }
    
    try {
        return await res.json();
    } catch (e) {
        // 处理空响应情况
        if (res.status === 200 || res.status === 204) {
            return null;
        }
        throw new Error(`JSON解析错误: ${e.message}`);
    }
}

export async function get(url) {
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: "include",
    });
    checkStatus(res);
    return res;
}

export async function put(url, data){
    const res = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: "include",
    });
    checkStatus(res);
    return res.json();

}


export async function post(url, data) {
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: "include",
    });
    checkStatus(res);
    return res.json();
}

export async function del(url, data) {
    let res = await fetch(url, { 
        method: "DELETE", 
        headers: { 
            "Content-Type": "application/json" 
        },
        body: JSON.stringify(data),
        credentials: "include", 
    });
    checkStatus(res);
    return res.json();
}

export async function checkStatus(res) {
    if (res.status === 401) {
        window.location.href = '/login';
        // throw new Error('Unauthorized');
    } else if (res.status === 403) {
        window.location.href = '/login';
        // throw new Error('Forbidden');
    }
}

export const BASEURL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');
export const PREFIX = `${BASEURL}/api`;
export const DUMMY_RESPONSE = {
    ok: false,
    message: "网络错误！"
}
