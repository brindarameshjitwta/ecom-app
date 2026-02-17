import React, { useState, useEffect } from "react";
import "../styles/Hero.css";

const slides = [
  {
    id: 1,
    title: "Nourish Your Skin with Organic Skincare",
    subtitle: "Discover our curated selection of organic beauty products for a radiant glow.",
    image: "https://www.shankara.in/cdn/shop/articles/13_Skincare_Tips_for_Dry_Skin___From_Cleansing_to_Moisturizing.jpg?v=1726823781&width=2048",
  },
  {
    id: 2,
    title: "Find Your Signature Scent",
    subtitle: "Explore a range of fragrances that match your unique personality.",
    image: "https://www.darveys.com/blog/wp-content/uploads/2024/07/most-expensive-perfumes.jpg",
  },
  {
    id: 3,
    title: "Fresh Produce Delivered to Your Doorstep",
    subtitle: "Enjoy the convenience of online grocery shopping with fresh selections.",
    image: "https://indian-retailer.s3.ap-south-1.amazonaws.com/s3fs-public/2023-06/goc.jpg",
  },
  {
    id: 4,
  title: "Enhance Your Beauty with Premium Makeup",
  subtitle: "Explore our wide range of cosmetics to create your perfect look every day.",
    image: "https://blankabrand.com/cdn/shop/articles/Blanka_-_December_2023_-_How_to_start_your_own_e-commerce_beauty_brand_in_2024.png?v=1748391881&width=1100",
  },
];


const Hero = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <section className="hero-section">
      <div
        className="slides"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            className="slide"
            key={slide.id}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="overlay">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              {/* <button>Shop Now</button> */}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button className="prev" onClick={prevSlide}>
        &#10094;
      </button>
      <button className="next" onClick={nextSlide}>
        &#10095;
      </button>

      {/* Dots */}
      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
