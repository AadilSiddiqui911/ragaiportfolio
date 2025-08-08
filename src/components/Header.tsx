import React, { useState, useEffect } from 'react';
import { Brain, Menu, X } from 'lucide-react';
import { AuthModal } from './AuthModal';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled 
          ? 'glass-dark border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress bar */}
      <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 transition-all duration-300"
           style={{ width: `${scrollProgress}%` }}></div>
      
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 animate-fade-in magnetic">
            <div className="relative">
              <img 
                src="/logo_white.png" 
                alt="RAG AI Logo" 
                className="h-20 w-auto object-contain -mt-4 -mb-4"
              />
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#problem" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-110">Problem</a>
            <a href="#solution" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-110">Solution</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-110">How It Works</a>
            <a href="#benefits" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-110">Benefits</a>
            <a href="#demo" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-110">Demo</a>
          </nav>

          <button 
            className="hidden md:block glass-button text-white px-6 py-2 rounded-full font-medium magnetic"
            onClick={() => setIsAuthModalOpen(true)}
          >
            Login
          </button>

          <button 
            className="md:hidden text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in glass rounded-2xl mx-4 p-4">
            <nav className="flex flex-col space-y-4">
              <a href="#problem" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:translate-x-2">Problem</a>
              <a href="#solution" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:translate-x-2">Solution</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:translate-x-2">How It Works</a>
              <a href="#benefits" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:translate-x-2">Benefits</a>
              <a href="#demo" className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:translate-x-2">Demo</a>
              <button 
                className="glass-button text-white px-6 py-2 rounded-full font-medium w-fit"
                onClick={() => setIsAuthModalOpen(true)}
              >
                Login
              </button>
            </nav>
          </div>
        )}
      </div>
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  );
};