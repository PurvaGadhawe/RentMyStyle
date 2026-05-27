import React from "react";
import "./RoleSelect.css";

function RoleSelect({ onSelectRole, onClose }) {
  return React.createElement(
    "div",
    { className: "role-overlay" },

    React.createElement(
      "div",
      { className: "role-card" },

      React.createElement("h2", null, "Who are you?"),
      React.createElement("p", null, "Select your role to continue"),

      React.createElement(
        "div",
        { className: "role-buttons" },
        React.createElement(
          "button",
          { className: "role-btn customer", onClick: () => onSelectRole("customer") },
          "Customer"
        ),
        React.createElement(
          "button",
          { className: "role-btn owner", onClick: () => onSelectRole("owner") },
          "Owner"
        )
      ),

      React.createElement(
        "button",
        { className: "close-btn", onClick: onClose },
        "Close"
      )
    )
  );
}

export default RoleSelect;
