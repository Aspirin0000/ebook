import { BrowserRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
import LoginPage from "../pages/login"; 
import HomePage from "../pages/home";    
import CartPage from "../pages/Cart";
import OrderPage from "../pages/Order";
import ProfilePage from "../pages/Profile";
import RegisterPage from "../pages/Register";

// 导入管理员页面
import UserManagement from "../pages/admin/UserManagement";
import BookManagement from "../pages/admin/BookManagement";
import OrderManagement from "../pages/admin/OrderManagement";
import BookRanking from "../pages/admin/BookRanking";
import UserConsumptionRanking from "../pages/admin/UserConsumptionRanking";

import { getLocalUsername } from "../service/user";

// 路由守卫组件
const PrivateRoute = ({ element }) => {
  const isAuthenticated = getLocalUsername() !== null;
  const location = useLocation();
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  
  console.log('Auth check:', {
    path: location.pathname,
    isAuthenticated,
    isAdmin
  });
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  
  // 检查管理员权限：路径包含'/admin'且用户不是管理员
  if (location.pathname.includes('/admin') && !isAdmin) {
    console.log('Redirecting non-admin user from admin page');
    return <Navigate to="/" replace />;
  }
  
  return element;
};
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 公共路由 */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* 需要登录的受保护路由 */}
        <Route index element={<PrivateRoute element={<HomePage />} />} />
        <Route path="home" element={<PrivateRoute element={<HomePage />} />} />
        <Route path="cart" element={<PrivateRoute element={<CartPage />} />} />
        <Route path="orders" element={<PrivateRoute element={<OrderPage />} />} />
        <Route path="profile" element={<PrivateRoute element={<ProfilePage />} />} />
        
        {/* 管理员路由 - 同样需要登录 */}
        <Route path="admin/users" element={<PrivateRoute element={<UserManagement />} />} />
        <Route path="admin/books" element={<PrivateRoute element={<BookManagement />} />} />
        <Route path="admin/orders" element={<PrivateRoute element={<OrderManagement />} />} />
        <Route path="admin/book-ranking" element={<PrivateRoute element={<BookRanking />} />} />
        <Route path="admin/user-consumption" element={<PrivateRoute element={<UserConsumptionRanking />} />} />
      
        {/* 404 处理 */}
        <Route path="*" element={<div>404 页面不存在</div>} />
      </Routes>
    </BrowserRouter>
  );
}
