import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  const heroVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.6, 0.05, -0.01, 0.9] }
    }
  };

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Arrière-plan vidéo ou image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="https://images.pexels.com/photos/3778769/pexels-photo-3778769.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1" 
          alt="Luxury car" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Contenu */}
      <motion.div 
        initial="hidden"
        animate={controls}
        variants={heroVariants}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-white pt-16 md:pt-0"
      >
        <div className="max-w-3xl">
          <motion.span 
            variants={itemVariants}
            className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-amber-500 text-black rounded-md mb-4"
          >
            Expert en recherche automobile
          </motion.span>
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          >
            Votre chasseur automobile <br className="hidden md:block" />
            <span className="text-amber-500">d'exception</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl"
          >
            Nous trouvons pour vous le véhicule de vos rêves, dans les meilleures conditions. Service sur-mesure, expertise et accompagnement personnalisé.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05, backgroundColor: '#e69500' }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 text-black font-bold rounded-md hover:bg-amber-600 transition-colors text-center"
            >
              Trouver mon véhicule
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </motion.a>
            
            <motion.a 
              href="#vehicles"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-bold rounded-md hover:border-amber-500 hover:text-amber-500 transition-colors text-center"
            >
              Voir nos dernières trouvailles
            </motion.a>
          </motion.div>

          {/* Statistiques */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 mt-12"
          >
            {[
              { number: '500+', text: 'véhicules livrés' },
              { number: '95%', text: 'clients satisfaits' },
              { number: '15 ans', text: 'd\'expertise' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-amber-500">{stat.number}</div>
                <div className="text-sm opacity-80">{stat.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <span className="text-white text-sm mb-2">Découvrir</span>
          <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
