import React from 'react';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  category: {
    id: number;
    name: string;
    icon: string;
    color: string;
  };
  isSelected: boolean;
  onClick: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, isSelected, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden rounded-2xl p-4 sm:p-6 text-left transition-all ${
        isSelected
          ? 'ring-4 ring-blue-500 ring-offset-2 shadow-xl'
          : 'shadow-lg hover:shadow-xl'
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90`} />
      <div className="relative z-10">
        <div className="text-4xl sm:text-5xl mb-3">{category.icon}</div>
        <h3 className="text-white font-bold text-sm sm:text-base">{category.name}</h3>
      </div>
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center"
        >
          <span className="text-blue-600 text-sm">✓</span>
        </motion.div>
      )}
    </motion.button>
  );
};

export default CategoryCard;
