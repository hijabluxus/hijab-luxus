import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'luxury-blur border-b border-stone-200 py-4' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Navigation - Left */}
        <nav className="hidden md:flex space-x-10 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-600">
          <Link to="/" className="hover:text-emerald-900 transition-colors">Archive</Link>
          <a href="/#ritual" className="hover:text-emerald-900 transition-colors">The Ritual</a>
          <a href="/#provenance" className="hover:text-emerald-900 transition-colors">Provenance</a>
        </nav>

        {/* Logo - Center */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-2xl font-serif tracking-tighter text-emerald-950">
          Hairnature
        </Link>

        {/* Actions - Right */}
        <div className="flex items-center space-x-6">
          <Link to="/cart" className="relative p-2 text-stone-800 hover:text-emerald-900 transition-colors group">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-0 right-0 bg-emerald-900 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          
          <button 
            className="md:hidden p-2 text-stone-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
          
          <Link to="/product/signature-growth-elixir" className="hidden md:block text-[11px] font-bold uppercase tracking-[0.2em] bg-emerald-900 text-white px-6 py-3 rounded-sm hover:bg-emerald-800 transition-all">
            Acquire
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[73px] bg-[#fbfbf8] z-40 md:hidden flex flex-col items-center justify-center space-y-12"
          >
            <Link to="/" className="text-3xl font-serif">The Archive</Link>
            <a href="/#ritual" className="text-3xl font-serif">The Ritual</a>
            <a href="/#provenance" className="text-3xl font-serif">Provenance</a>
            <Link to="/cart" className="text-3xl font-serif">Your Acquisitions ({cartCount})</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
