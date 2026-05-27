import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrders } from "../services/api";
import "./OrderDetails.css";
import { NotificationContext } from "../context/NotificationContext";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useContext(NotificationContext);

  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const allOrders = await getOrders(userId);
        const foundOrder = allOrders.find(o => String(o.id) === String(id));
        setOrder(foundOrder);
      } catch (error) {
        console.error("Error fetching order details:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (isLoading) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading details...</h2>;
  if (!order) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Order not found 😕</h2>;

  return (
    <div className="order-details fade-in">
      <h1>Order Details</h1>

      <div className="details-card">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>Product:</strong> {order.product?.title || "N/A"}</p>
        <p><strong>Total Price:</strong> ₹{order.totalAmount}</p>
        <p>
          <strong>Status:</strong>{" "}
          <span className={`status-badge ${order.status?.toLowerCase() || "created"}`}>
            {order.status || "CONFIRMED"}
          </span>
        </p>
        <p><strong>Brand:</strong> {order.product?.brand?.name || "Premium"}</p>

        <button className="back-btn" onClick={() => navigate("/my-orders")}>
          ← Back to My Orders
        </button>
      </div>
    </div>
  );
}

export default OrderDetails;
