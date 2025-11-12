
import React from 'react';
import { lastOrders } from '../data/mockData';
import { LastOrder, DashboardPage } from '../types';
import {
  ExploreIcon, CategoryIcon, OrderHistoryIcon,
  MessagesIcon, SettingsIcon, SupportIcon,
  LogoutIcon, ShopIcon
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
    <span className="font-medium">{label}</span>
  </button>
);

interface LastOrderProps {
  order: LastOrder;
}

const LastOrderView: React.FC<LastOrderProps> = ({ order }) => (
  <div className="flex items-center space-x-3">
    <img src={order.imageUrl} alt={order.productName} className="w-10 h-10 rounded-md object-cover" />
    <div>
      <p className="font-medium text-sm text-gray-800">{order.productName}</p>
      <a href="#" className="text-xs text-gray-500 hover:underline">View order</a>
    </div>
  </div>
);

interface SidebarProps {
    activePage: DashboardPage;
    setPage: (page: DashboardPage) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setPage }) => {

  const mainNavLinks = [
    { id: 'overview', label: 'Dashboard', icon: <ExploreIcon /> },
    { id: 'products', label: 'Products', icon: <CategoryIcon /> },
    { id: 'orders', label: 'Orders', icon: <OrderHistoryIcon /> },
  ];
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6 flex-shrink-0 h-screen sticky top-0 flex flex-col">
      <div className="flex items-center space-x-3 mb-8">
        <ShopIcon className="h-8 w-8 text-black" />
        <h1 className="text-2xl font-bold text-gray-800">Shop</h1>
      </div>

      <nav className="flex-grow">
        <div className="space-y-2">
            {mainNavLinks.map((link) => (
                <NavItem 
                    key={link.id}
                    icon={link.icon} 
                    label={link.label} 
                    active={activePage === link.id}
                    onClick={() => setPage(link.id as DashboardPage)}
                />
            ))}
        </div>

        <div className="mt-8">
          <h2 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick Action</h2>
          <div className="mt-3 space-y-2">
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100"><MessagesIcon /> <span className="font-medium">Messages</span></button>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100"><SettingsIcon /> <span className="font-medium">Settings</span></button>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100"><SupportIcon /> <span className="font-medium">Support</span></button>
          </div>
        </div>
        
        <div className="mt-8">
            <h2 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Last Orders</h2>
            <div className="mt-4 space-y-4 px-4">
                {lastOrders.map(order => <LastOrderView key={order.id} order={order} />)}
            </div>
        </div>

      </nav>

      <div className="mt-auto">
        <button className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <LogoutIcon />
          <span className="font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;