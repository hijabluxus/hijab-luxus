import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle2, Lock, ArrowLeft, CreditCard } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const shipping = cartTotal >= 50 ? 0 : 5.99;
  const total = cartTotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 text-emerald-600 animate-in zoom-in duration-500">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-4xl font-extrabold text-stone-900 mb-4">Order Confirmed!</h2>
        <p className="text-stone-500 mb-12 text-lg">
          Thank you for choosing Hairnature. Your journey to healthier hair has officially begun! We've sent a confirmation email with your order details.
        </p>
        <Link to="/" className="inline-block bg-emerald-800 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all shadow-xl">
          Return Home
        </Link>
      </div>
    );
  }

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">No items to checkout</h2>
        <Link to="/" className="text-emerald-700 font-medium underline">Return to shop</Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link to="/cart" className="inline-flex items-center text-stone-500 hover:text-emerald-800 transition-colors font-medium mb-4">
            <ArrowLeft size={16} className="mr-2" />
            Back to Cart
          </Link>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Checkout</h1>
        </div>

        <form onSubmit={handleCheckout} className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Shipping & Payment Info */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center text-sm mr-4">1</span>
                Shipping Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input required placeholder="First Name" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                <input required placeholder="Last Name" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                <input required placeholder="Email Address" type="email" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all md:col-span-2" />
                <input required placeholder="Address" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all md:col-span-2" />
                <input required placeholder="City" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                <input required placeholder="Zip Code" className="p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
            </section>

            <section className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 opacity-60">
               <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
                 <span className="w-8 h-8 bg-stone-900 text-white rounded-full flex items-center justify-center text-sm mr-4">2</span>
                 Payment Method
               </h3>
               <div className="p-4 border-2 border-emerald-500 rounded-xl bg-emerald-50 flex items-center justify-between">
                  <div className="flex items-center">
                     <CreditCard className="text-emerald-700 mr-4" />
                     <div>
                        <p className="font-bold text-emerald-900">Credit Card</p>
                        <p className="text-xs text-emerald-700">Simulated secure payment</p>
                     </div>
                  </div>
                  <CheckCircle2 className="text-emerald-700" size={20} />
               </div>
            </section>
          </div>

          {/* Order Review */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-2xl">
              <h3 className="text-xl font-bold mb-8">Order Review</h3>
              
              <div className="space-y-6 mb-8 border-b border-stone-800 pb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-stone-800 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-sm leading-tight">{item.name}</p>
                        <p className="text-xs text-stone-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-stone-400 text-sm">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400 text-sm">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-xl font-extrabold pt-4 border-t border-stone-800">
                  <span>Total Due</span>
                  <span className="text-emerald-400">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className={`w-full py-5 rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center space-x-3 text-lg ${
                  isProcessing ? 'bg-stone-700 cursor-wait' : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Lock size={20} />
                    <span>Complete Secure Purchase</span>
                  </>
                )}
              </button>
              
              <p className="text-center text-[10px] text-stone-500 mt-6 uppercase tracking-widest font-bold">
                 Encrypted & Secure Transaction
              </p>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
