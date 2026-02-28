'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import menuData from '../data/menu.json';
import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const categories = menuData.categories.map(cat => ({ id: cat.id, name: cat.name }));

  // Menu section images
  const menuImages = [
    {
      id: 'appetizers',
      src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Appetizers'
    },
    {
      id: 'mains',
      src: 'https://images.unsplash.com/photo-1563379091339-03246963d96a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Main Courses'
    },
    {
      id: 'desserts',
      src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Desserts'
    },
    {
      id: 'beverages',
      src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Beverages'
    }
  ];

  // Update image based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      const sectionCount = categories.length;
      // More responsive calculation for better scroll experience
      const sectionIndex = Math.floor(latest * sectionCount * 1.2);
      const clampedIndex = Math.min(Math.max(sectionIndex, 0), sectionCount - 1);
      
      setCurrentImageIndex(clampedIndex);
      
      // Also update active category based on scroll
      setActiveCategory(categories[clampedIndex]?.id || 'appetizers');
    });

    return () => unsubscribe();
  }, [scrollYProgress, categories]);

  const getFilteredItems = () => {
    // Filter by category only
    const category = menuData.categories.find(cat => cat.id === activeCategory);
    return category ? category.items.map(item => ({
      ...item,
      categoryName: category.name
    })) : [];
  };

  const filteredItems = getFilteredItems();

  return (
            <section id="menu" className="relative bg-white">
              {/* Section Header */}
              <div className="container-custom pt-8 pb-16">
        <AnimatedSection className="text-center" delay={0.2}>
          <motion.h2 
            className="font-display text-5xl lg:text-6xl font-light text-primary-800 mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Our Menu
          </motion.h2>
          <motion.p 
            className="text-lg text-primary-600 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Discover our carefully crafted dishes as you scroll through each category
          </motion.p>
        </AnimatedSection>
      </div>

      {/* Sticky Scroll Container - This creates the scroll height */}
      <div ref={containerRef} className="relative" style={{ height: `${categories.length * 100}vh` }}>
        {/* Sticky Content */}
        <div className="sticky top-0 h-screen flex">
          {/* Left Side - Menu Content */}
          <div className="w-1/2 px-8 lg:px-16 flex flex-col justify-center">
            <div className="max-w-lg">
              {/* Category Heading */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-display text-4xl lg:text-5xl font-light text-primary-800 mb-4">
                  {categories[currentImageIndex]?.name || 'Menu'}
                </h2>
                <div className="w-20 h-px bg-primary-600"></div>
              </motion.div>

              {/* Menu Items for Current Category - All items visible within sticky container */}
              <div className="max-h-[60vh] overflow-y-auto space-y-6 pr-4">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="group border-b border-gray-200 pb-6 last:border-b-0"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 pr-6">
                        <div className="flex items-center gap-4 mb-3">
                          <h3 className="font-display text-xl font-light text-primary-800 group-hover:text-accent-600 transition-colors duration-300">
                            {item.name}
                          </h3>
                          <span className={`px-3 py-1 text-xs font-light tracking-wider uppercase ${
                            item.dietary === 'veg' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {item.dietary === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                          </span>
                        </div>
                        
                        <p className="text-primary-600 font-light leading-relaxed mb-3">
                          {item.description}
                        </p>
                        
                        <div className="flex items-center space-x-2 text-sm text-primary-500">
                          <div className="flex text-accent-400">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                              </svg>
                            ))}
                          </div>
                          <span className="font-light">({item.rating})</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-display text-2xl font-light text-primary-800">
                          ₹{item.price}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Sticky Image */}
          <div className="w-1/2 relative">
            <div className="h-full">
              {menuImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: currentImageIndex === index ? 1 : 0,
                    scale: currentImageIndex === index ? 1 : 0.95
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <div className="relative w-full h-full">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    
                    {/* Category Title Overlay */}
                    <div className="absolute bottom-8 left-8 right-8">
                      <motion.h3
                        className="font-display text-3xl lg:text-4xl font-light text-white mb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: currentImageIndex === index ? 1 : 0,
                          y: currentImageIndex === index ? 0 : 20
                        }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        {categories[index]?.name}
                      </motion.h3>
                      <motion.p
                        className="text-white/80 font-light"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                          opacity: currentImageIndex === index ? 1 : 0,
                          y: currentImageIndex === index ? 0 : 20
                        }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        {filteredItems.length} items available
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="container-custom py-20">
        <AnimatedSection className="text-center" delay={1.0}>
          <motion.div 
            className="bg-primary-600 rounded-2xl p-8 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <AnimatedText 
              text="Ready to Experience Our Flavors?"
              className="text-2xl lg:text-3xl font-bold mb-4"
              delay={1.4}
              stagger={0.05}
            />
            <motion.p 
              className="text-lg mb-6 opacity-90"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.8 }}
            >
              Book a table and let us serve you an unforgettable dining experience
            </motion.p>
            <motion.button 
              className="btn-secondary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 2.0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Make a Reservation
            </motion.button>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Menu;
