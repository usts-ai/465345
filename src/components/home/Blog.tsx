import React from 'react';
import { motion } from 'framer-motion';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

const Blog: React.FC = () => {
  const posts: BlogPost[] = [
    {
      id: 1,
      title: "Guide d'achat : Les meilleurs véhicules d'exception en 2025",
      excerpt: "Découvrez notre sélection des véhicules les plus exclusifs et performants de cette année, avec nos conseils d'experts pour bien choisir.",
      image: "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Guide d'achat",
      date: "18 Sep 2025",
      readTime: "8 min"
    },
    {
      id: 2,
      title: "L'importation de véhicules américains en France : Procédures et réglementations",
      excerpt: "Comment naviguer dans les complexités administratives et les normes pour importer légalement un véhicule des États-Unis.",
      image: "https://images.pexels.com/photos/10894358/pexels-photo-10894358.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Conseils",
      date: "12 Sep 2025",
      readTime: "12 min"
    },
    {
      id: 3,
      title: "Les tendances du marché des hypercars en Europe",
      excerpt: "Analyse détaillée des évolutions du marché des supercars et hypercars, avec les prévisions pour les années à venir.",
      image: "https://images.pexels.com/photos/6894427/pexels-photo-6894427.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Marché",
      date: "5 Sep 2025",
      readTime: "10 min"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Notre <span className="text-amber-500">blog</span> expert
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Conseils, tendances, actualités du monde automobile de luxe et d'exception.
            Profitez de l'expertise de nos spécialistes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {posts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="bg-white rounded-xl overflow-hidden shadow-lg group"
            >
              <div className="relative overflow-hidden h-48 md:h-56">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-amber-500 text-black text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    {post.date}
                  </span>
                  <span className="mx-2">•</span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 transition-colors group-hover:text-amber-500">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {post.excerpt}
                </p>
                
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center font-medium text-amber-500 hover:text-amber-600 transition-colors"
                >
                  Lire l'article
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 border-2 border-amber-500 text-amber-500 font-bold rounded-md hover:bg-amber-500 hover:text-white transition-colors"
          >
            Tous nos articles
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Newsletter subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 md:p-12 shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center md:justify-between">
            <div className="mb-6 md:mb-0 md:mr-6 md:w-3/5">
              <h3 className="text-2xl font-bold text-white mb-3">
                Recevez nos conseils exclusifs
              </h3>
              <p className="text-gray-300">
                Abonnez-vous à notre newsletter pour recevoir nos conseils d'experts, les dernières tendances et offres exclusives.
              </p>
            </div>
            
            <div className="w-full md:w-2/5">
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-5 py-3 bg-amber-500 text-black font-medium rounded-md hover:bg-amber-600 transition-colors"
                >
                  S'abonner
                </motion.button>
              </form>
              <p className="text-xs text-gray-400 mt-3">
                Nous respectons votre vie privée. Désabonnement possible à tout moment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
