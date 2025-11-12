import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { ShopIcon } from '../components/icons/IconComponents';

const LoginPage: React.FC = () => {
    const { login, setShopPage } = useAppContext();
    const [email, setEmail] = useState('med.habib@example.com');
    const [password, setPassword] = useState('password123');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate a successful login
        login({ id: 1, name: 'Med Habib', email });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
            <div className="max-w-md w-full mx-auto">
                 <div className="flex justify-center items-center space-x-3 mb-6">
                    <ShopIcon className="h-10 w-10 text-black" />
                    <h1 className="text-4xl font-bold text-gray-800">Shop</h1>
                </div>
                <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Welcome Back!</h2>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="password-login" className="text-sm font-medium text-gray-700">Password</label>
                            <input
                                id="password-login"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-black text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-50"
                        >
                            Log In
                        </button>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account?{' '}
                        <a href="#" onClick={(e) => { e.preventDefault(); setShopPage('register'); }} className="font-medium text-blue-600 hover:underline">
                            Sign up
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
