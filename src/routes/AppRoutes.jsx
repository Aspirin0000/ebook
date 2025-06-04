import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import Home from '../view/Home/Home';
import BookDetails from '../view/BookDetails/BookDetails';
import Cart from '../view/Cart/Cart';
import Profile from '../view/Profile/Profile';
import Order from '../view/Order/Order';

import Login from '../view/Login/Login';
import Register from '../view/Register/Register';

export default function AppRoutes() {
  const { user } = useContext(UserContext);
  const isLogin = !!user;
  
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={isLogin ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/books/:id"
        element={isLogin ? <BookDetails /> : <Navigate to="/login" />}
      />
      <Route
        path="/cart"
        element={isLogin ? <Cart /> : <Navigate to="/login" />}
      />
      <Route
        path="/profile"
        element={isLogin ? <Profile /> : <Navigate to="/login" />}
      />
      <Route
        path="/orders"
        element={isLogin ? <Order /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}