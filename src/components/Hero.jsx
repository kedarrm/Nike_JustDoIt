import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaArrowRight } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      title: 'Just Do It',
      subtitle: 'Air Max 270',
      description:
        "The Air Max 270 delivers visible cushioning under every step. With its bold design and comfortable fit, it's built for all-day wear.",
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
      cta: 'Shop Now',
      price: '$150',
    },
    {
      id: 2,
      title: 'Unleash Your Potential',
      subtitle: 'Air Jordan 1',
      description:
        'The iconic Air Jordan 1 returns with premium materials and classic colorways. A timeless design that never goes out of style.',
      image:
        'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1000&q=80',
      cta: 'Explore',
      price: '$170',
    },
    {
      id: 3,
      title: 'Run The World',
      subtitle: 'React Infinity Run',
      description:
        'Engineered for the runner who wants to go further. With responsive cushioning and a breathable upper for maximum comfort.',
      image:
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1000&q=80',
      cta: 'Discover',
      price: '$160',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="hero">
      <div className="hero-container">
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button className="nav-arrow prev" onClick={prevSlide} aria-label="Previous slide">
          <FaArrowRight />
        </button>
        <button className="nav-arrow next" onClick={nextSlide} aria-label="Next slide">
          <FaArrowRight />
        </button>

        {/* Hero Slides */}
        {heroSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            initial={{ opacity: 0, x: index > currentSlide ? 100 : -100 }}
            animate={{
              opacity: index === currentSlide ? 1 : 0,
              x: index === currentSlide ? 0 : index > currentSlide ? 100 : -100,
            }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <div className="hero-content">
              <div className="hero-text">
                <motion.h1
                  className="hero-title"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  {slide.title}
                </motion.h1>

                <motion.h2
                  className="hero-subtitle"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  {slide.subtitle}
                </motion.h2>

                <motion.p
                  className="hero-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  {slide.description}
                </motion.p>

                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <motion.button
                    className="cta-button primary"
                    whileHover={{ scale: 1.05, backgroundColor: '#ff6b35' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {slide.cta}
                    <FaArrowRight />
                  </motion.button>

                  <motion.button
                    className="cta-button secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaPlay />
                    Watch Video
                  </motion.button>
                </motion.div>

                <motion.div
                  className="hero-price"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  <span className="price-label">Starting at</span>
                  <span className="price-value">{slide.price}</span>
                </motion.div>
              </div>

              <div className="hero-image">
                <motion.img
                  src={slide.image}
                  alt={slide.subtitle}
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    y: index === currentSlide ? 0 : 50,
                  }}
                  transition={{ delay: 0.3, duration: 1 }}
                  whileHover={{
                    scale: 1.05,
                    rotate: 5,
                    transition: { duration: 0.3 },
                  }}
                />

                {/* Floating Elements */}
                <motion.div
                  className="floating-element element-1"
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <motion.div
                  className="floating-element element-2"
                  animate={{
                    y: [0, 15, 0],
                    rotate: [0, -3, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <motion.div
                  className="floating-element element-3"
                  animate={{
                    y: [0, -10, 0],
                    x: [0, 10, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
