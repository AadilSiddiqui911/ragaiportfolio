import React from 'react';
import { Brain, Zap, Target, Sparkles } from 'lucide-react';

export const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="relative py-32 bg-gradient-to-b from-gray-800 to-gray-900 animated-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.15),transparent_50%)]"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl animate-float-slow"></div>
      <div className="absolute bottom-40 left-20 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-float"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-6 w-6 text-emerald-400 mr-2 animate-pulse-glow" />
            <span className="text-sm font-medium text-gray-300 uppercase tracking-wider glass px-4 py-2 rounded-full">
              Revolutionary Solution
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 bg-clip-text text-transparent text-shimmer">
              Meet RAG AI
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            An intelligent AI assistant that understands your company's documents 
            and provides instant, accurate answers to employee questions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="scroll-reveal-left">
            <div className="glass-blue rounded-3xl p-12 glass-card">
              <Brain className="h-16 w-16 text-blue-400 mb-8 animate-pulse-glow" />
              <h3 className="text-3xl font-bold mb-6 text-white">
                Intelligent Document Understanding
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                RAG AI doesn't just search—it comprehends. Our advanced AI reads, 
                understands, and interprets your company documents, policies, and 
                guidelines to provide contextually relevant answers.
              </p>
              <div className="space-y-4">
                {[
                  "Natural language processing",
                  "Context-aware responses",
                  "Multi-document analysis"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="scroll-reveal-right delay-200">
            <div className="space-y-8">
              <div className="glass-emerald rounded-2xl p-8 glass-card magnetic">
                <Zap className="h-12 w-12 text-emerald-400 mb-4 animate-pulse-glow" />
                <h4 className="text-2xl font-bold mb-4 text-white">Instant Answers</h4>
                <p className="text-gray-300">
                  Get precise answers in seconds, not hours. RAG AI processes your 
                  questions instantly and provides accurate, company-specific responses.
                </p>
              </div>

              <div className="glass-purple rounded-2xl p-8 glass-card magnetic">
                <Target className="h-12 w-12 text-purple-400 mb-4 animate-pulse-glow" />
                <h4 className="text-2xl font-bold mb-4 text-white">Company-Specific</h4>
                <p className="text-gray-300">
                  Unlike generic AI, RAG AI knows your company's policies, procedures, 
                  and guidelines, providing answers tailored to your organization.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-reveal-scale delay-300 text-center">
          <div className="glass rounded-3xl p-12 glass-card">
            <h3 className="text-3xl font-bold mb-8 text-white">
              Transform Your Workplace
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group magnetic">
                <div className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent mb-4 text-shimmer">
                  10x
                </div>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-500">
                  Faster information retrieval
                </p>
              </div>
              <div className="group magnetic">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-4 text-shimmer">
                  95%
                </div>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-500">
                  Accuracy rate
                </p>
              </div>
              <div className="group magnetic">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-emerald-500 bg-clip-text text-transparent mb-4 text-shimmer">
                  24/7
                </div>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-500">
                  Always available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};