import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle2, Lock, ArrowLeft, CreditCard, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { trackInitiateCheckout, trackPurchase } from '../lib/analytics';

const Checkout = () => {
  const { cart, subtotal, discountAmount, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (cart.length > 0) {
      trackInitiateCheckout(cart, cartTotal);
    }
  }, []); // Run once on mount

  const shipping = subtotal >= 60 ? 0 : 5.99;
  const total = cartTotal + shipping;

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate luxury fulfillment process
    setTimeout(() => {
      const mockOrderId = `HN-${Math.floor(Math.random() * 1000000)}`;
      trackPurchase(mockOrderId, cart, total); // Analytics tracking
      
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-48 text-center bg-[#fbfbf8]">
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }} 
           animate={{ opacity: 1, scale: 1 }}
           className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-10 text-emerald-700"
        >
          <CheckCircle2 size={40} strokeWidth={1.5} />
        </motion.div>
        <h2 className="text-5xl font-serif text-emerald-950 mb-6 tracking-tight">Acquisition Confirmed</h2>
        <p className="text-stone-500 mb-12 text-lg font-light leading-relaxed max-w-md mx-auto">
          Thank you for choosing Hairnature. Your elixirs are being meticulously prepared. We have sent a confirmation to your archive email.
        </p>
        <Link to="/" className="inline-block bg-emerald-900 text-white px-12 py-5 font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-emerald-800 transition-all rounded-sm shadow-xl">
          Return to Archive
        </Link>
      </div>
    );
  }

  if (cart.length === 0) return null;

  return (
    <div className="bg-[#fbfbf8] min-h-screen pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-4">
           <h1 className="text-4xl font-serif text-stone-900 tracking-tight">Checkout</h1>
           <Link to="/cart" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-stone-400 hover:text-stone-800 transition-colors">
              <ArrowLeft size={14} className="mr-2" />
              Edit Acquisitions
           </Link>
        </div>

        <form onSubmit={handleCheckout} className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Shipping Info */}
          <div className="lg:col-span-7 space-y-12">
            <section className="bg-white p-10 rounded-sm border border-stone-100">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] text-stone-900 mb-8 border-b border-stone-50 pb-6">
                01. Delivery Logistics
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <input required placeholder="First Name" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm" />
                <input required placeholder="Last Name" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm" />
                <input required placeholder="The Email Address" type="email" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm md:col-span-2" />
                <input required placeholder="Shipping Address" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm md:col-span-2" />
                <input required placeholder="City" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm" />
                <input required placeholder="Zip Code" className="py-4 bg-transparent border-b border-stone-200 outline-none focus:border-emerald-800 transition-all font-light text-sm" />
              </div>
            </section>

            <section className="bg-white p-10 rounded-sm border border-stone-100">
               <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-8 border-b border-stone-50 pb-6">
                 02. Secure Acquisition
               </h3>
               <div className="p-6 border border-emerald-900/10 rounded-sm bg-emerald-50/30 flex items-center justify-between">
                  <div className="flex items-center">
                     <CreditCard size={20} className="text-emerald-900 mr-4 stroke-[1.5]" />
                     <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-950">Payment Client</p>
                        <p className="text-xs text-stone-500 font-light mt-1">Encrypted Shop Pay Integration</p>
                     </div>
                  </div>
                  <Sparkles size={20} className="text-emerald-700 opacity-50" />
               </div>
            </section>
          </div>

          {/* Order Review Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="bg-emerald-950 text-stone-200 p-10 rounded-sm shadow-2xl">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-10 text-emerald-400/60">Archive Review</h3>
              
              <div className="space-y-8 mb-10 border-b border-emerald-900 pb-10 max-h-[300px] overflow-y-auto no-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-20 bg-stone-900 rounded-sm overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div>
                        <p className="font-serif text-lg leading-tight text-white">{item.name}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500/50 mt-1">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-light text-white">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-5 mb-12">
                <div className="flex justify-between text-stone-400 text-xs font-bold uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span className="text-stone-200">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                   <div className="flex justify-between text-emerald-400 text-xs font-bold uppercase tracking-widest">
                     <span>Ritual Discount</span>
                     <span>-${discountAmount.toFixed(2)}</span>
                   </div>
                )}
                <div className="flex justify-between text-stone-400 text-xs font-bold uppercase tracking-widest">
                  <span>Logistics</span>
                  <span className="text-stone-200">{shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-2xl font-serif pt-6 border-t border-emerald-900 text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className={`w-full py-6 rounded-sm font-bold text-[12px] uppercase tracking-[0.3em] transition-all shadow-xl flex items-center justify-center space-x-4 ${
                  isProcessing ? 'bg-emerald-900 cursor-wait' : 'bg-white text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-emerald-950/20 border-t-emerald-950 rounded-full animate-spin" />
                    <span>Synchronizing...</span>
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    <span>Complete Acquisition</span>
                  </>
                )}
              </button>
              
              <p className="text-center text-[9px] text-emerald-700/60 mt-8 uppercase tracking-[0.2em] font-bold">
                 Encrypted & Managed by Shopify
              </p>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
