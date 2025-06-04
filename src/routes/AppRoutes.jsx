import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import BookDetails from '../pages/BookDetails/BookDetails';
import Cart from '../pages/Cart/Cart';
import Profile from '../pages/Profile/Profile';

import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Home />} />
      <Route path="/books/:id" element={<BookDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}