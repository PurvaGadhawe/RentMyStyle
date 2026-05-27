import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";
import { registerUser } from "../services/api";
import { NotificationContext } from "../context/NotificationContext";

function RegisterPage({ handleLogin }) {
  const navigate = useNavigate();
  const { showNotification } = useContext(NotificationContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER"
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      showNotification("Please fill all fields", "error");
      return;
    }

    setIsLoading(true);
    try {
      const user = await registerUser(formData);
      showNotification("Registration successful! Please login.", "success");
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error);
      const message = error.response?.data || "Registration failed. Try again.";
      showNotification(message, "error");
    } finally {
      setIsLoading(false);
    }
  }

  return React.createElement(
    "div",
    { className: "register-container" },

    React.createElement(
      "div",
      { className: "register-card" },

      React.createElement("h1", null, "Create Account"),
      React.createElement(
        "p",
        { className: "subtitle" },
        "Join RentMyStyle and rent fashion smartly"
      ),

      React.createElement(
        "form",
        { className: "register-form", onSubmit: handleSubmit },

        React.createElement("input", {
          type: "text",
          name: "name",
          placeholder: "Full Name",
          value: formData.name,
          onChange: handleChange,
          className: "form-input"
        }),

        React.createElement("input", {
          type: "email",
          name: "email",
          placeholder: "Email Address",
          value: formData.email,
          onChange: handleChange,
          className: "form-input"
        }),

        React.createElement("input", {
          type: "password",
          name: "password",
          placeholder: "Password",
          value: formData.password,
          onChange: handleChange,
          className: "form-input"
        }),

        React.createElement(
          "div",
          { className: "role-selection" },
          React.createElement(
            "button",
            {
              type: "button",
              className: `role-btn ${formData.role === "CUSTOMER" ? "active customer" : ""}`,
              onClick: () => setFormData({ ...formData, role: "CUSTOMER" })
            },
            "Customer"
          ),
          React.createElement(
            "button",
            {
              type: "button",
              className: `role-btn ${formData.role === "OWNER" ? "active owner" : ""}`,
              onClick: () => setFormData({ ...formData, role: "OWNER" })
            },
            "Owner"
          )
        ),

        React.createElement(
          "button",
          {
            type: "submit",
            className: "submit-btn",
            disabled: isLoading
          },
          isLoading ? "Registering..." : "Register Now"
        )
      ),

      React.createElement(
        "p",
        { className: "login-text" },
        "Already have an account? ",
        React.createElement(
          "span",
          {
            onClick: function () {
              navigate("/login");
            }
          },
          "Login"
        )
      )
    )
  );
}

export default RegisterPage;
