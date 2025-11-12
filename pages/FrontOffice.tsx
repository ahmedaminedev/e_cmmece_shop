
import React from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import { products } from '../data/mockData';
import ShopProductCard from '../components/ShopProductCard';

const FrontOffice: React.FC = () => {
  const caroleSofa = products.find(p => p.name === 'Carole Sofa');
  const ceramicVase = products.find(p => p.name === 'Ceramic Vase');
  const barStool = products.find(p => p.name === 'Angel Bar Stool');
  const iphone = products.find(p => p.name === 'I Phone 15 Pro Max');
  const samsung = products.find(p => p.name === 'Samsung s24 ultra');
  const airpods = products.find(p => p.name === 'AirPods Max');
  const pinkSofa = products.find(p => p.name === 'Velvet Dreams Sofa');
  const orangeSofa = products.find(p => p.name === 'Sunset Lounge Sofa');

  const cardHeight = 'h-64'; // 16rem or 256px

  return (
    <Layout>
      <div className="w-full bg-white fade-in">
        <Header view="shop" />
        <main className="p-4 sm:p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Discover Products</h1>
                <div className="flex items-center space-x-2">
                    <button className="px-4 py-1.5 text-sm font-semibold text-white bg-black rounded-lg">Special Price</button>
                    <button className="px-4 py-1.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg">New Product</button>
                </div>
            </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Left Column */}
            <div className="lg:col-span-2 flex flex-col gap-6">
                {/* 50% OFF Banner */}
                <div className={`bg-[#FBE9F0] rounded-2xl relative flex items-center justify-center text-center overflow-hidden ${cardHeight}`}>
                  {pinkSofa && <img 
                    src={pinkSofa.imageUrl} 
                    alt={pinkSofa.name}
                    className="absolute -left-24 -bottom-4 h-[125%] w-auto object-contain max-w-none transform -scale-x-100"
                  />}
                  {orangeSofa && <img 
                    src={orangeSofa.imageUrl} 
                    alt={orangeSofa.name}
                    className="absolute -right-24 -bottom-4 h-[125%] w-auto object-contain max-w-none"
                  />}
                  <div className="relative z-10">
                    <p className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Get UPTO</p>
                    <h3 className="text-5xl font-bold text-gray-800 my-1">50% OFF</h3>
                    <button className="mt-4 bg-white text-black font-semibold px-6 py-2.5 rounded-lg shadow-md hover:bg-gray-100 transition-colors text-sm">
                      Shop Now
                    </button>
                  </div>
                </div>

                {/* Carole Sofa Banner */}
                {caroleSofa && (
                  <div className={`bg-[#EFF8E2] rounded-2xl flex items-center justify-start overflow-hidden relative group ${cardHeight} p-8`}>
                    <div className="z-10 w-1/2">
                      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl inline-block">
                        <h4 className="text-2xl font-bold text-gray-800">{caroleSofa.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{caroleSofa.description}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-2">${caroleSofa.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <img 
                      src={caroleSofa.imageUrl} 
                      alt={caroleSofa.name} 
                      className="absolute -right-12 -bottom-4 h-[120%] w-auto max-w-[65%] object-contain transition-transform duration-300 group-hover:scale-105" 
                    />
                  </div>
                )}
            </div>
            
            {/* Right Column */}
            <div className="lg:col-span-1 flex flex-col gap-6">
                {/* Ceramic Vase Card */}
                {ceramicVase && (
                    <div className={`bg-gray-100 rounded-2xl p-6 relative group overflow-hidden ${cardHeight}`}>
                        <div className="relative z-10 w-2/3">
                            <h4 className="text-xl font-bold text-gray-800">{ceramicVase.name}</h4>
                            <p className="text-lg text-gray-700 mt-1">${ceramicVase.price.toFixed(2)}</p>
                        </div>
                        <img src={ceramicVase.imageUrl} alt={ceramicVase.name} className="absolute -bottom-6 -right-10 w-4/5 h-auto object-contain transition-transform duration-300 group-hover:scale-110" />
                    </div>
                )}
                
                {/* Angel Bar Stool Card */}
                {barStool && (
                    <div className={`bg-gray-100 rounded-2xl p-6 relative group overflow-hidden ${cardHeight}`}>
                         <div className="relative z-10 w-2/3">
                            <h4 className="text-xl font-bold text-gray-800">{barStool.name}</h4>
                            <p className="text-lg text-gray-700 mt-1">${barStool.price.toFixed(2)}</p>
                        </div>
                        <img src={barStool.imageUrl} alt={barStool.name} className="absolute -bottom-6 -right-10 w-4/5 h-auto object-contain transition-transform duration-300 group-hover:scale-110" />
                    </div>
                )}
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Phone & Accessories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {iphone && <ShopProductCard product={iphone} />}
              {samsung && <ShopProductCard product={samsung} />}
              {airpods && (
                <div className="sm:col-span-2 lg:col-span-2 bg-gray-100 rounded-2xl p-6 flex items-center justify-between glare-hover cursor-pointer group relative overflow-hidden">
                    <div className='z-10'>
                        <h3 className="text-2xl font-bold text-gray-800">{airpods.name}</h3>
                        <p className="text-xl text-gray-800 mt-1">${airpods.price.toFixed(2)}</p>
                    </div>
                    <img src={airpods.imageUrl} alt={airpods.name} className="w-1/2 object-contain transition-transform duration-300 group-hover:scale-105" />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default FrontOffice;
