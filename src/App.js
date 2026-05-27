import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* -------- Pages -------- */
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import ProductsPage from "./pages/ProductsPage";
import AddProduct from "./pages/AddProduct";
import OwnerDashboard from "./pages/OwnerDashboard";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import WishlistPage from "./pages/WishlistPage";

/* -------- Components -------- */
import Navbar from "./components/Navbar";
import NotificationBox from "./components/NotificationBox";

/* -------- Context -------- */
import { NotificationProvider } from "./context/NotificationContext";
import { CartProvider } from "./context/CartContext";

/* ---------------- Route Guards ---------------- */

function PrivateRoute({ children, role }) {
  return role ? children : <Navigate to="/login" />;
}

function RoleRoute({ children, role, allowedRole }) {
  if (!role) return <Navigate to="/login" />;
  return role === allowedRole ? children : <Navigate to="/dashboard" />;
}

/* ---------------- App ---------------- */

function App() {
  const [role, setRole] = useState(() => localStorage.getItem("role"));

  const handleLogin = (newRole) => {
    setRole(newRole);
    localStorage.setItem("role", newRole);
  };

  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("token");
  };

  return (
    <NotificationProvider>
      <CartProvider>
        <BrowserRouter>
          {/* 🔔 Notification Toast */}
          <NotificationBox />

          <Navbar role={role} handleLogout={handleLogout} />

          <Routes>
            {/* -------- Public Pages -------- */}
            <Route path="/" element={<HomePage />} />

            <Route
              path="/login"
              element={
                role ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <LoginPage handleLogin={handleLogin} />
                )
              }
            />

            <Route
              path="/register"
              element={
                role ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <RegisterPage handleLogin={handleLogin} />
                )
              }
            />

            {/* -------- Dashboard -------- */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute role={role}>
                  <Dashboard role={role} />
                </PrivateRoute>
              }
            />

            {/* -------- Products -------- */}
            <Route path="/products" element={<ProductsPage role={role} />} />

            {/* -------- Owner Only -------- */}
            <Route
              path="/add-product"
              element={
                <RoleRoute role={role} allowedRole="OWNER">
                  <AddProduct />
                </RoleRoute>
              }
            />

            {/* -------- Owner Dashboard -------- */}
            <Route
              path="/owner-dashboard"
              element={
                <RoleRoute role={role} allowedRole="OWNER">
                  <OwnerDashboard />
                </RoleRoute>
              }
            />

            {/* -------- Product Details -------- */}
            <Route
              path="/product/:id"
              element={
                <PrivateRoute role={role}>
                  <ProductDetailsPage role={role} />
                </PrivateRoute>
              }
            />

            {/* -------- Cart -------- */}
            <Route
              path="/cart"
              element={
                <PrivateRoute role={role}>
                  <CartPage />
                </PrivateRoute>
              }
            />

            {/* -------- Order (Checkout) -------- */}
            <Route
              path="/order"
              element={
                <PrivateRoute role={role}>
                  <OrderPage />
                </PrivateRoute>
              }
            />

            {/* -------- Order Success -------- */}
            <Route
              path="/order-success"
              element={
                <PrivateRoute role={role}>
                  <OrderSuccessPage />
                </PrivateRoute>
              }
            />

            {/* -------- My Orders -------- */}
            <Route
              path="/my-orders"
              element={
                <PrivateRoute role={role}>
                  <MyOrders />
                </PrivateRoute>
              }
            />

            {/* -------- Order Details -------- */}
            <Route
              path="/order-details/:id"
              element={
                <PrivateRoute role={role}>
                  <OrderDetails />
                </PrivateRoute>
              }
            />

            {/* -------- Wishlist -------- */}
            <Route
              path="/wishlist"
              element={
                <PrivateRoute role={role}>
                  <WishlistPage />
                </PrivateRoute>
              }
            />

            {/* -------- Fallback -------- */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </NotificationProvider>
  );
}

export default App;
