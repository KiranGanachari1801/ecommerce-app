import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import CategoryPage from "./pages/CategoryPage";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import { CartProvider } from "./context/CartContext";
import productsData from "./data/products"; // ✅ IMPORT LOCAL DATA
import Profile from "./pages/Profile";
import AdminOrders from "./pages/AdminOrders";
import Orders from "./pages/Orders";
import AdminDashboard from "./pages/AdminDashboard";
import OrderDetails from "./pages/OrderDetails";
export default function App() {
  const [search, setSearch] = useState("");

  // ✅ USE LOCAL DATA (NO API ISSUES)
  const [products] = useState(productsData);




  return (
    <CartProvider>   {/* ✅ IMPORTANT */}
      <BrowserRouter>
        <Navbar setSearch={setSearch} products={products} />


        <Routes>
         <Route
  path="/"
  element={<Home search={search} setSearch={setSearch} />}
/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
       <Route path="/admin" element={<AdminDashboard />} />
<Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="/orders" element={<Orders />} />

          <Route
  path="/category/:category"
  element={<CategoryPage products={products} search={search} />}
/>
          <Route path="/product/:id" element={<ProductDetails products={products} />} />
          
        </Routes>

      </BrowserRouter>
    </CartProvider>
  );
}