import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/product-hero.png';
import ingredientsImg from '../assets/ingredients-black-seed.png';
import healthyHairImg from '../assets/healthy-hair.png';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center bg-stone-900">
        {/* Background Animation/Video Container */}
        <div className="absolute inset-0 opacity-60">
           {/* In production, replace with actual cinematic product video */}
           <img 
              src={heroImg} 
              alt="Hairnature Cinematic" 
              className="w-full h-full object-cover scale-105 animate-slow-zoom"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-transparent to-stone-900/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.4em] text-emerald-100/80 mb-6">
              The Botanical Archive
            </span>
            <h1 className="text-6xl md:text-8xl font-serif text-white mb-8 leading-[1.1] tracking-tight">
              Cultivating Resilience. <br/>Restoring Luster.
            </h1>
            <p className="text-xl text-stone-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
              A meticulous synthesis of Nigella Sativa and potent botanical elixirs, designed to nourish the scalp and awaken vitality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/product/signature-growth-elixir" className="w-full sm:w-auto bg-white text-emerald-950 px-12 py-5 font-bold text-[12px] uppercase tracking-[0.2em] hover:bg-emerald-50 transition-all rounded-sm">
                Acquire the Elixir
              </Link>
              <a href="#about" className="text-white text-[12px] font-bold uppercase tracking-[0.2em] border-b border-white/30 pb-1 hover:border-white transition-all">
                The Origin Story
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
           <div className="w-[1px] h-16 bg-white/20" />
        </div>
      </section>

      {/* Narrative Section */}
      <section id="about" className="py-32 bg-[#fbfbf8]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-emerald-800 mb-8 block">Our Origin</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight text-emerald-950">A return to the source.</h2>
            <p className="text-xl text-stone-600 leading-relaxed font-light mb-8">
              At Hairnature, we believe that the secret to vibrant hair isn't found in a lab, but in the earth. Our journey began with a simple search for a clean, effective alternative to chemical-laden hair growth products.
            </p>
            <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
              We rediscovered Nigella Sativa—Black Seed Oil—an ancient remedy used for millennia to restore and protect. We bridge the gap between ancient ritual and contemporary life.
            </p>
            <div className="h-[1px] w-24 bg-emerald-800/30" />
          </div>
          <div className="relative">
             <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl">
                <img src={healthyHairImg} alt="Healthy Vitality" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-12 -left-12 bg-white p-12 shadow-xl max-w-sm hidden xl:block">
                <p className="font-serif italic text-2xl text-emerald-900 leading-relaxed">
                  "Minimalist tools for maximal hair health."
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* The Ritual */}
      <section id="ritual" className="py-32 bg-emerald-950 text-stone-200">
         <div className="max-w-screen-xl mx-auto px-6 md:px-12">
            <div className="text-center mb-24">
               <span className="text-[12px] font-bold uppercase tracking-[0.4em] text-emerald-300/60 mb-6 block">The Application</span>
               <h2 className="text-5xl md:text-6xl font-serif text-white">The Ritual of Use</h2>
            </div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-12">
               {[
                 { title: 'The Prelude', desc: 'Harmony with the skin.' },
                 { title: 'The Application', desc: 'Release the aromatics.' },
                 { title: 'The Massage', desc: 'Slow, circular pressing.' },
                 { title: 'The Stillness', desc: 'Allow deep restoration.' },
                 { title: 'The Cleanse', desc: 'Gentle, sulfate-free rinse.' }
               ].map((step, i) => (
                 <div key={i} className="group cursor-default">
                    <div className="text-[10px] font-bold text-emerald-400 mb-4 opacity-50 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                    <h4 className="text-xl font-serif text-white mb-3">{step.title}</h4>
                    <p className="text-sm font-light text-stone-400 leading-relaxed">{step.desc}</p>
                 </div>
               ))}
            </div>
            
            <div className="mt-24 text-center">
               <Link to="/product/signature-growth-elixir" className="inline-block border border-white/20 px-12 py-5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-emerald-950 transition-all rounded-sm">
                  Begin the Ritual
               </Link>
            </div>
         </div>
      </section>

      {/* Ingredient Storytelling */}
      <section className="py-32 bg-white">
         <div className="max-w-screen-xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
               <img src={ingredientsImg} alt="Botanical Archive" className="rounded-sm shadow-xl" />
            </div>
            <div className="order-1 lg:order-2">
               <span className="text-[12px] font-bold uppercase tracking-[0.3em] text-emerald-800 mb-8 block">The Archive</span>
               <h2 className="text-4xl md:text-5xl font-serif mb-8 text-emerald-950">Potent. Pure. Proven.</h2>
               <div className="space-y-10">
                  {[
                    { name: "Nigella Sativa", desc: "Our star botanical, cold-pressed to preserve Thymoquinone. A powerful antioxidant." },
                    { name: "Ricinus Communis", desc: "Omega-rich humectant that provides a protective sheath around the hair shaft." },
                    { name: "Rosmarinus Officinalis", desc: "Steam-distilled to capture its invigorating essence. Encourages micro-circulation." }
                  ].map((ing, i) => (
                    <div key={i} className="border-l border-stone-100 pl-8">
                       <h4 className="font-serif text-2xl text-emerald-900 mb-2">{ing.name}</h4>
                       <p className="text-stone-500 font-light leading-relaxed">{ing.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Newsletter Invitation */}
      <section className="py-32 bg-[#f4f4f0]">
         <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-serif mb-6 text-emerald-950 tracking-tight">Join Our Chronicles</h2>
            <p className="text-stone-600 font-light mb-12 text-lg">
               Subscribe to our newsletter for botanical insights and receive 15% off your first acquisition.
            </p>
            <div className="flex max-w-md mx-auto">
               <input 
                  type="email" 
                  placeholder="The Email Address" 
                  className="bg-transparent border-b border-stone-300 py-4 px-2 w-full outline-none focus:border-emerald-800 transition-all font-light" 
               />
               <button className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-900 ml-4 hover:text-emerald-700 transition-colors">
                  Join
               </button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
