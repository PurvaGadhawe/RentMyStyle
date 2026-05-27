import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders, deleteOrder } from "../services/api";
import "./MyOrders.css";

function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/login");
      return;
    }
    const fetchOrders = async () => {
      try {
        const data = await getOrders(userId);
        setOrders(data);
      } catch (error) {
        console.error("fetch orders error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, [navigate]);

  const handleDeleteOrder = async (orderId, e) => {
    e.stopPropagation(); // Prevent navigation to order details
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await deleteOrder(orderId);
        // Refresh orders list
        setOrders(orders.filter(order => order.id !== orderId));
      } catch (error) {
        console.error("Error deleting order:", error);
        alert("Failed to delete order. Please try again.");
      }
    }
  };

  return (
    <div className="orders-container fade-in">
      <h1 className="orders-title">My Orders</h1>

      {isLoading ? (
        <p className="loading-text">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="empty-text">You have not placed any orders yet 😔</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div
              className="order-card"
              key={order.id}
              onClick={() => navigate(`/order-details/${order.id}`)}
            >
              <div className="order-header">
                <h3>{order.product?.title || "Product"}</h3>
                <span
                  className={`status delivered`}
                >
                  Confirmed
                </span>
              </div>

              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Total Price:</strong> ₹{order.totalAmount}</p>
              <p className="order-date">📅 {new Date().toLocaleDateString()}</p>
              <button
                className="delete-order-btn"
                onClick={(e) => handleDeleteOrder(order.id, e)}
              >
                🗑️ Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
