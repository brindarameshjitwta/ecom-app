import React, { useContext, useMemo, useState, useEffect } from "react";
import CartItem from "./CartItem";
import { CartContext } from "../hooks/CartContext";
import "../styles/Cart.css";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import Loader from "../components/Loader"; // import Loader

const CartPage = () => {
  const { cart, changeQty, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Simulate loading for a short moment
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500); // 0.5s loader
    return () => clearTimeout(timer);
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, it) => sum + it.price * it.qty, 0),
    [cart]
  );
  const shipping = subtotal === 0 ? 0 : subtotal > 150 ? 0 : 10;
  const total = subtotal + shipping;

  if (loading) return <Loader text="Loading cart..." />; // show loader

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Shopping Cart</h2>
      <div className="cart-container">
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <FaShoppingCart size={80} color="#6a0dad" />
              <h3>Your cart is empty</h3>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))
          )}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <button
            style={{
              background: "#6a0dad",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "background 0.3s ease",
              width: "auto",
              display: "inline-block"
            }}
            disabled={cart.length === 0}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          <button
            className="clear-btn"
            onClick={clearCart}
            disabled={cart.length === 0}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
