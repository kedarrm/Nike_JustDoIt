import React from 'react';
import { motion } from 'framer-motion';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    shop: ['New Arrivals', 'Men', 'Women', 'Kids', 'Sale', 'SNKRS'],
    help: [
      'Customer Service',
      'Size Guide',
      'Shipping Info',
      'Returns',
      'Track Your Order',
      'Contact Us',
    ],
    company: [
      'About Nike',
      'Careers',
      'Press',
      'Investors',
      'Sustainability',
      'Nike App',
    ],
    legal: [
      'Terms of Use',
      'Privacy Policy',
      'Cookie Settings',
      'Accessibility',
      'Sitemap',
    ],
  };

  const socialLinks = [
    { icon: <FaFacebook />, href: '#', label: 'Facebook' },
    { icon: <FaTwitter />, href: '#', label: 'Twitter' },
    { icon: <FaInstagram />, href: '#', label: 'Instagram' },
    { icon: <FaYoutube />, href: '#', label: 'YouTube' },
    { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Newsletter Section */}
        <motion.div
          className="newsletter-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="newsletter-content">
            <h3>Stay in the Loop</h3>
            <p>
              Get the latest updates on new releases, exclusive offers, and
              more.
            </p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="email-input"
              />
              <motion.button
                className="subscribe-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          className="footer-main"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="footer-content">
            {/* Brand Section */}
            <motion.div className="footer-brand" variants={itemVariants}>
              <h2 className="footer-logo">NIKE</h2>
              <p className="brand-description">
                Just Do It. Since 1964, Nike has been committed to bringing
                inspiration and innovation to every athlete in the world.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <FaEnvelope />
                  <span>support@nike.com</span>
                </div>
                <div className="contact-item">
                  <FaPhone />
                  <span>1-800-NIKE-USA</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>Beaverton, Oregon</span>
                </div>
              </div>
            </motion.div>

            {/* Links Sections */}
            <div className="footer-links">
              {Object.entries(footerLinks).map(([category, links]) => (
                <motion.div
                  key={category}
                  className="link-section"
                  variants={itemVariants}
                >
                  <h4 className="link-title">
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </h4>
                  <ul className="link-list">
                    {links.map((link, index) => (
                      <motion.li
                        key={index}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <a href="#" className="footer-link">
                          {link}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Social Media Section */}
          <motion.div
            className="social-section"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h4>Follow Us</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="social-link"
                  whileHover={{
                    scale: 1.2,
                    y: -5,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="footer-bottom-content">
            <p>&copy; 2024 Nike, Inc. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Cookie Settings</a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        className="scroll-to-top"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
