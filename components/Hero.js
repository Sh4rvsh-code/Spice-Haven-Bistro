'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from './AnimatedText';
import Aurora from './Aurora';
import TextPressure from './TextPressure';

const Hero = ({ onReserveClick }) => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Advanced Aurora Background */}
      <Aurora
        colorStops={["#f97316", "#fbbf24", "#f87171"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      />
      
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/50 z-10"></div>

      {/* Enhanced Content with Better Animations */}
      <motion.div 
        className="relative z-20 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        {/* ONYX-style Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.5, 
            delay: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="mb-8"
        >
          <div style={{ height: '200px', width: '100%', position: 'relative' }}>
            <TextPressure
              text="SPICE HAVEN"
              width={true}
              weight={true}
              italic={false}
              alpha={false}
              flex={true}
              stroke={false}
              textColor="#ffffff"
              minFontSize={48}
              className="font-display"
            />
          </div>
          <div className="flex items-center justify-center mt-2">
            <div className="w-16 h-px bg-accent-400"></div>
            <span className="mx-4 text-accent-400 font-light text-sm tracking-widest uppercase">BISTRO</span>
            <div className="w-16 h-px bg-accent-400"></div>
          </div>
        </motion.div>

        {/* Catchy Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.0, 
            delay: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-2xl sm:text-3xl md:text-4xl font-light text-white/90 leading-relaxed">
            Where Every Bite Tells a Story
          </p>
        </motion.div>


        {/* Simplified Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Sticky Bottom Action Buttons */}
      <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center">
        <motion.div 
          className="flex items-center bg-white/5 backdrop-blur-sm rounded-full p-1 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 1.8,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
        >
          {/* Reserve a Table Button */}
          <motion.button
            onClick={onReserveClick}
            className="group relative px-8 py-4 border border-black/20 text-white font-light tracking-wider uppercase text-sm hover:border-black/40 hover:text-black transition-all duration-500 shadow-lg bg-black/80 backdrop-blur-sm rounded-l-full"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Reserve
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-l-full"></div>
          </motion.button>

          {/* Menu Button */}
          <motion.button
            onClick={() => {
              const menuSection = document.getElementById('menu');
              if (menuSection) {
                const navHeight = 80;
                const elementPosition = menuSection.offsetTop - navHeight;
                window.scrollTo({ top: elementPosition, behavior: 'smooth' });
              }
            }}
            className="group relative px-8 py-4 bg-accent-500 text-white font-light tracking-wider uppercase text-sm hover:bg-accent-600 transition-all duration-500 shadow-lg backdrop-blur-sm border border-accent-400/20 rounded-r-full"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(245, 109, 26, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Menu
            </span>
            <div className="absolute inset-0 bg-accent-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-r-full"></div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
