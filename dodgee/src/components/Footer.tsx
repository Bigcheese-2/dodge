import React from 'react';
import { Rocket, Twitter, Send, MessageCircle, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 border-t border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Rocket className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold text-white">MoonDoge</span>
            </div>
            <p className="text-gray-300 max-w-md mb-6">
              The ultimate meme coin that's taking the crypto world by storm. 
              Join our pack of diamond-handed hodlers on the journey to the moon!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-500 hover:bg-blue-400 p-3 rounded-full transition-colors">
                <Twitter className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="bg-blue-600 hover:bg-blue-500 p-3 rounded-full transition-colors">
                <Send className="h-5 w-5 text-white" />
              </a>
              <a href="#" className="bg-purple-600 hover:bg-purple-500 p-3 rounded-full transition-colors">
                <MessageCircle className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-yellow-500 transition-colors">About</a></li>
              <li><a href="#tokenomics" className="text-gray-300 hover:text-yellow-500 transition-colors">Tokenomics</a></li>
              <li><a href="#roadmap" className="text-gray-300 hover:text-yellow-500 transition-colors">Roadmap</a></li>
              <li><a href="#community" className="text-gray-300 hover:text-yellow-500 transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">Whitepaper</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">Audit Report</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">Contract</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">How to Buy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-300">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>by the MoonDoge Community</span>
          </div>
          <p className="text-gray-400 mt-2 text-sm">
            © 2025 MoonDoge. All rights reserved. Always DYOR (Do Your Own Research)
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
          <p className="text-xs text-gray-400 text-center">
            <strong>Disclaimer:</strong> MoonDoge is a meme token created for entertainment purposes. 
            Cryptocurrency investments carry high risk. Please invest responsibly and only what you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;