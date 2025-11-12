import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { DashboardPage } from '../types';

// Import the new dashboard pages
import DashboardOverview from './dashboard/DashboardOverview';
import ProductManagement from './dashboard/ProductManagement';
import OrderManagement from './dashboard/OrderManagement';


const Dashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<DashboardPage>('overview');

  const renderContent = () => {
    switch (currentPage) {
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'overview':
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
        <Sidebar activePage={currentPage} setPage={setCurrentPage} />
        <main className="flex-1">
            <Header view="dashboard" />
            <div className="p-8">
              {renderContent()}
            </div>
        </main>
    </div>
  );
};

export default Dashboard;