import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Car {
  id: number;
  name: string;
  price: string;
  year: number;
  mileage: string;
  transmission: string;
  fuel: string;
  power: string;
  image: string;
  category: string;
}

const FeaturedCars: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const cars: Car[] = [
    {
      id: 1,
      name: "Mercedes-AMG GT Coupé",
      price: "164 900 €",
      year: 2022,
      mileage: "12 500 km",
      transmission: "Automatique",
      fuel: "Essence",
      power: "530 ch",
      image: "https://images.pexels.com/photos/7591289/pexels-photo-7591289.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "sport"
    },
    {
      id: 2,
      name: "Audi RS6 Avant",
      price: "139 800 €",
      year: 2021,
      mileage: "24 000 km",
      transmission: "Automatique",
      fuel: "Essence",
      power: "600 ch",
      image: "https://images.pexels.com/photos/12066803/pexels-photo-12066803.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "break"
    },
    {
      id: 3,
      name: "Range Rover Sport SVR",
      price: "122 500 €",
      year: 2021,
      mileage: "18 300 km",
      transmission: "Automatique",
      fuel: "Essence",
      power: "575 ch",
      image: "https://images.pexels.com/photos/116079/pexels-photo-116079.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "suv"
    },
    {
      id: 4,
      name: "Porsche 911 Carrera 4S",
      price: "176 300 €",
      year: 2022,
      mileage: "9 100 km",
      transmission: "PDK",
      fuel: "Essence",
      power: "450 ch",
      image: "https://images.pexels.com/photos/3954429/pexels-photo-3954429.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "sport"
    },
    {
      id: 5,
      name: "Ferrari Roma",
      price: "245 000 €",
      year: 2022,
      mileage: "6 200 km",
      transmission: "Automatique",
      fuel: "Essence",
      power: "620 ch",
      image: "https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "sport"
    },
    {
      id: 6,
      name: "Bentley Bentayga V8",
      price: "209 800 €",
      year: 2021,
      mileage: "15 700 km",
      transmission: "Automatique",
      fuel: "Essence",
      power: "550 ch",
      image: "https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "suv"
    }
  ];
  
  const filters = [
    { id: 'all', name: 'Tous' },
    { id: 'sport', name: 'Sport' },
    { id: 'suv', name: 'SUV' },
    { id: 'break', name: 'Break' }
  ];
  
  const filteredCars = activeFilter === 'all' 
    ? cars 
    : cars.filter(car => car.category === activeFilter);
    
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };
  
  return (
    <section id="vehicles" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos dernières <span className="text-amber-500">découvertes</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Découvrez une sélection de véhicules d'exception que nous avons récemment trouvés pour nos clients.
            Chaque véhicule est minutieusement inspecté et sélectionné selon nos critères d'excellence.
          </p>
        </motion.div>
        
        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap"
        >
          {filters.map(filter => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full text-sm md:text-base font-medium transition-all mb-2 ${
                activeFilter === filter.id 
                  ? 'bg-amber-500 text-white shadow-lg' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </motion.button>
          ))}
        </motion.div>
        
        {/* Grille de voitures */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredCars.map(car => (
            <motion.div
              key={car.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group"
            >
              <div className="relative overflow-hidden h-56 md:h-64">
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-amber-500 text-black font-bold py-1 px-3 rounded-full text-sm">
                  {car.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-2">{car.name}</h3>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-5">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"></path>
                    </svg>
                    <span className="text-sm">{car.year}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                    </svg>
                    <span className="text-sm">{car.mileage}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
                    </svg>
                    <span className="text-sm">{car.power}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    <span className="text-sm">{car.transmission}</span>
                  </div>
                </div>
                
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-block w-full py-3 px-6 text-center bg-black text-white font-medium rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Détails du véhicule
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: '#e69500' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-8 py-3 bg-amber-500 text-black font-bold rounded-md hover:bg-amber-600 transition-colors"
          >
            Demander une recherche personnalisée
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCars;
