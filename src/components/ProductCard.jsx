import React, { useContext } from "react";
import { CartContext } from "../hooks/CartContext";
import { WishlistContext } from "../hooks/WishListContext";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, wishlist } = useContext(WishlistContext);

  const inWishlist = wishlist.find((item) => item.id === product.id);

  return (
    <div className="product-card">
      {product.discount && <span className="discount-badge">-{product.discount}%</span>}
      <div className="image-container">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.title} />
        </Link>
        <div
          className={`wishlist ${inWishlist ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
        >
          {inWishlist ? "❤️" : "♡"}
        </div>
      </div>
      <div className="product-info">
        <h3>{product.title}</h3>
        <div className="rating">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < product.rating ? "star filled" : "star"}>★</span>
          ))}
          <span className="reviews">({product.reviews})</span>
        </div>
        <div className="price">
          ₹{product.price} <span className="old-price">₹{product.oldPrice}</span>
        </div>
        <button className="add-cart" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
