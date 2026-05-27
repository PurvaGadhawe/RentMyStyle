import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import "./ProductDetailsPage.css";
import { NotificationContext } from "../context/NotificationContext";
import { CartContext } from "../context/CartContext";

function ProductDetailsPage({ role }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useContext(NotificationContext);
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [size, setSize] = useState("");
  const [days, setDays] = useState(1);
  const [cartMessage, setCartMessage] = useState(""); // For animation

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) {
    return React.createElement("h2", { className: "loading-text" }, "Loading product details...");
  }

  if (!product) {
    return React.createElement("h2", null, "Product not found");
  }

  async function handleAddToCart() {
    if (!role) {
      navigate("/login");
      return;
    }

    if (!size) {
      showNotification("Please select size", "error");
      return;
    }

    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        showNotification("Please login again", "error");
        navigate("/login");
        return;
      }

      await addToCart(product.id);

      setCartMessage(`Added ${product.title} (${size}) for ${days} day(s)`);
      showNotification(`${product.title} added to cart!`, "success");

      // Remove message after 2 seconds
      setTimeout(() => setCartMessage(""), 2000);
    } catch (error) {
      console.error("Add to cart error:", error);
      showNotification("Failed to add to cart", "error");
    }
  }

  return React.createElement(
    "div",
    { className: "details-wrapper" },

    React.createElement(
      "div",
      { className: "details-card fade-in" },

      // IMAGE
      React.createElement(
        "div",
        { className: "image-box" },
        React.createElement("img", {
          src: (product.images && product.images[0]?.imageUrl) || "https://via.placeholder.com/600x800?text=No+Image",
          alt: product.title
        })
      ),

      // INFO
      React.createElement(
        "div",
        { className: "info-box" },

        React.createElement("h1", null, product.title),
        React.createElement("p", { className: "brand" }, product.brand?.name || "Premium Brand"),
        React.createElement(
          "h2",
          { className: "price" },
          `₹${product.pricePerDay} / day`
        ),

        // SIZE
        React.createElement(
          "div",
          { className: "sizes" },
          ["S", "M", "L", "XL"].map((s) =>
            React.createElement(
              "button",
              {
                key: s,
                className: size === s ? "active" : "",
                onClick: () => setSize(s)
              },
              s
            )
          )
        ),

        // DAYS
        React.createElement(
          "div",
          { className: "days" },
          React.createElement("label", null, "Rent Days"),
          React.createElement("input", {
            type: "number",
            min: 1,
            value: days,
            onChange: (e) => setDays(e.target.value)
          })
        ),

        // BUTTON
        React.createElement(
          "button",
          {
            className: "rent-btn",
            onClick: handleAddToCart
          },
          "Add to Cart"
        )
      )
    ),

    // CART MESSAGE ANIMATION
    cartMessage &&
    React.createElement(
      "div",
      { className: "cart-popup" },
      cartMessage
    )
  );
}

export default ProductDetailsPage;
