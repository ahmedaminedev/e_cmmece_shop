
import React, { useState } from 'react';
import { SearchIcon, MoonIcon, SunIcon, CartIcon, ChevronDownIcon, LogoutIcon } from './icons/IconComponents';
import { useAppContext } from '../contexts/AppContext';

const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className || "h-5 w-5"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const ThemeToggle: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(true);
    return (
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full bg-gray-200 text-gray-800">
            {isDarkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
        </button>
    )
}

interface HeaderProps {
    view: 'dashboard' | 'shop';
}

const Header: React.FC<HeaderProps> = ({ view }) => {
  const { currentUser, logout, cartItemCount, setShopPage } = useAppContext();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="bg-white px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="w-1/2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <SearchIcon className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-gray-100 rounded-lg py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-black border border-transparent focus:border-transparent text-sm"
            />
          </div>
        </div>

        <div className="flex items-center space-x-5">
           {view === 'shop' && (
             <>
                <button className="text-gray-500 hover:text-gray-800 relative">
                    <BellIcon />
                </button>
                <ThemeToggle />
            </>
           )}
          
          {view === 'shop' && currentUser && (
             <button
                onClick={() => setShopPage('cart')}
                className="flex items-center space-x-2 text-sm font-medium px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label={`Cart with ${cartItemCount} items`}
              >
              <CartIcon className="h-5 w-5" />
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="bg-gray-800 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          )}

          {currentUser ? (
            <div className="relative">
                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setDropdownOpen(!dropdownOpen)}>
                    <img 
                    src={`https://i.pravatar.cc/40?u=${currentUser.email}`}
                    alt="User Avatar" 
                    className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex items-center">
                        <span className="font-semibold text-sm text-gray-800">{currentUser.name}</span>
                        <ChevronDownIcon className={`ml-1 text-gray-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                </div>
                {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20" onMouseLeave={() => setDropdownOpen(false)}>
                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); logout(); setDropdownOpen(false); }} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                           <LogoutIcon className="h-4 w-4 mr-2" /> Log Out
                        </a>
                    </div>
                )}
            </div>
          ) : view === 'shop' && (
             <button onClick={() => setShopPage('login')} className="font-medium text-gray-600 hover:text-gray-800">Login</button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
