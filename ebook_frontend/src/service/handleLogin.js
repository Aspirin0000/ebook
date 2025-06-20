import {requestUrl, post, errorResult} from './commonTools'

export async function handleLogin(username, password) {
    const loginUrl = `${requestUrl}/login`;
    let res;
    try {
        res = await post(loginUrl, {username, password});
    }
    catch(e)
    {
        console.log(e);
        res = errorResult;
    }
    
    return res;
}
