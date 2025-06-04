// 用户服务基础URL
const USER_API_URL = '/api/users';
const AUTH_API_URL = '/api/auth';

// 用户登录验证
export const loginUser = async (username, password) => {
    try {
        // 第一步：获取用户信息
        const userRes = await fetch(`${USER_API_URL}/username/${username}`);
        if (!userRes.ok) {
            return {
                success: false,
                message: '用户名不存在',
                errorType: 'username'
            };
        }
        const user = await userRes.json();

        // 第二步：验证密码
        const authRes = await fetch(`${AUTH_API_URL}/${user.id}`);
        if (!authRes.ok) {
            throw new Error(`获取验证信息失败! 状态码: ${authRes.status}`);
        }
        const auth = await authRes.json();

        // 验证密码
        if (auth.password === password) {
            return {
                success: true,
                userData: user
            };
        } else {
            return {
                success: false,
                message: '密码错误',
                errorType: 'password'
            };
        }
    } catch (error) {
        console.error('登录错误:', error);
        return {
            success: false,
            message: error.message || '登录失败',
            errorType: 'unknown'
        };
    }
};