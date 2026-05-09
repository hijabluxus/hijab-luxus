import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Truck, Shield, RefreshCw, Plus, Minus, ShoppingCart } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-bold mb-4 text-stone-900">Product not found</h2>
        <Link to="/" className="text-emerald-700 font-medium underline">Back to home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Potential toast or feedback here
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Product Images */}
          <div className="space-y-4 sticky top-24">
            <div className="aspect-square overflow-hidden rounded-3xl bg-stone-100 shadow-inner">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                <img src={product.ingredientsImage} alt="Ingredients" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-emerald-50 border border-emerald-100 flex items-center justify-center p-6 text-center">
                <span className="text-emerald-900 font-bold text-sm">100% Organic Cold-Pressed</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <div className="flex items-center space-x-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={18} className="fill-emerald-600 text-emerald-600" />
                ))}
                <span className="text-stone-500 text-sm ml-2">(324 reviews)</span>
              </div>
              <h1 className="text-4xl font-extrabold text-stone-900 mb-2">{product.name}</h1>
              <p className="text-2xl font-bold text-emerald-800">${product.price}</p>
              <p className="text-stone-500 text-sm mt-1">{product.size}</p>
            </div>

            <p className="text-stone-600 text-lg mb-8 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* CTA Section */}
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-3 hover:bg-stone-100 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold text-stone-900">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-3 hover:bg-stone-100 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="flex-grow bg-emerald-800 text-white py-4 px-8 rounded-lg font-bold hover:bg-emerald-900 transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <ShoppingCart size={20} />
                  <span>Add to Cart</span>
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex items-center space-x-2 text-xs font-medium text-stone-600">
                    <Truck size={16} className="text-emerald-700" />
                    <span>Free shipping over $50</span>
                 </div>
                 <div className="flex items-center space-x-2 text-xs font-medium text-stone-600">
                    <Shield size={16} className="text-emerald-700" />
                    <span>Secure Checkout</span>
                 </div>
              </div>
            </div>

            {/* Product Tabs */}
            <div className="border-b border-stone-200 flex space-x-8 mb-8 overflow-x-auto no-scrollbar">
               {['description', 'usage', 'ingredients', 'shipping'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all border-b-2 ${
                      activeTab === tab ? 'border-emerald-800 text-emerald-800' : 'border-transparent text-stone-400 hover:text-stone-600'
                    }`}
                  >
                    {tab}
                  </button>
               ))}
            </div>

            <div className="min-h-[200px] mb-12">
               {activeTab === 'description' && (
                  <div className="text-stone-600 leading-relaxed space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                     <p className="whitespace-pre-line">{product.fullDescription}</p>
                     <ul className="list-disc pl-5 space-y-2 mt-4 font-medium text-stone-800">
                        {product.features.map((f, i) => <li key={i}>{f}</li>)}
                     </ul>
                  </div>
               )}
               {activeTab === 'usage' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                     {product.usage.map((step, i) => (
                        <div key={i} className="flex gap-4">
                           <div className="w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full flex-shrink-0 flex items-center justify-center font-bold">{i+1}</div>
                           <p className="text-stone-600 pt-1 leading-relaxed">{step}</p>
                        </div>
                     ))}
                  </div>
               )}
               {activeTab === 'ingredients' && (
                  <div className="grid sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                     {product.ingredients.map((ing, i) => (
                        <div key={i} className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                           <h4 className="font-bold text-stone-900 text-sm mb-1">{ing.name}</h4>
                           <p className="text-xs text-stone-500 leading-normal">{ing.desc}</p>
                        </div>
                     ))}
                  </div>
               )}
               {activeTab === 'shipping' && (
                  <div className="text-stone-600 text-sm space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                     <p><strong>Domestic (US):</strong> $5.99 Flat Rate. FREE on all orders over $50.</p>
                     <p><strong>Processing Time:</strong> Orders are shipped within 1-2 business days.</p>
                     <p><strong>Returns:</strong> We accept returns of unopened products within 14 days of delivery. For our 30-day performance guarantee on used products, please contact our support team.</p>
                  </div>
               )}
            </div>

            {/* Trust Badges */}
            <div className="mt-auto pt-8 border-t border-stone-100 flex items-center justify-between">
               <div className="flex flex-col items-center text-center">
                  <RefreshCw size={24} className="text-emerald-700 mb-2" />
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter">30-Day Happiness</span>
               </div>
               <div className="flex flex-col items-center text-center">
                  <Shield size={24} className="text-emerald-700 mb-2" />
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter">Verified Organic</span>
               </div>
               <div className="flex flex-col items-center text-center">
                  <Star size={24} className="text-emerald-700 mb-2" />
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter">Eco-Friendly Farm</span>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Testimonials */}
      <section className="bg-stone-50 py-24">
         <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-center text-3xl font-bold mb-16 text-stone-900">What Our Community Says</h2>
            <div className="grid md:grid-cols-3 gap-8">
               {product.reviews.map((rev, i) => (
                  <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
                     <div className="flex text-emerald-600 mb-4">
                        {[...Array(rev.rating)].map((_, j) => <Star key={j} size={16} className="fill-current" />)}
                     </div>
                     <p className="text-stone-600 mb-6 italic leading-relaxed text-lg">"{rev.text}"</p>
                     <p className="font-bold text-stone-900">— {rev.author}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default ProductDetail;
