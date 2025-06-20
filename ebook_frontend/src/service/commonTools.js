export const URL = 'http://localhost:8080';
export const requestUrl = `${URL}/api`;
export const errorResult = {
    ok : false,
    message : "连接错误"
}

export async function get(url) {
    let opts = {
        method: "GET", 
        credentials: "include" 
    }
    let res = await fetch(url, opts);
    return res;
}

export async function getJson(url) {
    let opts = {
        method: "GET", 
        credentials: "include" 
    }
    let res = await fetch(url, opts);
    return res.json();
}


export async function put(url, data) {
    let opts = {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: "include"
    };
    let res = await fetch(url, opts);
    return res.json();
}


export async function del(url, data) {
    let opts = {
        method: "DELETE", 
        credentials: "include", 
        body: JSON.stringify(data) 
    };
    let res = await fetch(url, opts);
    return res.json();
}


export async function post(url, data) {
    let opts = {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: "include"
    };
    let res = await fetch(url, opts);
    return res.json();
}