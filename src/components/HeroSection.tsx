import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-bg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_50%)]"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float parallax-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed parallax-medium"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-3xl animate-float-slow parallax-fast"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/60 rounded-full animate-bounce-subtle"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400/60 rounded-full animate-bounce-subtle delay-300"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-emerald-400/60 rounded-full animate-bounce-subtle delay-500"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="scroll-reveal">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-6 w-6 text-yellow-400 mr-2 animate-pulse-glow" />
            <span className="text-sm font-medium text-gray-300 uppercase tracking-wider glass px-4 py-2 rounded-full">
              The Future of Enterprise Knowledge
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent animate-gradient text-shimmer">
              Chat with Your
            </span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent animate-gradient-shift text-shimmer">
              Company Knowledge
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed glass p-6 rounded-2xl">
            RAG AI transforms how employees access company information. 
            Ask questions, get precise answers from your organization's documents - 
            instantly and accurately.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group glass-button bg-gradient-to-r from-blue-500/80 to-purple-600/80 text-white px-8 py-4 rounded-full font-semibold text-lg magnetic">
              <span className="flex items-center">
                Experience RAG AI
                <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-2 transition-transform duration-500" />
              </span>
            </button>
            
            <button className="group glass text-white px-8 py-4 rounded-full font-semibold text-lg hover:text-blue-400 magnetic">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle glass p-3 rounded-full">
        <ArrowDown className="h-6 w-6 text-blue-400" />
      </div>
    </section>
  );
};