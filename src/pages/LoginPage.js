// // import React from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./LoginPage.css";

// // function LoginPage({ handleLogin }) {
// //   const navigate = useNavigate();

// //   return React.createElement(
// //     "div",
// //     { className: "login-container" },

// //     // Left Image Section
// //     React.createElement(
// //       "div",
// //       { className: "login-image" },
// //       React.createElement("h1", null, "RentMyStyle"),
// //       React.createElement("p", null, "Luxury fashion. Rent smart. Look premium.")
// //     ),

// //     // Right Form Section
// //     React.createElement(
// //       "div",
// //       { className: "login-box" },

// //       React.createElement("h2", null, "Welcome Back"),
// //       React.createElement("p", { className: "subtitle" }, "Login to continue"),

// //       // Customer Login
// //       React.createElement(
// //         "button",
// //         {
// //           className: "login-btn customer",
// //           onClick: function () {
// //             handleLogin("customer");
// //           }
// //         },
// //         "Login as Customer"
// //       ),

// //       // Owner Login
// //       React.createElement(
// //         "button",
// //         {
// //           className: "login-btn owner",
// //           onClick: function () {
// //             handleLogin("owner");
// //           }
// //         },
// //         "Login as Owner"
// //       ),

// //       React.createElement(
// //         "p",
// //         { className: "register-text" },
// //         "New here? ",
// //         React.createElement(
// //           "span",
// //           {
// //             onClick: function () {
// //               navigate("/register");
// //             }
// //           },
// //           "Create an account"
// //         )
// //       )
// //     )
// //   );
// // }

// // export default LoginPage;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./LoginPage.css";

// function LoginPage({ handleLogin }) {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   function submitLogin() {
//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     // TEMP ROLE LOGIC (later backend decides)
//     const role = email.includes("owner") ? "owner" : "customer";

//     handleLogin(role);
//     navigate("/dashboard");
//   }

//   return React.createElement(
//     "div",
//     { className: "login-container" },

//     React.createElement(
//       "div",
//       { className: "login-card" },

//       React.createElement("h1", null, "Welcome Back"),
//       React.createElement("p", { className: "subtitle" }, "Login to continue"),

//       // Email / Phone
//       React.createElement("input", {
//         type: "text",
//         placeholder: "Email or Phone",
//         value: email,
//         onChange: e => setEmail(e.target.value)
//       }),

//       // Password
//       React.createElement("input", {
//         type: "password",
//         placeholder: "Password",
//         value: password,
//         onChange: e => setPassword(e.target.value)
//       }),

//       // Login Button
//       React.createElement(
//         "button",
//         { onClick: submitLogin },
//         "Login"
//       ),

//       React.createElement(
//         "p",
//         { className: "register-text" },
//         "New user? ",
//         React.createElement(
//           "span",
//           { onClick: () => navigate("/register") },
//           "Create account"
//         )
//       )
//     )
//   );
// }

// export default LoginPage;


import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { loginUser } from "../services/api";
import { NotificationContext } from "../context/NotificationContext";

function LoginPage({ handleLogin }) {
  const navigate = useNavigate();
  const { showNotification } = useContext(NotificationContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submitLogin() {
    if (!email || !password) {
      showNotification("Please fill all fields", "error");
      return;
    }

    setIsLoading(true);
    try {
      const user = await loginUser(email, password);

      // Store user info
      localStorage.setItem("userId", user.userId);
      localStorage.setItem("userName", user.name);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("token", btoa(email + ":" + password)); // Proxy token for interceptor

      const role = (user.role || "CUSTOMER").toUpperCase();
      handleLogin(role);
      showNotification(`Welcome back, ${user.name}!`, "success");
      navigate("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
      const message = error.response?.data || "Invalid email or password";
      showNotification(message, "error");
    } finally {
      setIsLoading(false);
    }
  }

  return React.createElement(
    "div",
    { className: "login-container" },

    React.createElement(
      "div",
      { className: "login-card animate" },

      React.createElement("h1", null, "Welcome Back"),
      React.createElement("p", { className: "subtitle" }, "Login to continue"),

      React.createElement("input", {
        type: "text",
        placeholder: "Email",
        value: email,
        onChange: e => setEmail(e.target.value)
      }),

      React.createElement("input", {
        type: "password",
        placeholder: "Password",
        value: password,
        onChange: e => setPassword(e.target.value)
      }),

      React.createElement(
        "button",
        {
          className: "login-btn",
          onClick: submitLogin,
          disabled: isLoading
        },
        isLoading ? "Logging in..." : "Login"
      ),

      React.createElement(
        "p",
        { className: "register-text" },
        "New user? ",
        React.createElement(
          "span",
          { onClick: () => navigate("/register") },
          "Create account"
        )
      )
    )
  );
}

export default LoginPage;
