
import React from 'react';
import { FeaturedProduct } from '../types';

interface FeaturedCardProps {
  product: FeaturedProduct;
  isLarge?: boolean;
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({ product, isLarge = false }) => {
  return (
    <div className={`${product.bgColor} rounded-2xl overflow-hidden ${isLarge ? 'col-span-1 lg:col-span-2' : 'col-span-1'}`}>
      <div className="flex flex-col md:flex-row items-center justify-between p-8 h-full">
        <div className="md:w-1/2 text-center md:text-left mb-6 md:mb-0">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-wider">{product.subtitle}</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mt-2">{product.title}</h2>
          <p className="text-gray-600 mt-3">{product.description}</p>
          <button className="mt-6 bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
            Shop Now
          </button>
        </div>
        <div className={`md:w-1/2 flex items-center justify-center ${isLarge ? 'md:pr-0' : 'md:pl-6'}`}>
          <img src={product.imageUrl} alt={product.title} className="max-h-48 md:max-h-full object-contain" />
        </div>
      </div>
    </div>
  );
};

export default FeaturedCard;
