
import React from 'react';
import { Product } from '../types';
import { StarIcon } from './icons/IconComponents';

interface ProductCardProps {
  product: Product;
}

const Rating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <StarIcon key={i} filled={i < rating} className="w-4 h-4 text-yellow-400" />
      ))}
    </div>
);

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 transition-shadow hover:shadow-lg">
      <div className="relative">
        <div className="bg-gray-100 rounded-lg overflow-hidden aspect-square flex items-center justify-center">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>
        {product.discount && (
          <div className="absolute top-3 left-3 bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
            %{product.discount}
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center">
             <Rating rating={product.rating} />
             <span className="text-xs text-gray-400 ml-1.5">({product.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
        
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-orange-400 h-1.5 rounded-full" 
              style={{ width: `${product.stock}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Sold: {100 - product.stock}</span>
            <span>Stock: {product.stock}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
