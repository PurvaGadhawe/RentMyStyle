import React, { useState, useEffect } from "react";
import "./ProductsPage.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getProducts, getWishlist, toggleWishlist as toggleWishlistAPI, searchProducts } from "../services/api";

function ProductsPage({ role }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const fetchData = async () => {
      setIsLoading(true);
      try {
        let productData;
        if (categoryParam) {
          productData = await searchProducts(categoryParam);
        } else {
          productData = await getProducts();
        }

        // Filter by search query if present
        if (searchQuery && productData) {
          const query = searchQuery.toLowerCase();
          productData = productData.filter(p =>
            p.title?.toLowerCase().includes(query) ||
            p.category?.name?.toLowerCase().includes(query) ||
            p.brand?.name?.toLowerCase().includes(query)
          );
        }

        setProducts(productData);

        if (userId) {
          const wishlistData = await getWishlist(userId);
          setWishlist(wishlistData.map(item => item.product.id));
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [categoryParam, searchQuery]);

  const handleProductClick = (product) => {
    if (!role) {
      navigate("/login");
    } else {
      navigate(`/product/${product.id}`);
    }
  };

  const toggleWishlist = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!role || !userId) {
      navigate("/login");
      return;
    }
    try {
      await toggleWishlistAPI(userId, productId);
      setWishlist((prev) =>
        prev.includes(productId) ? prev.filter((x) => x !== productId) : [...prev, productId]
      );
    } catch (error) {
      console.error("Error toggling wishlist:", error);
    }
  };

  return React.createElement(
    "div",
    { className: "products-wrapper" },

    React.createElement(
      "h1",
      { className: "products-title" },
      searchQuery
        ? `Search Results for "${searchQuery}"`
        : categoryParam
          ? `Explore "${categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)}"`
          : "Explore Rentals"
    ),

    /* FILTER BAR REMOVED - Using Navbar Dropdown */

    /* PRODUCTS GRID */
    React.createElement(
      "div",
      { className: "products-grid" },

      isLoading ? React.createElement("p", null, "Loading products...") :
        products.length === 0 ? React.createElement("p", null, "No products found.") :
          products.map((p) =>
            React.createElement(
              "div",
              {
                key: p.id,
                className: "product-card",
                onClick: () => handleProductClick(p)
              },

              /* Wishlist */
              React.createElement(
                "div",
                {
                  className: `wishlist-icon ${wishlist.includes(p.id) ? "active" : ""
                    }`,
                  onClick: (e) => {
                    e.stopPropagation(); // 🔥 VERY IMPORTANT
                    toggleWishlist(p.id);
                  }
                },
                "❤"
              ),

              /* Image */
              React.createElement("img", {
                src: (p.images && p.images[0]?.imageUrl) || "https://via.placeholder.com/300x400?text=No+Image",
                alt: p.title
              }),

              React.createElement("h3", null, p.title),
              React.createElement("p", null, p.brand?.name || "Premium Brand"),
              React.createElement(
                "span",
                null,
                `₹${p.pricePerDay}/day`
              )
            )
          )
    )
  );
}

export default ProductsPage;
