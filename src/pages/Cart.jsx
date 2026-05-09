import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Lock } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trash2 size={40} className="text-stone-300" />
        </div>
        <h2 className="text-3xl font-bold text-stone-900 mb-4">Your cart is empty</h2>
        <p className="text-stone-500 mb-8 max-w-xs mx-auto">Looks like you haven't added any hair elixirs to your routine yet.</p>
        <Link to="/" className="inline-block bg-emerald-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-emerald-900 transition-all shadow-lg">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-8 tracking-tight">Shopping Cart</h1>
        
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center gap-6">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow">
                  <h4 className="font-bold text-stone-900 text-lg">{item.name}</h4>
                  <p className="text-stone-500 text-sm mb-4">{item.size}</p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white scale-90 origin-left">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-stone-100 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-stone-900 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-stone-100 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-stone-900 text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-xs text-stone-400">${item.price} each</p>
                </div>
              </div>
            ))}
            
            <Link to="/" className="inline-flex items-center text-stone-500 hover:text-emerald-800 transition-colors mt-4 font-medium">
              <ArrowLeft size={16} className="mr-2" />
              Continue Shopping
            </Link>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <h3 className="text-xl font-bold text-stone-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className="font-medium">{cartTotal >= 50 ? 'FREE' : '$5.99'}</span>
                </div>
                <div className="border-t border-stone-100 pt-4 flex justify-between text-stone-900 font-extrabold text-xl">
                  <span>Total</span>
                  <span>${(cartTotal + (cartTotal >= 50 ? 0 : 5.99)).toFixed(2)}</span>
                </div>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-emerald-800 text-white py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all shadow-lg flex items-center justify-center space-x-2 mb-6"
              >
                <CreditCard size={20} />
                <span>Go to Checkout</span>
              </button>
              
              <div className="flex items-center justify-center space-x-2 text-stone-400 text-xs font-medium">
                <Lock size={14} />
                <span>Secure Payments with SSL Encryption</span>
              </div>
              
              {cartTotal < 50 && (
                 <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <p className="text-xs text-emerald-800 font-medium leading-relaxed">
                       Add <span className="font-bold">${(50 - cartTotal).toFixed(2)}</span> more to your cart to unlock <span className="font-bold">FREE SHIPPING!</span>
                    </p>
                 </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
