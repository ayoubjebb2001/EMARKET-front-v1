import { Routes, Route } from "react-router-dom";
import { Register } from "@/pages/Register";
import { Login } from "@/pages/Login";
import Layout from "@/components/Layout";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/products" element={<div>Products Page</div>} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>
        </Routes>
    );
}