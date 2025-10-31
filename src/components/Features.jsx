import React from 'react';
import { motion } from 'framer-motion';
import { FaTruck, FaShieldAlt, FaHeadset, FaRecycle, FaStar, FaHeart } from 'react-icons/fa';
import './Features.css';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: <FaTruck />,
      title: "Free Shipping",
      description: "Free delivery on orders over $75. Fast and reliable shipping worldwide.",
      color: "#00ff88",
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: "Secure Payment",
      description: "Your payment information is safe and secure with our encrypted checkout.",
      color: "#0066ff",
    },
    {
      id: 3,
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Get help anytime with our dedicated customer support team.",
      color: "#ff6b35",
    },
    {
      id: 4,
      icon: <FaRecycle />,
      title: "Eco-Friendly",
      description: "Made with sustainable materials and environmentally conscious processes.",
      color: "#00ff88",
    },
    {
      id: 5,
      icon: <FaStar />,
      title: "Premium Quality",
      description: "Crafted with the finest materials and attention to detail.",
      color: "#ffd700",
    },
    {
      id: 6,
      icon: <FaHeart />,
      title: "Customer Love",
      description: "Join millions of satisfied customers who trust our products.",
      color: "#ff1493",
    },
  ];

  const stats = [
    { number: "50M+", label: "Happy Customers" },
    { number: "100+", label: "Countries Served" },
    { number: "25+", label: "Years Experience" },
    { number: "99.9%", label: "Satisfaction Rate" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
    <section className="features" id="features">
      <div className="container">
        {/* Stats Section */}
        <motion.div
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="stat-number"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Why Choose Nike?</h2>
          <p>Experience the difference with our premium features and services</p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              className="feature-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
            >
              <motion.div
                className="feature-icon"
                style={{ color: feature.color }}
                whileHover={{
                  scale: 1.2,
                  rotate: 10,
                  transition: { duration: 0.3 },
                }}
              >
                {feature.icon}
              </motion.div>

              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>

              <motion.div
                className="feature-accent"
                style={{ backgroundColor: feature.color }}
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="features-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3>Ready to Experience Excellence?</h3>
            <p>
              Join millions of athletes and fashion enthusiasts who trust Nike for their
              performance and style needs.
            </p>
            <motion.button
              className="cta-button"
              whileHover={{
                scale: 1.05,
                backgroundColor: "#ff6b35",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
