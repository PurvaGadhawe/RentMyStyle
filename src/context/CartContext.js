// import React, { createContext, useState, useEffect } from "react";

// export const CartContext = createContext();

// export function CartProvider({ children }) {
//   // 1️⃣ Load cart from localStorage on first render
//   const [cart, setCart] = useState(() => {
//     const savedCart = localStorage.getItem("cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   });

//   // 2️⃣ Save cart to localStorage whenever it changes
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   // 3️⃣ Add to cart
//   function addToCart(product) {
//     setCart(prev => [...prev, product]);
//   }

//   // 4️⃣ Remove from cart
//   function removeFromCart(id) {
//     setCart(prev => prev.filter(p => p.product_id !== id));
//   }

//   // 5️⃣ Update rent days
//   function updateDays(id, days) {
//     setCart(prev =>
//       prev.map(p =>
//         p.product_id === id ? { ...p, days } : p
//       )
//     );
//   }

//   return React.createElement(
//     CartContext.Provider,
//     { value: { cart, addToCart, removeFromCart, updateDays } },
//     children
//   );
// }


import React, { createContext, useState, useEffect, useContext } from "react";
import { getCart, addToCart as addToCartAPI, removeFromCart as removeFromCartAPI } from "../services/api";
import { NotificationContext } from "./NotificationContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const { showNotification } = useContext(NotificationContext);
  const userId = localStorage.getItem("userId");

  // Load from Backend on mount or userId change
  useEffect(() => {
    if (userId) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [userId]);

  const fetchCart = async () => {
    try {
      const data = await getCart(userId);
      setCart(data);
    } catch (error) {
      console.error("Cart fetch error:", error);
    }
  };

  async function addToCart(productId) {
    if (!userId) return;
    try {
      await addToCartAPI(userId, productId);
      showNotification("Item added to cart!", "success");
      fetchCart();
    } catch (error) {
      showNotification("Failed to add to cart", "error");
    }
  }

  async function removeFromCart(cartId) {
    try {
      await removeFromCartAPI(cartId);
      showNotification("Item removed", "success");
      fetchCart();
    } catch (error) {
      showNotification("Failed to remove item", "error");
    }
  }

  function clearCart() {
    setCart([]);
  }

  return React.createElement(
    CartContext.Provider,
    { value: { cart, addToCart, removeFromCart, clearCart, fetchCart } },
    children
  );
}

