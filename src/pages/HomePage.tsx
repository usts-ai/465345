import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import FeaturedCars from '../components/home/FeaturedCars';
import Services from '../components/home/Services';
import Testimonials from '../components/home/Testimonials';
import Blog from '../components/home/Blog';
import ContactSection from '../components/home/ContactSection';

const HomePage: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ opacity: 1 });
  }, [controls]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={controls}
        transition={{ duration: 0.5 }}
        className="overflow-x-hidden"
      >
        <Hero />
        <FeaturedCars />
        <Services />
        <Testimonials />
        <Blog />
        <ContactSection />
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
