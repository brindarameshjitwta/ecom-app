import React, { useContext, useState, useEffect } from "react";
import { WishlistContext } from "../hooks/WishListContext";
import { CartContext } from "../hooks/CartContext";
import "../styles/WishList.css";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";

const WishList = () => {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  // Simulate loading for a better UX (or wait for async fetch if applicable)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500); // half a second
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader text="Loading wishlist..." />; // show loader

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your Wishlist is Empty 😢</h2>
        <button onClick={() => navigate("/home")} className="browse-btn">
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">Your Wishlist ❤️</h2>
      <div className="wishlist-container">
        {wishlist.map((item) => (
          <div key={item.id} className="wishlist-item">
            <img src={item.image} alt={item.title} className="wishlist-img" />
            <div className="wishlist-details">
              <h3>{item.title}</h3>
              <p className="price">₹{item.price}</p>
              <div className="wishlist-actions">
                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishList;
