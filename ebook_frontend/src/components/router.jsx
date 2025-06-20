import { BrowserRouter, Route, Routes } from "react-router-dom";

import LoginPage from "../pages/login";
import HomePage from "../pages/home"

export default function AppRouter() {
    return <BrowserRouter>
        <Routes>
            <Route index element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/*" element={<HomePage />} />
        </Routes>
    </BrowserRouter>
}