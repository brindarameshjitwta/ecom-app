import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../hooks/CartContext";
import { WishlistContext } from "../hooks/WishListContext";
import { FaShieldAlt, FaTruck, FaUndo } from "react-icons/fa";
import "../styles/ProductDetails.css";
import Loader from "./Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, wishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  // Normalize product before adding to cart/wishlist
  const normalizeProduct = (prod) => ({
    id: prod.id || prod.productId,
    title: prod.title,
    price: prod.price,
    image: prod.thumbnail || prod.image || prod.images?.[0] || "",
    qty: 1,
  });

  // Fetch product & similar products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct({ ...data, oldPrice: Math.round(data.price * 1.2) });

        setSelectedImage(data.thumbnail || data.images?.[0] || "");
        setLoading(false);

        // Fetch similar products
        const categoryRes = await fetch(
          `https://dummyjson.com/products/category/${data.category}`
        );
        const categoryData = await categoryRes.json();
        const filtered = categoryData.products.filter((p) => p.id !== data.id);
        setSimilarProducts(filtered.slice(0, 4)); // show 4
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

 if (loading) return <Loader text="Loading product..." />; // show loader
  if (!product) return <p className="loading">Product not found!</p>;

  const inWishlist = wishlist.find((item) => item.id === product.id);

  return (
    <div className="product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="product-layout">
        {/* LEFT SIDE: Image Gallery */}
        <div className="image-gallery">
          <img
            src={selectedImage}
            alt={product.title}
            className="main-img"
          />

          <div className="thumbnail-row">
            {product.images?.slice(0, 5).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumb-${index}`}
                className={`thumb-img ${selectedImage === img ? "active" : ""}`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* CENTER: Details */}
        <div className="details-section">
          <h2>{product.title}</h2>
          <p className="brand">By {product.brand}</p>
          <div className="rating-stock">
            ⭐ {product.rating.toFixed(1)} | {product.availabilityStatus || "In Stock"}
          </div>
          <p className="desc">{product.description}</p>

          <div className="tags">
            {product.tags?.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>

          <div className="info-cards">
            <div className="info-card">
              <FaShieldAlt className="info-icon" />
              <h4>Warranty</h4>
              <p>{product.warrantyInformation || "1 year warranty"}</p>
            </div>

            <div className="info-card">
              <FaTruck className="info-icon" />
              <h4>Shipping</h4>
              <p>{product.shippingInformation || "Standard delivery"}</p>
            </div>

            <div className="info-card">
              <FaUndo className="info-icon" />
              <h4>Return</h4>
              <p>{product.returnPolicy || "30-day return"}</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Sticky Purchase Box */}
        <div className="purchase-box">
          <div className="price">
            ₹{product.price} <span className="old-price">₹{product.oldPrice}</span>
          </div>

          <button
            className="add-cart-btn"
            onClick={() => addToCart(normalizeProduct(product))}
          >
            🛒 Add to Cart
          </button>

          <button
            className={`wishlist-btn ${inWishlist ? "active" : ""}`}
            onClick={() => toggleWishlist(normalizeProduct(product))}
          >
            {inWishlist ? "❤️ In Wishlist" : "♡ Add to Wishlist"}
          </button>

          <p className="stock-info">Only {product.stock} left in stock!</p>
          <p className="delivery-info">🚚 {product.shippingInformation || "Standard delivery"}</p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h3>What Customers Say</h3>
        <div className="reviews-container">
          {product.reviews?.map((review, index) => (
            <div key={index} className="review-card">
              <p className="review-rating">⭐ {review.rating}</p>
              <p className="review-comment">"{review.comment}"</p>
              <p className="reviewer">- {review.reviewerName}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Similar Products Section */}
      <div className="similar-section">
        <h3>Recommended for You</h3>
        <div className="similar-products">
          {similarProducts.map((item) => (
            <div key={item.id} className="similar-card">
              <img src={item.thumbnail || item.images?.[0]} alt={item.title} />
              <h4>{item.title}</h4>
              <p>₹{item.price}</p>

              <div className="similar-actions">
                <button
                  className="view-btn"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  👀 View
                </button>
                <button
                  className="cart-btn"
                  onClick={() => addToCart(normalizeProduct(item))}
                >
                  🛒 Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
