
import { PREFIX, post, put } from "./common";

export async function register(name, password, phone, email) {
    const url = `${PREFIX}/user/register`;
    let result;

    try {
        result = await post(url, { name, password, phone, email });
    } catch (e) {
        console.error('注册失败:', e);
        result = {
            ok: false,
            message: "网络错误！",
        }
    }
    return result;
}


export async function login(username, password) {
    const url = `${PREFIX}/auth/login`;
    let result;
    try {
        result = await post(url, { username, password });
    } catch (e) {
        console.error('登录失败:', e);
        result = {
            ok: false,
            message: "网络错误！",
        }
    }
    return result;
}

export async function logout() {
    const url = `${PREFIX}/auth/logout`;
    let result;

    try {
        result = await put(url);
    } catch (e) {
        console.error('注销失败:', e);
        result = {
            ok: false,
            message: "网络错误！",
        }
    }

    return result;
}
