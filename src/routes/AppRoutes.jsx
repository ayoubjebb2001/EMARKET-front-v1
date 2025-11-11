import { Routes, Route } from "react-router-dom";
import { Register } from "@/pages/Register";
import Layout from "@/components/Layout";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<div>Home Page</div>} />
                <Route path="/products" element={<div>Products Page</div>} />
                <Route path="/login" element={<div>Login Page</div>} />
                <Route path="/register" element={<Register />} />
            </Route>
        </Routes>
    );
}