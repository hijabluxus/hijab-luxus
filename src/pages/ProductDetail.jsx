import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight, ShieldCheck, Leaf, Sparkles } from 'lucide-react';
import { trackProductView } from '../lib/analytics';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('narrative');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      trackProductView(product); // Analytics tracking
    }
  }, [id, product]);

  if (!product) return null;

  return (
    <div className="bg-[#fbfbf8] pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-16 xl:gap-24 items-start">
          
          {/* Image Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="aspect-[4/5] overflow-hidden rounded-sm bg-stone-100"
            >
              <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]" />
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
               <div className="aspect-square rounded-sm overflow-hidden bg-stone-100">
                  <img src={product.ingredientsImage} alt="Botanical detail" className="w-full h-full object-cover" />
               </div>
               <div className="aspect-square rounded-sm bg-emerald-950 flex flex-col items-center justify-center p-8 text-center text-emerald-100/60">
                  <Leaf size={32} strokeWidth={1} className="mb-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">100% Organic Synthesis</span>
               </div>
            </div>
          </div>

          {/* Product Actions */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="mb-10">
               <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4 block">The Signature Elixir</span>
               <h1 className="text-4xl md:text-5xl font-serif text-emerald-950 mb-4">{product.name}</h1>
               <div className="flex items-baseline space-x-4">
                  <p className="text-2xl font-light text-stone-800">${product.price.toFixed(2)}</p>
                  <span className="text-stone-400 text-sm font-light italic">{product.size}</span>
               </div>
            </div>

            <p className="text-stone-600 text-lg mb-12 font-light leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Purchase Logic */}
            <div className="space-y-6 mb-12">
               <div className="flex items-center space-x-6">
                  <div className="flex items-center border border-stone-200 rounded-sm bg-white h-16">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-6 hover:bg-stone-50 transition-colors h-full"><Minus size={14} /></button>
                    <span className="w-8 text-center font-bold text-sm">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="px-6 hover:bg-stone-50 transition-colors h-full"><Plus size={14} /></button>
                  </div>
                  <button 
                    onClick={() => addToCart(product, quantity)}
                    className="flex-grow bg-emerald-900 text-white h-16 font-bold text-[12px] uppercase tracking-[0.2em] hover:bg-emerald-800 transition-all rounded-sm flex items-center justify-center space-x-4 shadow-lg shadow-emerald-900/10"
                  >
                    <span>Acquire Elixir</span>
                    <ArrowRight size={16} />
                  </button>
               </div>
               
               <div className="flex justify-between items-center px-2 py-4 border-y border-stone-100">
                  <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                     <ShieldCheck size={14} className="text-emerald-800" />
                     <span>Complimentary Shipping over $60</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                     <Sparkles size={14} className="text-emerald-800" />
                     <span>Secure Acquisition</span>
                  </div>
               </div>
            </div>

            {/* Content Tabs */}
            <div className="flex space-x-8 mb-8 border-b border-stone-100">
               {['narrative', 'experience', 'ritual', 'provenance'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${
                      activeTab === tab ? 'border-emerald-900 text-emerald-900' : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    {tab}
                  </button>
               ))}
            </div>

            <div className="min-h-[250px] mb-12">
               <AnimatePresence mode="wait">
                  {activeTab === 'narrative' && (
                     <motion.div key="narrative" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-stone-500 font-light leading-relaxed space-y-4">
                        <p className="whitespace-pre-line text-lg">{product.fullDescription}</p>
                     </motion.div>
                  )}
                  {activeTab === 'experience' && (
                     <motion.div key="experience" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
                        {Object.entries(product.experience).map(([key, val]) => (
                           <div key={key}>
                              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-900 mb-2">{key}</h4>
                              <p className="text-stone-600 font-light italic">"{val}"</p>
                           </div>
                        ))}
                     </motion.div>
                  )}
                  {activeTab === 'ritual' && (
                     <motion.div key="ritual" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                        {product.ritual.map((step, i) => (
                           <div key={i} className="flex gap-4">
                              <span className="text-[10px] font-bold text-emerald-800 opacity-40">0{i+1}</span>
                              <div>
                                 <h5 className="font-serif text-emerald-950 mb-1">{step.title}</h5>
                                 <p className="text-sm text-stone-500 font-light">{step.desc}</p>
                              </div>
                           </div>
                        ))}
                     </motion.div>
                  )}
                  {activeTab === 'provenance' && (
                     <motion.div key="provenance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                        <p className="text-stone-500 font-light text-sm italic mb-6">"Each acquisition supports heritage farms that prioritize soil health."</p>
                        {product.ingredients.map((ing, i) => (
                           <div key={i} className="flex justify-between items-start border-b border-stone-50 pb-4">
                              <span className="font-serif text-emerald-950">{ing.name}</span>
                              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800/60">Verified Origin</span>
                           </div>
                        ))}
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Luxury Reviews */}
      <section className="mt-32 pt-32 border-t border-stone-100">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-12 block">Community Voices</span>
            <div className="space-y-24">
               {product.reviews.map((rev, i) => (
                  <div key={i} className="group">
                     <p className="font-serif text-3xl md:text-4xl text-emerald-950 leading-snug mb-8 max-w-2xl mx-auto">
                        "{rev.text}"
                     </p>
                     <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-emerald-800/60">
                        — {rev.author}
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default ProductDetail;
