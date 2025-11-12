
import React, { useRef } from 'react';
import { Product } from '../types';

interface ShopProductCardProps {
  product: Product;
}

const ShopProductCard: React.FC<ShopProductCardProps> = ({ product }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty('--x', `${x}px`);
      cardRef.current.style.setProperty('--y', `${y}px`);
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="bg-gray-100 rounded-2xl p-6 flex flex-col justify-between glare-hover cursor-pointer group"
    >
      <div className="text-left">
        <h3 className="text-lg font-bold text-gray-800 truncate">{product.name}</h3>
        <p className="text-md text-gray-700 mt-1">${product.price.toFixed(2)}</p>
      </div>
      <div className="mt-4 flex-grow flex items-end justify-center">
        <img src={product.imageUrl} alt={product.name} className="max-h-40 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
      </div>
    </div>
  );
};

export default ShopProductCard;