import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import Filters from "../filters/Filters";
import Pagination from "../pagination/Pagination";
import Loader from "../components/Loader";  // ✅ import Loader
import "../styles/ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("default");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true); // ✅ loader state
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true); // show loader before fetch
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false); // hide loader after fetch
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products/categories");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const filteredProducts = products.filter((p) => {
    let categoryMatch =
      !categoryFilter ||
      categoryFilter === "All" ||
      (p.category && p.category.toLowerCase() === categoryFilter.toLowerCase());

    let priceMatch = true;
    if (priceFilter === "₹0 - ₹1000") priceMatch = p.price <= 1000;
    if (priceFilter === "₹1000 - ₹3000") priceMatch = p.price > 1000 && p.price <= 3000;
    if (priceFilter === "₹3000+") priceMatch = p.price > 3000;

    let ratingMatch = true;
    if (ratingFilter === "4★ & above") ratingMatch = p.rating >= 4;
    if (ratingFilter === "3★ & above") ratingMatch = p.rating >= 3;
    if (ratingFilter === "2★ & above") ratingMatch = p.rating >= 2;

    let searchMatch =
      !searchTerm || (p.title && p.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return categoryMatch && priceMatch && ratingMatch && searchMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-low") return a.price - b.price;
    if (sortOption === "price-high") return b.price - a.price;
    if (sortOption === "rating") return b.rating - a.rating;
    return a.id - b.id;
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const paginatedProducts =
    totalPages === 0
      ? []
      : sortedProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // ✅ Show loader until products load
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="product-page">
      <Filters
        categories={categories}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        sortOption={sortOption}
        setSortOption={setSortOption}
        setCurrentPage={setCurrentPage}
      />

      <div className="product-grid-wrapper">
        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {paginatedProducts.length === 0 ? (
            <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px 0" }}>
              No products found.
            </div>
          ) : (
            paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  oldPrice: Math.round(product.price * 1.2),
                  rating: Math.round(product.rating),
                  reviews: Math.floor(Math.random() * 500),
                  discount: Math.floor(Math.random() * 50),
                  image: product.thumbnail,
                }}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default ProductList;
