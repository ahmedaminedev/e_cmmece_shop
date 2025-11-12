
import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { lastOrders } from '../data/mockData';
import { LastOrder } from '../types';
import {
  ExploreIcon, PopularIcon, CategoryIcon, WishlistIcon, OrderHistoryIcon,
  MessagesIcon, SettingsIcon, SupportIcon, LogoutIcon, ShopIcon
} from './icons/IconComponents';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-colors duration-200 text-left ${
      active
        ? 'bg-black text-white'
        : 'text-gray-600 hover:bg-gray-100'
    }`}
  >
    {icon}
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const LastOrderView: React.FC<{ order: LastOrder }> = ({ order }) => (
  <div className="flex items-center space-x-2">
    <img src={order.imageUrl} alt={order.productName} className="w-8 h-8 rounded-md object-cover flex-shrink-0" />
    <div className="flex-grow">
      <p className="font-medium text-sm text-gray-800 leading-tight">{order.productName}</p>
    </div>
    <a href="#" className="text-xs text-gray-500 hover:underline flex-shrink-0">View order</a>
  </div>
);

const ShopSidebar: React.FC = () => {
    const { logout } = useAppContext();
    const [activeItem, setActiveItem] = useState('Explore New');

    const mainNavLinks = [
        { id: 'Explore New', label: 'Explore New', icon: <ExploreIcon /> },
        { id: 'Popular Products', label: 'Popular Products', icon: <PopularIcon /> },
        { id: 'Category', label: 'Category', icon: <CategoryIcon /> },
        { id: 'Wishlist', label: 'Wishlist', icon: <WishlistIcon /> },
    ];
    
    const quickActionLinks = [
        { id: 'Order History', label: 'Order History', icon: <OrderHistoryIcon /> },
        { id: 'Messages', label: 'Messages', icon: <MessagesIcon /> },
        { id: 'Settings', label: 'Settings', icon: <SettingsIcon /> },
        { id: 'Support', label: 'Support', icon: <SupportIcon /> },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 p-6 flex-shrink-0 h-screen sticky top-0 flex flex-col">
            <div className="flex items-center space-x-3 mb-8">
                <ShopIcon className="h-8 w-8 text-black" />
                <h1 className="text-2xl font-bold text-gray-800">Shop</h1>
            </div>

            <nav className="flex-grow">
                <div className="space-y-1.5">
                    {mainNavLinks.map((link) => (
                        <NavItem 
                            key={link.id}
                            icon={link.icon} 
                            label={link.label} 
                            active={activeItem === link.id}
                            onClick={() => setActiveItem(link.id)}
                        />
                    ))}
                </div>
                
                <h2 className="mt-6 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick Action</h2>
                <div className="space-y-1.5">
                    {quickActionLinks.map((link) => (
                        <NavItem 
                            key={link.id}
                            icon={link.icon} 
                            label={link.label} 
                            active={activeItem === link.id}
                            onClick={() => setActiveItem(link.id)}
                        />
                    ))}
                </div>
            </nav>

            <div className="flex-shrink-0">
                <hr className="my-4 border-gray-200" />
                <h2 className="mb-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Last Orders</h2>
                <div className="space-y-3 px-2">
                    {lastOrders.map(order => <LastOrderView key={order.id} order={order} />)}
                </div>
                <button 
                    onClick={logout}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors mt-6"
                >
                    <LogoutIcon />
                    <span className="font-medium text-sm">Log Out</span>
                </button>
            </div>
        </aside>
    );
};

export default ShopSidebar;
