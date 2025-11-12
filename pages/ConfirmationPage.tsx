import React from 'react';
import Layout from '../components/Layout';
import { useAppContext } from '../contexts/AppContext';

const ConfirmationPage: React.FC = () => {
    const { currentUser, setShopPage } = useAppContext();
    const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase();

    return (
        <Layout view="shop">
            <div className="p-8 flex items-center justify-center">
                <div className="text-center bg-white p-12 rounded-lg border shadow-lg max-w-2xl">
                    <svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <h2 className="text-3xl font-bold text-gray-800 mt-4">Thank you for your order!</h2>
                    <p className="text-gray-600 mt-2">
                        Hi {currentUser?.name}, your order has been confirmed. A confirmation email has been sent to {currentUser?.email}.
                    </p>
                    <div className="mt-6 bg-gray-100 p-4 rounded-lg">
                        <span className="font-semibold">Order Number:</span>
                        <span className="ml-2 font-mono text-blue-600">{orderNumber}</span>
                    </div>
                    <button onClick={() => setShopPage('store')} className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
                        Continue Shopping
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default ConfirmationPage;
