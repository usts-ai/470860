import React from 'react';
import { motion } from 'framer-motion';

interface Service {
  id: number;
  title: string;
  provider: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
}

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-bold text-gray-900">{service.price}€</span>
        </div>
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm text-white font-medium">{service.category}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{service.title}</h3>
        <p className="text-gray-600 mb-4">Par {service.provider}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              <span className="text-yellow-400 text-lg">⭐</span>
              <span className="text-gray-900 font-bold ml-1">{service.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({service.reviews})</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition-shadow"
          >
            Voir plus
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
