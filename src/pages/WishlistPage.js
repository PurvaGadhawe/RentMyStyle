import React, { useState, useEffect, useContext } from "react";
import { getWishlist, toggleWishlist } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./WishlistPage.css";
import { NotificationContext } from "../context/NotificationContext";

function WishlistPage() {
    const navigate = useNavigate();
    const [wishlist, setWishlist] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { showNotification } = useContext(NotificationContext);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }
        fetchWishlist();
    }, [userId, navigate]);

    const fetchWishlist = async () => {
        try {
            const data = await getWishlist(userId);
            setWishlist(data);
        } catch (error) {
            console.error("Failed to fetch wishlist", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemove = async (productId) => {
        try {
            // Toggle removes if it exists
            await toggleWishlist(userId, productId);
            showNotification("Removed from wishlist", "success");
            fetchWishlist(); // Refresh list
        } catch (error) {
            console.error("Remove failed", error);
            showNotification("Failed to remove item", "error");
        }
    };

    return (
        <div className="wishlist-container fade-in">
            <h1 className="wishlist-title">My Wishlist ❤️</h1>

            {isLoading ? (
                <p className="empty-text">Loading...</p>
            ) : wishlist.length === 0 ? (
                <p className="empty-text">Your wishlist is empty 🍂</p>
            ) : (
                <div className="wishlist-grid">
                    {wishlist.map((item) => (
                        <div className="wishlist-card" key={item.id}>
                            <h3>{item.product?.title}</h3>
                            <p className="wishlist-price">₹{item.product?.pricePerDay} / day</p>

                            <button
                                className="remove-btn"
                                onClick={() => handleRemove(item.product?.id)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WishlistPage;
