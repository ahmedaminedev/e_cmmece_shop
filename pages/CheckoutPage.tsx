import React from 'react';
import Layout from '../components/Layout';
import { useAppContext } from '../contexts/AppContext';

const CheckoutPage: React.FC = () => {
    const { cart, cartTotal, clearCart, setShopPage } = useAppContext();

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically process payment and save the order
        clearCart();
        setShopPage('confirmation');
    };

    return (
        <Layout view="shop">
            <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Checkout</h2>
                 <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-lg border space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-4">Shipping Address</h3>
                            {/* Simplified form for demonstration */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" required className="p-2 border rounded-md"/>
                                <input type="text" placeholder="Last Name" required className="p-2 border rounded-md"/>
                                <input type="text" placeholder="Address" required className="md:col-span-2 p-2 border rounded-md"/>
                                <input type="text" placeholder="City" required className="p-2 border rounded-md"/>
                                <input type="text" placeholder="Country" required className="p-2 border rounded-md"/>
                            </div>
                        </div>
                         <div>
                            <h3 className="text-xl font-semibold mb-4">Payment Information</h3>
                            <div className="space-y-4">
                                <input type="text" placeholder="Card Number" required className="w-full p-2 border rounded-md"/>
                                <div className="grid grid-cols-2 gap-4">
                                     <input type="text" placeholder="MM/YY" required className="p-2 border rounded-md"/>
                                     <input type="text" placeholder="CVC" required className="p-2 border rounded-md"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg border h-fit">
                       <h3 className="text-xl font-semibold mb-4">Your Order</h3>
                       <div className="space-y-3">
                           {cart.map(item => (
                               <div key={item.product.id} className="flex justify-between text-sm">
                                   <span className="truncate pr-4">{item.product.name} x {item.quantity}</span>
                                   <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                               </div>
                           ))}
                       </div>
                       <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
                           <span>Total</span>
                           <span>${cartTotal.toFixed(2)}</span>
                       </div>
                       <button type="submit" className="mt-6 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800">
                        Place Order
                       </button>
                    </div>
                 </form>
            </div>
        </Layout>
    );
};

export default CheckoutPage;
