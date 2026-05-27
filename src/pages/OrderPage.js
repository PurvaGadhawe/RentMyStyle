import React, { useContext, useState, useEffect } from "react";
import { getCart, createOrder, removeFromCart, updateProfile, processPayment, verifyTransaction } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./OrderPage.css";
import { NotificationContext } from "../context/NotificationContext";

function OrderPage() {
  const { showNotification } = useContext(NotificationContext);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: localStorage.getItem("userName") || "",
    phone: "",
    address: "",
    startDate: "",
    endDate: "",
    pricePerDay: 0,
    numberOfDays: 0,
    totalPrice: 0
  });

  useEffect(() => {
    // Sync pricePerDay with cart total price/day if single item, OR allow manual entry
    if (cartItems.length > 0) {
      const avgPrice = cartItems.reduce((acc, item) => acc + (item.product?.pricePerDay || 0), 0);
      setFormData(prev => ({ ...prev, pricePerDay: avgPrice }));
    }
  }, [cartItems]);

  useEffect(() => {
    const { startDate, endDate, pricePerDay } = formData;
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      const days = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

      setFormData(prev => ({
        ...prev,
        numberOfDays: days,
        totalPrice: days * pricePerDay
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.startDate, formData.endDate, formData.pricePerDay]);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    const fetchCart = async () => {
      try {
        const data = await getCart(userId);
        setCartItems(data);
      } catch (error) {
        console.error("fetch cart error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCart();
  }, [userId, navigate]);

  // Calculate total price
  // Calculate total price from cart items (Legacy fallback or summary)
  const cartTotalAmount = cartItems.reduce(
    (sum, item) => sum + (item.product?.pricePerDay || 0) * (item.quantity || 1),
    0
  );

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Load Razorpay Script
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Place order
  const placeOrder = async () => {
    if (
      !formData.name ||
      !formData.phone ||
      !formData.address ||
      !formData.startDate ||
      !formData.endDate
    ) {
      showNotification("Please fill all details ❗", "error");
      return;
    }

    setIsLoading(true);

    const isRazorpayLoaded = await loadRazorpay();
    if (!isRazorpayLoaded) {
      showNotification("Razorpay SDK failed to load. Check connection.", "error");
      setIsLoading(false);
      return;
    }

    try {
      // 1. Persist Shipping Info
      await updateProfile(userId, formData.phone, formData.address);

      // 2. Initiate Payment (Get Order ID from Backend)
      const productIds = cartItems.map(item => item.product?.id || item.product_id).filter(id => id);
      const paymentData = {
        userId: Number(userId),
        productIds: productIds,
        amount: formData.totalPrice || cartTotalAmount
      };

      const transaction = await processPayment(paymentData);

      if (!transaction || !transaction.razorpayOrderId) {
        throw new Error("Failed to create Razorpay Order");
      }

      // 3. Open Razorpay Checkout
      const options = {
        key: "rzp_test_SAxWDfFIiMilF0", // Real key from application.properties
        amount: transaction.amount * 100,
        currency: "INR",
        name: "RentMyStyle",
        description: "Fashion Rental Payment",
        order_id: transaction.razorpayOrderId,
        handler: async function (response) {
          try {
            // 4. Verify Payment on Backend
            await verifyTransaction({
              transactionId: transaction.id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            });

            // 5. Create Order (Only if verification success)
            await createFinalOrder();
          } catch (verifyError) {
            console.error("Verification failed", verifyError);
            showNotification("Payment Verification Failed!", "error");
            setIsLoading(false);
          }
        },
        prefill: {
          name: formData.name,
          contact: formData.phone,
          email: localStorage.getItem("userEmail") || ""
        },
        theme: {
          color: "#3399cc"
        },
        modal: {
          ondismiss: function() {
            setIsLoading(false);
            showNotification("Payment Cancelled", "info");
          }
        }
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", function (response) {
        console.error(response.error);
        showNotification("Payment Failed: " + response.error.description, "error");
        setIsLoading(false);
      });
      rzp1.open();

    } catch (error) {
      console.error("Transaction init error:", error);
      showNotification("Transaction Initialization Failed", "error");
      setIsLoading(false);
    }
  };

  const createFinalOrder = async () => {
    try {
      let successCount = 0;
      for (const item of cartItems) {
        try {
          await createOrder({
            userId: Number(userId),
            productId: item.product?.id,
            quantity: formData.numberOfDays || 1
          });
          await removeFromCart(item.id);
          successCount++;
        } catch (itemError) {
          console.error(`Failed to process item ${item.product?.title}:`, itemError);
        }
      }

      if (successCount > 0) {
        showNotification("Order(s) placed successfully! 🎉", "success");
        navigate("/order-success");
      } else {
        showNotification("Failed to place order after payment.", "error");
      }
    } catch (orderError) {
      console.error("Final order creation error", orderError);
      showNotification("Order creation failed.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // If cart empty
  if (cartItems.length === 0 && !isLoading) {
    return (
      <div className="order-container">
        <h2>Your cart is empty 😕</h2>
      </div>
    );
  }

  if (isLoading) {
    return <div className="order-container"><h2>Preparing checkout...</h2></div>;
  }

  return (
    <div className="order-container">
      <div className="order-header">
        <h1 className="order-title">Complete Your Order</h1>
        <p className="order-subtitle">Finalize your fashion rental details below</p>
      </div>

      <div className="order-content">
        {/* Order Form */}
        <div className="order-form-section glass">
          <div className="form-group-triple">
            <div className="input-wrapper">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Ex. Jane Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                placeholder="+1 234 567 890"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-wrapper">
            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="Enter your full street address, city, and zip code"
              value={formData.address}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group-double">
            <div className="input-wrapper">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>
            <div className="input-wrapper">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="calculation-logic-box">
            <h3>Pricing Details</h3>
            <div className="form-group-triple">
              <div className="input-wrapper">
                <label>Price Per Day (₹)</label>
                <input
                  type="number"
                  name="pricePerDay"
                  value={formData.pricePerDay}
                  onChange={handleChange}
                />
              </div>
              <div className="input-wrapper">
                <label>Number of Days</label>
                <input
                  type="number"
                  name="numberOfDays"
                  readOnly
                  value={formData.numberOfDays}
                />
              </div>
              <div className="input-wrapper total-display">
                <label>Total Price (₹)</label>
                <input
                  type="number"
                  readOnly
                  value={formData.totalPrice}
                  className="grand-total-input"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary-section glass">
          <h3>Order Items</h3>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="summary-item">
                <span className="item-title">{item.product?.title}</span>
                <span className="item-price">₹{item.product?.pricePerDay || 0}/day</span>
              </div>
            ))}
          </div>

          <div className="summary-footer">
            <div className="final-price">
              <span>Grand Total</span>
              <h2>₹{formData.totalPrice || cartTotalAmount}</h2>
            </div>

            <button className="place-order-btn" onClick={placeOrder} disabled={isLoading}>
              {isLoading ? "Processing Payment..." : "Pay Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderPage;
