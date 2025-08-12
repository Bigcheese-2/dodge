import React, { useState } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Rocket className="h-8 w-8 text-yellow-500" />
            <span className="text-2xl font-bold text-white">MoonDoge</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-white hover:text-yellow-500 transition-colors">About</a>
            <a href="#tokenomics" className="text-white hover:text-yellow-500 transition-colors">Tokenomics</a>
            <a href="#roadmap" className="text-white hover:text-yellow-500 transition-colors">Roadmap</a>
            <a href="#community" className="text-white hover:text-yellow-500 transition-colors">Community</a>
            <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-6 py-2 rounded-full font-bold hover:from-yellow-400 hover:to-orange-400 transition-all transform hover:scale-105">
              Buy Now
            </button>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-yellow-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/95">
              <a href="#about" className="block px-3 py-2 text-white hover:text-yellow-500">About</a>
              <a href="#tokenomics" className="block px-3 py-2 text-white hover:text-yellow-500">Tokenomics</a>
              <a href="#roadmap" className="block px-3 py-2 text-white hover:text-yellow-500">Roadmap</a>
              <a href="#community" className="block px-3 py-2 text-white hover:text-yellow-500">Community</a>
              <button className="w-full mt-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-6 py-2 rounded-full font-bold">
                Buy Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;