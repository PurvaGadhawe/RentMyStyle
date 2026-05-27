// // import React from "react";
// // import "./Dashboard.css";

// // function Dashboard({ role }) {
// //   return React.createElement(
// //     "div",
// //     { className: "dashboard-container" },

// //     // ===== HERO SECTION =====
// //     React.createElement(
// //       "div",
// //       { className: "dashboard-hero" },
// //       React.createElement("h1", null, "Welcome to RentMyStyle"),
// //       React.createElement(
// //         "p",
// //         null,
// //         role === "owner"
// //           ? "Manage your fashion inventory & earn more"
// //           : "Explore premium fashion on rent"
// //       )
// //     ),

// //     // ===== CARDS SECTION =====
// //     React.createElement(
// //       "div",
// //       { className: "dashboard-cards" },

// //       // Card 1
// //       React.createElement(
// //         "div",
// //         { className: "dashboard-card gradient-purple" },
// //         React.createElement("h3", null, role === "owner" ? "Add Products" : "Browse Products"),
// //         React.createElement(
// //           "p",
// //           null,
// //           role === "owner"
// //             ? "Upload fashion items for rent"
// //             : "Discover trending fashion"
// //         )
// //       ),

// //       // Card 2
// //       React.createElement(
// //         "div",
// //         { className: "dashboard-card gradient-blue" },
// //         React.createElement("h3", null, "Orders"),
// //         React.createElement("p", null, "Track your rentals & history")
// //       ),

// //       // Card 3
// //       React.createElement(
// //         "div",
// //         { className: "dashboard-card gradient-pink" },
// //         React.createElement("h3", null, "Wishlist"),
// //         React.createElement("p", null, "Save styles you love")
// //       )
// //     )
// //   );
// // }

// // export default Dashboard;




// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./Dashboard.css";

// function Dashboard({ role }) {
//   const navigate = useNavigate();

//   return React.createElement(
//     "div",
//     { className: "dashboard-container" },

//     React.createElement("h1", null, "Dashboard"),

//     React.createElement(
//       "div",
//       { className: "dashboard-grid" },

//       React.createElement(
//         "div",
//         { className: "dash-card", onClick: () => navigate("/products") },
//         "Browse Products"
//       ),

//       React.createElement(
//         "div",
//         { className: "dash-card" },
//         "My Orders"
//       ),

//       React.createElement(
//         "div",
//         { className: "dash-card" },
//         "Wishlist"
//       ),

//       role === "owner" &&
//         React.createElement(
//           "div",
//           { className: "dash-card owner", onClick: () => navigate("/add-product") },
//           "Add Product"
//         )
//     )
//   );
// }

// export default Dashboard;


import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard({ role }) {
  const navigate = useNavigate();

  const dashboardCards = [
    { title: "Browse Products", color: "gradient1", action: () => navigate("/products") },
    { title: "My Orders", color: "gradient2", action: () => navigate("/my-orders") },
    { title: "Wishlist", color: "gradient3", action: () => navigate("/wishlist") },
  ];

  if (role === "OWNER" || role === "owner") {
    dashboardCards.push({
      title: "Owner Dashboard",
      color: "gradient4",
      action: () => navigate("/owner-dashboard"),
    });
  }

  return React.createElement(
    "div",
    { className: "dashboard-container" },

    React.createElement("h1", { className: "dashboard-title" }, "Welcome to RentMyStyle"),

    React.createElement(
      "div",
      { className: "dashboard-grid" },
      dashboardCards.map((card, index) =>
        React.createElement(
          "div",
          {
            key: index,
            className: `dash-card ${card.color}`,
            onClick: card.action
          },
          React.createElement("div", { className: "card-icon" }, "👗"), // Optional: icons per card
          React.createElement("h3", null, card.title)
        )
      )
    )
  );
}

export default Dashboard;
