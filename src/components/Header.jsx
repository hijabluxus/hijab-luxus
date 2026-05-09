import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-emerald-900">
          Hairnature
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          <Link to="/" className="hover:text-emerald-700 transition-colors">Home</Link>
          <a href="/#about" className="hover:text-emerald-700 transition-colors">About</a>
          <a href="/#benefits" className="hover:text-emerald-700 transition-colors">Benefits</a>
          <Link to="/product/signature-growth-elixir" className="hover:text-emerald-700 transition-colors">Shop</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative p-2 text-stone-600 hover:text-emerald-800 transition-colors">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 py-4 px-4 space-y-4 shadow-lg">
          <Link to="/" className="block text-stone-800 font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <a href="/#about" className="block text-stone-800 font-medium" onClick={() => setIsMenuOpen(false)}>About</a>
          <Link to="/product/signature-growth-elixir" className="block text-stone-800 font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/cart" className="block text-stone-800 font-medium" onClick={() => setIsMenuOpen(false)}>Cart ({cartCount})</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
