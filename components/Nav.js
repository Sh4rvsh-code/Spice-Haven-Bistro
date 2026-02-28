'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(observerCallback, observerOptions);
    
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80; // Account for sticky nav height
      const elementPosition = element.offsetTop - navHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-center h-16 lg:h-20 relative">
          {/* ONYX-style Logo - Centered */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h2 className={`font-display text-xl lg:text-2xl font-light tracking-widest transition-colors duration-500 ${
              isScrolled ? 'text-black' : 'text-black'
            }`}>
              SPICE HAVEN
            </h2>
          </div>

                  {/* Glass Menu Button - Right aligned */}
                  <div className="flex items-center absolute right-0">
                    <motion.button
                      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                      className={`relative p-3 rounded-full transition-all duration-300 overflow-hidden ${
                        isScrolled 
                          ? 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                          : 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                      }`}
                      whileHover={{ 
                        scale: 1.1,
                        boxShadow: "0 0 30px rgba(245, 109, 26, 0.3)",
                        transition: { duration: 0.3 }
                      }}
                      whileTap={{ 
                        scale: 0.9,
                        transition: { duration: 0.1 }
                      }}
                      animate={{
                        boxShadow: isMobileMenuOpen 
                          ? "0 0 40px rgba(245, 109, 26, 0.5)" 
                          : "0 0 0px rgba(245, 109, 26, 0)"
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Ripple Effect Background */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-accent-500/20"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: isMobileMenuOpen ? 2 : 0, 
                          opacity: isMobileMenuOpen ? 0 : 1 
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                      
                      <div className="w-6 h-6 flex flex-col justify-center items-center relative z-10">
                        <motion.span
                          className={`block w-5 h-0.5 ${isScrolled ? 'bg-black' : 'bg-black'}`}
                          animate={{
                            rotate: isMobileMenuOpen ? 45 : 0,
                            y: isMobileMenuOpen ? 1 : -1,
                            scaleX: isMobileMenuOpen ? 1.2 : 1
                          }}
                          transition={{ 
                            duration: 0.4, 
                            ease: [0.25, 0.46, 0.45, 0.94]
                          }}
                        />
                        <motion.span
                          className={`block w-5 h-0.5 ${isScrolled ? 'bg-black' : 'bg-black'}`}
                          animate={{
                            opacity: isMobileMenuOpen ? 0 : 1,
                            scaleX: isMobileMenuOpen ? 0 : 1
                          }}
                          transition={{ 
                            duration: 0.3,
                            ease: "easeInOut"
                          }}
                        />
                        <motion.span
                          className={`block w-5 h-0.5 ${isScrolled ? 'bg-black' : 'bg-black'}`}
                          animate={{
                            rotate: isMobileMenuOpen ? -45 : 0,
                            y: isMobileMenuOpen ? -1 : 1,
                            scaleX: isMobileMenuOpen ? 1.2 : 1
                          }}
                          transition={{ 
                            duration: 0.4, 
                            ease: [0.25, 0.46, 0.45, 0.94]
                          }}
                        />
                      </div>
            </motion.button>
          </div>

        </div>
      </div>

      {/* Full-Page Navigation Menu */}
      <motion.div 
        className={`fixed inset-0 z-40 ${
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Animated Dark Backdrop */}
        <motion.div 
          className="absolute inset-0 bg-black/90 backdrop-blur-lg"
          onClick={() => setIsMobileMenuOpen(false)}
          initial={{ 
            opacity: 0,
            backdropFilter: "blur(0px)"
          }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0,
            backdropFilter: isMobileMenuOpen ? "blur(20px)" : "blur(0px)"
          }}
          transition={{ 
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        />
        
        {/* Animated Background Pattern */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `
              radial-gradient(circle at 20% 20%, rgba(245, 109, 26, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 40% 60%, rgba(245, 109, 26, 0.2) 0%, transparent 50%)
            `
          }}
          initial={{ 
            opacity: 0,
            scale: 0.8
          }}
          animate={{ 
            opacity: isMobileMenuOpen ? 0.1 : 0,
            scale: isMobileMenuOpen ? 1 : 0.8
          }}
          transition={{ 
            duration: 1.2,
            delay: 0.2,
            ease: "easeOut"
          }}
        />
        
        {/* Full-Page Menu Content */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          initial={{ 
            opacity: 0, 
            y: 100,
            scale: 0.9
          }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0, 
            y: isMobileMenuOpen ? 0 : 100,
            scale: isMobileMenuOpen ? 1 : 0.9
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          <div className="max-w-4xl w-full px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Main Navigation */}
              <div className="space-y-8">
                <h3 className="text-white/60 text-sm font-light tracking-widest uppercase mb-8">
                  Navigation
                </h3>
                
                <div className="flex flex-wrap gap-8">
                  {navItems.map((item, index) => {
                    const sectionId = item.href.replace('#', '');
                    const isActive = activeSection === sectionId;
                    
                    return (
                      <motion.button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className={`group relative transition-all duration-300 ${
                          isActive ? 'text-accent-400' : 'text-white hover:text-accent-400'
                        }`}
                        initial={{ 
                          opacity: 0, 
                          x: -50,
                          y: 20,
                          scale: 0.8
                        }}
                        animate={{ 
                          opacity: 1, 
                          x: 0,
                          y: 0,
                          scale: 1
                        }}
                        transition={{ 
                          duration: 0.6, 
                          delay: 0.5 + (index * 0.15),
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        whileHover={{ 
                          x: 10,
                          scale: 1.05,
                          transition: { duration: 0.2 }
                        }}
                        whileTap={{ 
                          scale: 0.95,
                          transition: { duration: 0.1 }
                        }}
                      >
                        <span className="text-2xl lg:text-3xl font-light tracking-wide">
                          {item.name}
                        </span>
                        
                        {/* Hover underline effect */}
                        <motion.div
                          className="absolute bottom-0 left-0 h-px bg-accent-400"
                          initial={{ width: 0 }}
                          whileHover={{ width: '100%' }}
                          transition={{ duration: 0.3 }}
                        />
                        
                        {/* Active underline */}
                        {isActive && (
                          <motion.div
                            className="absolute bottom-0 left-0 h-px bg-accent-400"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              
              {/* Secondary Menu & Social */}
              <div className="space-y-8">
                <h3 className="text-white/60 text-sm font-light tracking-widest uppercase mb-8">
                  Connect
                </h3>
                
                <div className="space-y-6">
                  {/* Reservation Button */}
                  <motion.button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      // Add your booking modal logic here
                    }}
                    className="group relative text-left transition-all duration-300 text-white hover:text-accent-400"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    whileHover={{ x: 10 }}
                  >
                    <span className="text-2xl lg:text-3xl font-light tracking-wide">
                      Reservation
                    </span>
                    <motion.div
                      className="absolute bottom-0 left-0 h-px bg-accent-400"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                  
                  {/* Social Links */}
                  <div className="space-y-4 pt-8">
                    <h4 className="text-white/60 text-sm font-light tracking-widest uppercase">
                      Follow Us
                    </h4>
                    <div className="space-y-3">
                      {['Instagram', 'Facebook', 'TikTok'].map((social, index) => (
                        <motion.a
                          key={social}
                          href="#"
                          className="block text-white/80 hover:text-accent-400 text-lg font-light tracking-wide transition-colors duration-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.8 + (index * 0.1) }}
                          whileHover={{ x: 5 }}
                        >
                          {social}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Close Button */}
        <motion.button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-8 right-8 text-white hover:text-accent-400 transition-colors duration-300"
          initial={{ 
            opacity: 0, 
            scale: 0.5,
            rotate: -180
          }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotate: 0
          }}
          transition={{ 
            duration: 0.6, 
            delay: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          whileHover={{ 
            scale: 1.2,
            rotate: 90,
            transition: { duration: 0.3 }
          }}
          whileTap={{ 
            scale: 0.8,
            transition: { duration: 0.1 }
          }}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>
      </motion.div>
    </nav>
  );
};

export default Nav;
