import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/OrderConfirmation.css";

const OrderConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="order-confirmation-container">
      <div className="order-card">
        <h1 className="order-title">🎉 Order Placed Successfully!</h1>
        <p className="order-subtitle">
          Thank you for shopping with ShopEase. Your order has been received
          and is being processed.
        </p>

        <div className="success-icon">✅</div>

        <button
          className="back-home-btn"
          onClick={() => navigate("/home")}
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
