import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-2xl font-bold text-white mb-6">Hairnature</div>
            <p className="text-sm leading-relaxed">
              Natural hair care powered by the ancient wisdom of Black Seed Oil. Restore, nourish, and grow with the purest botanical ingredients.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="text-sm space-y-4">
              <li>Email: hello@hairnature.co</li>
              <li>Social: @HairnatureOfficial</li>
              <li>123 Botanical Way, Nature's Valley, CA</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Shop</h4>
            <ul className="text-sm space-y-4">
              <li><Link to="/product/signature-growth-elixir" className="hover:text-white transition-colors">Signature Growth Elixir</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">View Cart</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Join our Newsletter</h4>
            <p className="text-xs mb-4">Get exclusive hair care tips and early access to new products.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-stone-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-emerald-500 text-white placeholder-stone-500" 
              />
              <button className="bg-emerald-800 text-white px-4 py-2 rounded-r-lg hover:bg-emerald-700 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 text-center text-xs">
          &copy; {new Date().getFullYear()} Hairnature. All rights reserved.
          <div className="mt-2 space-x-4">
            <Link to="/" className="hover:text-white">Privacy Policy</Link>
            <Link to="/" className="hover:text-white">Terms of Service</Link>
            <Link to="/" className="hover:text-white">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
