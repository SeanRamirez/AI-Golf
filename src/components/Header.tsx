import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-green-500 to-blue-600 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SwingAI Pro</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Features</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-green-600 transition-colors duration-200">How It Works</a>
            <a href="#results" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Results</a>
            <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Reviews</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-green-600 transition-colors duration-200">
              Sign In
            </button>
            <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
              Try Free
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a href="#features" className="block text-gray-700 hover:text-green-600">Features</a>
            <a href="#how-it-works" className="block text-gray-700 hover:text-green-600">How It Works</a>
            <a href="#results" className="block text-gray-700 hover:text-green-600">Results</a>
            <a href="#testimonials" className="block text-gray-700 hover:text-green-600">Reviews</a>
            <div className="flex flex-col space-y-2 pt-4">
              <button className="text-gray-700 hover:text-green-600">Sign In</button>
              <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-2 rounded-full">
                Try Free
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;