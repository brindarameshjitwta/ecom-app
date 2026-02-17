import React, { useState, useContext } from "react";
import "../styles/Header.css";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../hooks/CartContext";
import { auth } from "../firebase";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = () => {
    auth.signOut();
    setMenuOpen(false); // close mobile menu on logout
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="top-nav">
        {/* Logo */}
        <div className="logo">
          <Link to="/home" className="logo-link">ShopEase</Link>
        </div>

        {/* Actions (desktop) */}
        {user && (
          <div className="actions">
            <Link to="/profile" className="action-link">👤 Profile</Link>
            <Link to="/wishlist" className="action-link">❤️ Wishlist</Link>
            <Link to="/cart" className="action-link cart-link">
              🛒 Cart {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </Link>
            <Link to="/orders" className="action-link">📦 Orders</Link>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        )}

        {/* Hamburger (mobile) */}
        {user && (
          <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {user && (
        <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          <Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
          <Link to="/orders" onClick={() => setMenuOpen(false)}>Orders</Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
          {/* Mobile Logout Button */}
          <button className="mobile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
