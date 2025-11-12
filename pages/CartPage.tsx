import React from 'react';
import Layout from '../components/Layout';
import { useAppContext } from '../contexts/AppContext';
import { CartItem } from '../types';

const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => {
    const { updateCartQuantity, removeFromCart } = useAppContext();
    return (
        <div className="flex items-center justify-between py-4 border-b">
            <div className="flex items-center space-x-4">
                <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 rounded-lg object-cover"/>
                <div>
                    <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
                    <p className="text-sm text-gray-500">${item.product.price.toFixed(2)}</p>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateCartQuantity(item.product.id, parseInt(e.target.value))}
                    className="w-16 text-center border rounded-md"
                />
                <p className="font-semibold w-20 text-right">${(item.product.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.product.id)} className="text-gray-500 hover:text-red-600">&times;</button>
            </div>
        </div>
    );
};


const CartPage: React.FC = () => {
    const { cart, cartTotal, setShopPage } = useAppContext();

    return (
        <Layout view="shop">
            <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Cart</h2>
                {cart.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-lg border">
                        <p className="text-gray-600">Your cart is empty.</p>
                        <button onClick={() => setShopPage('store')} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg">
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 bg-white p-6 rounded-lg border">
                            {cart.map(item => <CartItemRow key={item.product.id} item={item}/>)}
                        </div>
                        <div className="bg-white p-6 rounded-lg border h-fit">
                           <h3 className="text-xl font-semibold mb-4 border-b pb-4">Order Summary</h3>
                           <div className="space-y-2">
                               <div className="flex justify-between">
                                   <span>Subtotal</span>
                                   <span>${cartTotal.toFixed(2)}</span>
                               </div>
                                <div className="flex justify-between">
                                   <span>Shipping</span>
                                   <span className="text-green-600">Free</span>
                               </div>
                           </div>
                           <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
                               <span>Total</span>
                               <span>${cartTotal.toFixed(2)}</span>
                           </div>
                           <button onClick={() => setShopPage('checkout')} className="mt-6 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800">
                            Proceed to Checkout
                           </button>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default CartPage;
