// // import React, { useContext } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { CartContext } from "../context/CartContext";
// // import "./CartPage.css";

// // function CartPage({ role }) {
// //   const { cart, setCart } = useContext(CartContext);
// //   const navigate = useNavigate();

// //   if (!role) {
// //     navigate("/login");
// //   }

// //   if (cart.length === 0) {
// //     return React.createElement(
// //       "div",
// //       { className: "cart-wrapper" },
// //       React.createElement("h2", null, "Your cart is empty")
// //     );
// //   }

// //   const increaseDays = (id) => {
// //     setCart(
// //       cart.map((item) =>
// //         item.product.product_id === id
// //           ? { ...item, days: item.days + 1 }
// //           : item
// //       )
// //     );
// //   };

// //   const decreaseDays = (id) => {
// //     setCart(
// //       cart.map((item) =>
// //         item.product.product_id === id
// //           ? { ...item, days: item.days > 1 ? item.days - 1 : 1 }
// //           : item
// //       )
// //     );
// //   };

// //   const removeItem = (id) => {
// //     setCart(cart.filter((item) => item.product.product_id !== id));
// //   };

// //   const grandTotal = cart.reduce(
// //     (total, item) => total + item.product.price_per_day * item.days,
// //     0
// //   );

// //   const handleCheckout = () => {
// //     alert(`Checkout successful! Total: ₹${grandTotal}`);
// //     setCart([]);
// //     navigate("/dashboard");
// //   };

// //   return React.createElement(
// //     "div",
// //     { className: "cart-wrapper" },
// //     React.createElement("h1", null, "Your Cart"),

// //     cart.map((item) =>
// //       React.createElement(
// //         "div",
// //         { key: item.product.product_id, className: "cart-item fade-in" },

// //         React.createElement("img", {
// //           src: item.product.image,
// //           alt: item.product.title,
// //         }),

// //         React.createElement(
// //           "div",
// //           { className: "cart-info" },
// //           React.createElement("h3", null, item.product.title),
// //           React.createElement("p", null, `Size: ${item.size}`),
// //           React.createElement("p", null, `Price/Day: ₹${item.product.price_per_day}`),

// //           // Days control
// //           React.createElement(
// //             "div",
// //             { className: "days-control" },
// //             React.createElement(
// //               "button",
// //               { onClick: () => decreaseDays(item.product.product_id) },
// //               "-"
// //             ),
// //             React.createElement("span", null, item.days),
// //             React.createElement(
// //               "button",
// //               { onClick: () => increaseDays(item.product.product_id) },
// //               "+"
// //             )
// //           ),

// //           React.createElement(
// //             "p",
// //             null,
// //             `Total: ₹${item.product.price_per_day * item.days}`
// //           ),

// //           React.createElement(
// //             "button",
// //             { className: "remove-btn", onClick: () => removeItem(item.product.product_id) },
// //             "Remove"
// //           )
// //         )
// //       )
// //     ),

// //     // Grand Total & Checkout
// //     React.createElement(
// //       "div",
// //       { className: "checkout-section" },
// //       React.createElement("h2", null, `Grand Total: ₹${grandTotal}`),
// //       React.createElement(
// //         "button",
// //         { className: "checkout-btn", onClick: handleCheckout },
// //         "Checkout"
// //       )
// //     )
// //   );
// // }

// // export default CartPage;


// import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";
// import "./CartPage.css";

// function CartPage() {
//   const { cart, removeFromCart, updateDays } = useContext(CartContext);
//   const navigate = useNavigate();

//   const grandTotal = cart.reduce(
//     (sum, item) => sum + item.price_per_day * item.days,
//     0
//   );

//   if (cart.length === 0) {
//     return React.createElement(
//       "div",
//       { className: "empty-cart fade-in" },
//       React.createElement("h2", null, "🛒 Your cart is empty"),
//       React.createElement(
//         "button",
//         { onClick: () => navigate("/products") },
//         "Explore Products"
//       )
//     );
//   }

