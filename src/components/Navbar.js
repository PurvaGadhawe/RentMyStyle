import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

function Navbar(props) {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery.trim()}`);
      setSearchQuery("");
    }
  };

  return React.createElement(
    "nav",
    { className: "navbar" },

    // Logo
    React.createElement(
      "h2",
      { className: "logo", onClick: () => navigate("/") },
      "RentMyStyle"
    ),

    // Search Bar
    props.role && React.createElement(
      "form",
      { className: "search-form", onSubmit: handleSearch },
      React.createElement("input", {
        type: "text",
        className: "search-input",
        placeholder: "Search products...",
        value: searchQuery,
        onChange: (e) => setSearchQuery(e.target.value)
      }),
      React.createElement(
        "button",
        { type: "submit", className: "search-btn" },
        "🔍"
      )
    ),

    // ---------------- GUEST ----------------
    !props.role &&
    React.createElement(
      "div",
      { className: "nav-links" },
      React.createElement(Link, { to: "/login", className: "nav-item" }, "Login"),
      React.createElement(
        Link,
        { to: "/register", className: "nav-item" },
        "Register"
      )
    ),

    // ---------------- LOGGED IN ----------------
    props.role &&
    React.createElement(
      "div",
      { className: "nav-links" },

      // Dashboard
      React.createElement(
        Link,
        { to: "/dashboard", className: "nav-item" },
        "Dashboard"
      ),

      // Customer Links
      props.role.toLowerCase() === "customer" &&
      React.createElement(
        Link,
        { to: "/products", className: "nav-item" },
        "Products"
      ),

      props.role.toLowerCase() === "customer" &&
      React.createElement(
        Link,
        { to: "/my-orders", className: "nav-item" },
        "Orders"
      ),

      props.role.toLowerCase() === "customer" &&
      React.createElement(
        Link,
        { to: "/wishlist", className: "nav-item" },
        "Wishlist"
      ),

      // Owner Link
      props.role.toLowerCase() === "owner" &&
      React.createElement(
        Link,
        { to: "/owner-dashboard", className: "nav-item" },
        "Owner Dashboard"
      ),

      // Cart (Customer Only)
      props.role.toLowerCase() === "customer" &&
      React.createElement(
        "button",
        {
          className: "cart-btn",
          onClick: () => navigate("/cart")
        },
        `Cart (${cart.length})`
      ),

      // Logout
      React.createElement(
        "button",
        {
          className: "logout-btn",
          onClick: props.handleLogout
        },
        "Logout"
      )
    )
  );
}

export default Navbar;
