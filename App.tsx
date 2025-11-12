import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import FrontOffice from './pages/FrontOffice';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import { useAppContext } from './contexts/AppContext';

type MainView = 'dashboard' | 'shop';

const App: React.FC = () => {
  const [mainView, setMainView] = useState<MainView>('shop');
  const { currentUser, shopPage, setShopPage } = useAppContext();

  useEffect(() => {
    // If user is not logged in and they are in the shop, force them to the login page.
    if (!currentUser && mainView === 'shop' && shopPage !== 'register' && shopPage !== 'login') {
      setShopPage('login');
    }
  }, [currentUser, mainView, shopPage, setShopPage]);

  const toggleView = () => {
    const newView = mainView === 'dashboard' ? 'shop' : 'dashboard';
    setMainView(newView);
    if (newView === 'shop') {
      // When switching to shop, go to store if logged in, otherwise login page
      setShopPage(currentUser ? 'store' : 'login');
    }
  };
  
  const renderShopPage = () => {
    if (!currentUser) {
        if (shopPage === 'register') return <RegisterPage />;
        return <LoginPage />;
    }

    switch(shopPage) {
        case 'cart':
            return <CartPage />;
        case 'checkout':
            return <CheckoutPage />;
        case 'confirmation':
            return <ConfirmationPage />;
        case 'store':
        default:
            return <FrontOffice />;
    }
  }

  return (
    <div className="relative">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleView}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          Switch to {mainView === 'dashboard' ? 'Shop' : 'Dashboard'}
        </button>
      </div>
      {mainView === 'dashboard' ? <Dashboard /> : renderShopPage()}
    </div>
  );
};

export default App;