//   return React.createElement(
//     "div",
//     { className: "cart-wrapper fade-in" },

//     React.createElement("h1", { className: "cart-title" }, "Your Cart"),

//     cart.map((item) =>
//       React.createElement(
//         "div",
//         { key: item.product_id, className: "cart-card" },

//         React.createElement("img", {
//           src: item.image,
//           alt: item.title
//         }),

//         React.createElement(
//           "div",
//           { className: "cart-info" },

//           React.createElement("h3", null, item.title),
//           React.createElement("p", null, `Size: ${item.size}`),
//           React.createElement(
//             "p",
//             null,
//             `₹${item.price_per_day} / day`
//           ),

//           React.createElement(
//             "div",
//             { className: "days-control" },
//             React.createElement(
//               "button",
//               { onClick: () => updateDays(item.product_id, item.days - 1) },
//               "−"
//             ),
//             React.createElement("span", null, item.days),
//             React.createElement(
//               "button",
//               { onClick: () => updateDays(item.product_id, item.days + 1) },
//               "+"
//             )
//           ),

//           React.createElement(
//             "strong",
//             null,
//             `Total: ₹${item.price_per_day * item.days}`
//           )
//         ),

//         React.createElement(
//           "button",
//           {
//             className: "remove-btn",
//             onClick: () => removeFromCart(item.product_id)
//           },
//           "Remove"
//         )
//       )
//     ),

//     React.createElement(
//       "div",
//       { className: "cart-footer" },

//       React.createElement(
//         "h2",
//         null,
//         `Grand Total: ₹${grandTotal}`
//       ),

//       React.createElement(
//         "button",
//         {
//           className: "checkout-btn",
//           onClick: () => {
//             alert("Order placed successfully 🎉");
//             navigate("/dashboard");
//           }
//         },
//         "Checkout"
//       )
//     )
//   );
// }

// export default CartPage;



import React, { useContext, useEffect } from "react";
import "./CartPage.css";
import { NotificationContext } from "../context/NotificationContext";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const { showNotification } = useContext(NotificationContext);
  const { cart, removeFromCart, fetchCart } = useContext(CartContext);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    fetchCart();
  }, [userId]);

  const cartItems = cart;

  const grandTotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.pricePerDay || 0) * (item.quantity || 1),
    0
  );

  async function handleRemove(id) {
    try {
      await removeFromCart(id);
    } catch (error) {
      console.error("error removing item:", error);
    }
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      showNotification("Cart is empty 🛒", "error");
      return;
    }
    navigate("/order");
  }

  return React.createElement(
    "div",
    { className: "cart-wrapper" },

    React.createElement("h1", null, "Your Cart 🛒"),

    cartItems.length === 0 &&
    React.createElement("p", { className: "empty" }, "Your cart is empty"),

    cartItems.map((item) =>
      React.createElement(
        "div",
        { key: item.id, className: "cart-card" },

        React.createElement("img", { src: (item.product?.images && item.product.images[0]?.imageUrl) || "https://via.placeholder.com/150", alt: item.product?.title }),

        React.createElement(
          "div",
          { className: "cart-info" },
          React.createElement("h3", null, item.product?.title),
          React.createElement("p", null, `₹${item.product?.pricePerDay} / day`),
          React.createElement("p", null, `Quantity: ${item.quantity || 1}`),

          React.createElement(
            "button",
            {
              className: "remove-btn",
              onClick: () => handleRemove(item.id)
            },
            "Remove"
          )
        ),

        React.createElement(
          "div",
          { className: "item-total" },
          `₹${(item.product?.pricePerDay || 0) * (item.quantity || 1)}`
        )
      )
    ),

    cartItems.length > 0 &&
    React.createElement(
      "div",
      { className: "checkout-box" },
      React.createElement("h2", null, `Grand Total: ₹${grandTotal}`),
      React.createElement(
        "button",
        { className: "checkout-btn", onClick: handleCheckout },
        "Checkout"
      )
    )
  );
}

export default CartPage;
