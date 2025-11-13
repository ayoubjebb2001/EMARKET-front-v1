import { Routes, Route } from "react-router-dom";
import { Register } from "@/pages/Register";
import { Login } from "@/pages/Login";
import { Products } from "@/pages/Products";
import { Profile } from "@/pages/Profile";
import ProductDetails from "@/pages/ProductsDetails";
import Layout from "@/components/Layout";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/products/:productId" element={<ProductDetails/>} />
            </Route>
        </Routes>
    );
}