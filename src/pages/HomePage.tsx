import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import ServiceCard from '../components/ServiceCard';

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 1, name: 'Bricolage', icon: '🔨', color: 'from-orange-500 to-red-500' },
    { id: 2, name: 'Jardinage', icon: '🌱', color: 'from-green-500 to-emerald-500' },
    { id: 3, name: 'Ménage', icon: '🧹', color: 'from-blue-500 to-cyan-500' },
    { id: 4, name: 'Cours', icon: '📚', color: 'from-purple-500 to-pink-500' },
    { id: 5, name: 'Transport', icon: '🚗', color: 'from-indigo-500 to-blue-500' },
    { id: 6, name: 'Informatique', icon: '💻', color: 'from-teal-500 to-green-500' },
    { id: 7, name: 'Cuisine', icon: '👨‍🍳', color: 'from-yellow-500 to-orange-500' },
    { id: 8, name: 'Autre', icon: '✨', color: 'from-gray-500 to-slate-500' },
  ];

  const services = [
    {
      id: 1,
      title: 'Réparation de vélo',
      provider: 'Jean D.',
      price: 25,
      rating: 4.8,
      reviews: 42,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      category: 'Bricolage',
    },
    {
      id: 2,
      title: 'Cours de mathématiques',
      provider: 'Marie L.',
      price: 20,
      rating: 4.9,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=300&fit=crop',
      category: 'Cours',
    },
    {
      id: 3,
      title: 'Ménage complet',
      provider: 'Sophie M.',
      price: 35,
      rating: 4.7,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      category: 'Ménage',
    },
    {
      id: 4,
      title: 'Tonte de pelouse',
      provider: 'Pierre B.',
      price: 30,
      rating: 4.6,
      reviews: 34,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
      category: 'Jardinage',
    },
    {
      id: 5,
      title: 'Cours de cuisine italienne',
      provider: 'Luca R.',
      price: 45,
      rating: 5.0,
      reviews: 28,
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop',
      category: 'Cuisine',
    },
    {
      id: 6,
      title: 'Dépannage informatique',
      provider: 'Alex T.',
      price: 40,
      rating: 4.8,
      reviews: 56,
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop',
      category: 'Informatique',
    },
  ];

  const filteredServices = selectedCategory
    ? services.filter((s) => s.category === selectedCategory)
    : services;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-8 pb-6"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3 text-center">
            Trouvez des services
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              à prix réduits
            </span>
          </h1>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Rejoignez une communauté d'entraide où chacun peut proposer ou demander des services
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <SearchBar />
        </motion.div>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Catégories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CategoryCard
                  category={category}
                  isSelected={selectedCategory === category.name}
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === category.name ? null : category.name
                    )
                  }
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory ? `Services - ${selectedCategory}` : 'Services populaires'}
            </h2>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Voir tout
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 sm:p-12 text-white"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Rejoignez la communauté Lillo
            </h2>
            <p className="text-lg sm:text-xl mb-8 opacity-90">
              Proposez vos services ou trouvez l'aide dont vous avez besoin. Ensemble, créons une
              communauté solidaire et bienveillante.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Commencer maintenant
            </motion.button>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
