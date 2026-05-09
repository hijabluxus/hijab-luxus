import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Lock, Tag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, discountAmount, discountCode, applyDiscount, cartTotal } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discountError, setDiscountCodeError] = useState(false);
  const navigate = useNavigate();

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    const success = applyDiscount(coupon);
    if (!success) {
      setDiscountCodeError(true);
      setTimeout(() => setDiscountCodeError(false), 2000);
    } else {
      setCoupon('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-48 text-center bg-[#fbfbf8]">
        <h2 className="text-4xl font-serif text-stone-900 mb-6">Your Archive is Empty</h2>
        <p className="text-stone-500 mb-12 max-w-xs mx-auto font-light">You haven't added any hair elixirs to your collection yet.</p>
        <Link to="/" className="inline-block bg-emerald-900 text-white px-12 py-5 font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-emerald-800 transition-all rounded-sm">
          Browse the Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fbfbf8] min-h-screen pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <h1 className="text-4xl font-serif text-stone-900 mb-12 tracking-tight">Your Acquisitions</h1>
        
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Cart Items */}
          <div className="lg:col-span-7 space-y-12">
            <div className="divide-y divide-stone-100">
               {cart.map((item) => (
               <div key={item.id} className="py-8 flex gap-8">
                  <div className="w-32 h-40 bg-stone-100 rounded-sm overflow-hidden flex-shrink-0">
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                     <div>
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-serif text-2xl text-stone-900 leading-tight">{item.name}</h4>
                           <p className="font-light text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-6">{item.size}</p>
                     </div>
                     
                     <div className="flex items-center justify-between">
                        <div className="flex items-center border border-stone-200 rounded-sm bg-white">
                           <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-3 hover:bg-stone-50 transition-colors"><Minus size={12} /></button>
                           <span className="w-10 text-center font-bold text-xs">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-3 hover:bg-stone-50 transition-colors"><Plus size={12} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-[10px] font-bold uppercase tracking-widest text-stone-300 hover:text-red-900 transition-colors">
                           Remove
                        </button>
                     </div>
                  </div>
               </div>
               ))}
            </div>
            
            <Link to="/" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 hover:text-emerald-900 transition-colors group">
              <ArrowLeft size={14} className="mr-3 group-hover:-translate-x-1 transition-transform" />
              Return to the Archive
            </Link>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="bg-white p-10 rounded-sm border border-stone-100 shadow-sm">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] text-stone-900 mb-8 border-b border-stone-50 pb-6">Summary</h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between text-stone-600 text-sm">
                  <span className="font-light">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                
                <AnimatePresence>
                   {discountCode && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="flex justify-between text-emerald-700 text-sm">
                        <span className="flex items-center font-light uppercase tracking-widest text-[10px] font-bold"><Tag size={12} className="mr-2" /> Chronicles 15%</span>
                        <span className="font-medium">-${discountAmount.toFixed(2)}</span>
                      </motion.div>
                   )}
                </AnimatePresence>

                <div className="flex justify-between text-stone-600 text-sm">
                  <span className="font-light">Shipping</span>
                  <span className="font-medium text-[10px] uppercase tracking-widest font-bold">{subtotal >= 60 ? 'Complimentary' : '$5.99'}</span>
                </div>

                <div className="pt-6 border-t border-stone-50 flex justify-between text-stone-900">
                  <span className="font-serif text-2xl">Total</span>
                  <span className="text-2xl font-light">${(cartTotal + (subtotal >= 60 ? 0 : 5.99)).toFixed(2)}</span>
                </div>
              </div>

              {/* Discount Code Input */}
              {!discountCode && (
                 <form onSubmit={handleApplyDiscount} className="mb-10">
                    <div className="flex border-b border-stone-200">
                       <input 
                        type="text" 
                        placeholder="Invitation Code" 
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="bg-transparent py-4 text-xs font-light tracking-widest outline-none w-full uppercase"
                       />
                       <button type="submit" className="text-[10px] font-bold uppercase tracking-widest text-emerald-900 px-4 hover:text-emerald-700">Apply</button>
                    </div>
                    {discountError && <p className="text-[10px] text-red-500 mt-2 font-bold uppercase tracking-widest">Invalid Code</p>}
                 </form>
              )}
              
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-emerald-900 text-white py-6 font-bold text-[12px] uppercase tracking-[0.2em] hover:bg-emerald-800 transition-all rounded-sm flex items-center justify-center space-x-4 shadow-lg shadow-emerald-900/10"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
              
              <div className="mt-8 pt-8 border-t border-stone-50 flex flex-col items-center space-y-4 text-stone-400">
                 <div className="flex items-center space-x-2 text-[9px] font-bold uppercase tracking-widest">
                   <Lock size={12} />
                   <span>Secure Encrypted Acquisition</span>
                 </div>
                 {subtotal < 60 && (
                   <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest text-center leading-relaxed">
                      Acquire <span className="underline">${(60 - subtotal).toFixed(2)}</span> more to unlock <br/>Complimentary Shipping
                   </p>
                 )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
