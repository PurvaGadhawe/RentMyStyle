import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccessPage.css";

function OrderSuccessPage() {
  const navigate = useNavigate();

  // Dummy data
  const orderId = "RMS" + Math.floor(100000 + Math.random() * 900000);
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="checkmark">✓</div>

        <h1>Order Placed Successfully 🎉</h1>

        <p className="success-text">
          Thank you for renting with <b>RentMyStyle</b>
        </p>

        <div className="success-details">
          <p><b>Order ID:</b> {orderId}</p>
          <p>
            <b>Estimated Delivery:</b>{" "}
            {deliveryDate.toDateString()}
          </p>
        </div>

        <button
          className="success-btn"
          onClick={() => navigate("/orders")}
        >
          Go to My Orders
        </button>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
