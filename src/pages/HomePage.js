import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

function Homepage() {
  const navigate = useNavigate();

  useEffect(function () {
    const slides = document.querySelectorAll(".hero-slide");
    if (!slides.length) return;

    let current = 0;

    const intervalId = setInterval(function () {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 3500);

    // cleanup (important)
    return function () {
      clearInterval(intervalId);
    };
  }, []);

  return React.createElement(
    "div",
    { className: "home-wrapper" },

    /* ===== HERO SECTION ===== */
    React.createElement(
      "div",
      { className: "hero" },

      React.createElement("img", {
        className: "hero-slide active",
        src: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
        draggable: false
      }),

      React.createElement("img", {
        className: "hero-slide",
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
        draggable: false
      }),

      React.createElement("img", {
        className: "hero-slide",
        src: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47",
        draggable: false
      }),

      React.createElement(
        "div",
        { className: "hero-overlay" },
        React.createElement("h1", null, "RentMyStyle"),
        React.createElement("p", null, "Luxury Fashion on Rent"),
        React.createElement(
          "button",
          {
            className: "primary-btn",
            onClick: function () {
              navigate("/login");
            }
          },
          "Get Started"
        )
      )
    ),

    /* ===== CATEGORY SECTION ===== */
    React.createElement(
      "div",
      { className: "category-section" },

      React.createElement(
        "div",
        {
          className: "category-card",
          onClick: function () {
            navigate("/products?category=women");
          }
        },
        React.createElement("img", {
          src: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
          draggable: false
        }),
        React.createElement("h2", null, "Women")
      ),

      React.createElement(
        "div",
        {
          className: "category-card",
          onClick: function () {
            navigate("/products?category=men");
          }
        },
        React.createElement("img", {
          src: "https://images.unsplash.com/photo-1520974735194-8c0f2c88e60c",
          draggable: false
        }),
        React.createElement("h2", null, "Men")
      )
    ),

    /* ===== FOOTER ===== */
    React.createElement(
      "div",
      { className: "home-footer" },
      React.createElement("p", null, "© 2026 RentMyStyle – Wear. Return. Repeat."),
      React.createElement("p", null, "Built like a real startup product")
    )
  );
}

export default Homepage;
