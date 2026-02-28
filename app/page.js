'use client';

import { useState, lazy, Suspense } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Menu from '../components/Menu';
import Footer from '../components/Footer';
import StructuredData from '../components/StructuredData';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedText from '../components/AnimatedText';
import ScrollReveal from '../components/ScrollReveal';

// Lazy load heavy components
const BookingModal = lazy(() => import('../components/BookingModal'));

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);

  return (
    <>
      <Head>
        <title>Spice Haven Bistro - Authentic Flavors from Around the World</title>
        <meta name="description" content="Experience authentic flavors from around the world at Spice Haven Bistro. We serve delicious Indian and international cuisine in a warm, welcoming atmosphere." />
        <meta name="keywords" content="restaurant, Indian food, authentic cuisine, fine dining, reservations, Spice Haven Bistro" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://spicehavenbistro.com/" />
        <meta property="og:title" content="Spice Haven Bistro - Authentic Flavors from Around the World" />
        <meta property="og:description" content="Experience authentic flavors from around the world at Spice Haven Bistro. We serve delicious Indian and international cuisine in a warm, welcoming atmosphere." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://spicehavenbistro.com/" />
        <meta property="twitter:title" content="Spice Haven Bistro - Authentic Flavors from Around the World" />
        <meta property="twitter:description" content="Experience authentic flavors from around the world at Spice Haven Bistro. We serve delicious Indian and international cuisine in a warm, welcoming atmosphere." />
        <meta property="twitter:image" content="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />
      </Head>

      {/* Structured Data */}
      <StructuredData />

      {/* Navigation */}
      <Nav />

      {/* Hero Section */}
      <section id="home">
        <Hero onReserveClick={openBookingModal} />
      </section>

      {/* Overlapping Image Card Section */}
      <section className="relative -mt-32 mb-2 z-10">
        <div className="container-custom">
          <motion.div 
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            {/* Rectangular Card with Image */}
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <motion.div 
                className="relative aspect-[16/10] w-full"
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                  alt="Chef preparing authentic dishes"
                  fill
                  className="object-cover"
                  quality={90}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                {/* Floating Content Overlay */}
                <motion.div 
                  className="absolute bottom-8 left-8 right-8"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                    <h3 className="font-display text-2xl lg:text-3xl font-light text-primary-800 mb-2">
                      Authentic Flavors
                    </h3>
                    <p className="text-primary-600 font-light">
                      Experience the artistry of our culinary team
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Card Border Animation */}
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-primary-200 opacity-0"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />
          </motion.div>
        </div>
      </section>

      {/* About Content Section with Container Scroll Animation */}
      <section id="about" className="relative bg-white">
        {/* Container Scroll Animation */}
        <div className="relative" style={{ height: '80vh' }}>
          <div className="sticky top-0 h-screen flex items-center pt-2 pb-16">
            <div className="container-custom w-full">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <h2 className="font-display text-6xl lg:text-8xl font-light text-primary-800 mb-12 leading-tight">
                    Unique in Paris
                  </h2>
                </motion.div>

                <motion.div
                  className="max-w-4xl mx-auto"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div className="text-center">
                    <motion.p 
                      className="text-xl text-primary-600 mb-8 leading-relaxed font-light"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    >
                      Our establishment welcomes you in a chic and warm setting, where every detail has been designed for your comfort. Whether for a business lunch, romantic dinner, or evening with friends, the brasserie offers an ideal setting to savor privileged moments.
                    </motion.p>
                    <motion.p 
                      className="text-lg text-primary-500 mb-12 leading-relaxed font-light"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                    >
                      At the helm of this prestigious Parisian brasserie is a talented brigade. Their passion for quality ingredients and dedication to excellence is reflected in every bite.
                    </motion.p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex justify-center mt-8"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  <motion.button 
                    onClick={openBookingModal}
                    className="px-12 py-4 border-2 border-primary-800 text-primary-800 font-light tracking-wider uppercase text-sm hover:bg-primary-800 hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Reserve a Table
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section with GSAP Scroll Reveal */}
      <section className="relative bg-gray-50 py-12">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center">
            <ScrollReveal
              text="At Spice Haven Bistro, dining is not an act it's an experience. A celebration of spices, flavors, and the joy of being together. Our chefs bring passion to the fire, balancing bold recipes with gentle touches, letting every spice find its voice on the plate. Our kitchen is honest, open, and guided by the belief that food connects people before words ever do."
              start="top bottom"
              end="bottom top"
              scrub={true}
              enableBlur={true}
              className=""
            />
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <Menu />

      {/* ONYX-style Reservations Section */}
      <section id="reservations" className="section-padding bg-primary-800 pt-24">
        <div className="container-custom text-center">
          <AnimatedSection delay={0.2}>
            <motion.h2 
              className="font-display text-5xl lg:text-6xl font-light text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to Dine With Us?
            </motion.h2>
            <motion.p 
              className="text-lg text-white/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Discover an exceptional culinary experience where tradition and innovation meet in the luxurious setting of our Parisian brasserie
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <motion.button 
                onClick={openBookingModal}
                className="px-8 py-4 border border-white/30 text-white font-light tracking-wider uppercase text-sm hover:border-accent-400 hover:text-accent-400 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Reserve a Table
              </motion.button>
              <motion.a 
                href="tel:+15551237423"
                className="px-8 py-4 bg-accent-500 text-white font-light tracking-wider uppercase text-sm hover:bg-accent-600 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Call (555) 123-SPICE
              </motion.a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <Suspense fallback={<div>Loading...</div>}>
        <BookingModal 
          isOpen={isBookingModalOpen} 
          onClose={closeBookingModal} 
        />
      </Suspense>
    </>
  );
}
