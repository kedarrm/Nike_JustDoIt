import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaShoppingBag, FaStar } from "react-icons/fa";
import './Products.css';

export default function Products() {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Air Max 270",
      category: "Men's Shoes",
      price: 150,
      originalPrice: 180,
      rating: 4.5,
      reviews: 124,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
      colors: ["#000", "#fff", "#ff6b35"],
      isNew: true,
      isBestSeller: false,
    },
    {
      id: 2,
      name: "Air Jordan 1",
      category: "Men's Shoes",
      price: 170,
      originalPrice: 200,
      rating: 4.8,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=500&q=80",
      colors: ["#000", "#fff", "#ff0000"],
      isNew: false,
      isBestSeller: true,
    },
    {
      id: 3,
      name: "React Infinity Run",
      category: "Running Shoes",
      price: 160,
      originalPrice: 190,
      rating: 4.6,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80",
      colors: ["#000", "#00ff00", "#0066ff"],
      isNew: true,
      isBestSeller: false,
    },
    {
      id: 4,
      name: "Blazer Mid '77",
      category: "Women's Shoes",
      price: 90,
      originalPrice: 110,
      rating: 4.4,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80",
      colors: ["#fff", "#000", "#ff6b35"],
      isNew: false,
      isBestSeller: true,
    },
    {
      id: 5,
      name: "Air Force 1 '07",
      category: "Men's Shoes",
      price: 100,
      originalPrice: 120,
      rating: 4.7,
      reviews: 203,
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80",
      colors: ["#fff", "#000", "#ff6b35"],
      isNew: false,
      isBestSeller: false,
    },
    {
      id: 6,
      name: "VaporMax 2021",
      category: "Running Shoes",
      price: 200,
      originalPrice: 250,
      rating: 4.9,
      reviews: 67,
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80",
      colors: ["#000", "#ff6b35", "#00ff00"],
      isNew: true,
      isBestSeller: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="products" id="products">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Featured Products</h2>
          <p>Discover our latest collection of premium athletic footwear</p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          className="products-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className={`product-card ${
                hoveredProduct === product.id ? "hovered" : ""
              }`}
              variants={itemVariants}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Product Badges */}
              <div className="product-badges">
                {product.isNew && <span className="badge new">New</span>}
                {product.isBestSeller && (
                  <span className="badge bestseller">Best Seller</span>
                )}
              </div>

              {/* Product Image */}
              <div className="product-image">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Action Buttons */}
                <div className="product-actions">
                  <motion.button
                    className="action-btn wishlist"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaHeart />
                  </motion.button>

                  <motion.button
                    className="action-btn cart"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaShoppingBag />
                  </motion.button>
                </div>
              </div>

              {/* Product Info */}
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>

                {/* Ratings */}
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(product.rating) ? "filled" : ""}
                      />
                    ))}
                  </div>
                  <span className="rating-text">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Color Options */}
                <div className="product-colors">
                  {product.colors.map((color, index) => (
                    <div
                      key={index}
                      className="color-option"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Pricing */}
                <div className="product-pricing">
                  <span className="current-price">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="original-price">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="products-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="view-all-btn"
            whileHover={{ scale: 1.05, backgroundColor: "#ff6b35" }}
            whileTap={{ scale: 0.95 }}
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
