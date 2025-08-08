import React from 'react';
import { ArrowRight, Mail, Calendar, Rocket } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="relative py-32 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
              Ready to Transform
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Your Workplace?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join forward-thinking companies that have revolutionized their information access with RAG AI
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="scroll-reveal delay-100 group bg-gradient-to-br from-blue-500/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-400/40 transition-all duration-500 hover:transform hover:scale-105">
            <div className="mb-6">
              <Calendar className="h-12 w-12 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-100 transition-colors duration-300">
              Schedule Demo
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
              See RAG AI in action with your own documents. Our team will show you the possibilities.
            </p>
            <button className="group/btn bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center hover:shadow-lg hover:shadow-blue-500/25">
              Book Demo
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          <div className="scroll-reveal delay-200 group bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-500 hover:transform hover:scale-105">
            <div className="mb-6">
              <Rocket className="h-12 w-12 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-100 transition-colors duration-300">
              Start Free Trial
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
              Try RAG AI risk-free for 30 days. Upload your documents and experience the transformation.
            </p>
            <button className="group/btn bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center hover:shadow-lg hover:shadow-purple-500/25">
              Start Trial
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          <div className="scroll-reveal delay-300 group bg-gradient-to-br from-emerald-500/10 to-cyan-600/10 border border-emerald-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-emerald-400/40 transition-all duration-500 hover:transform hover:scale-105">
            <div className="mb-6">
              <Mail className="h-12 w-12 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-emerald-100 transition-colors duration-300">
              Contact Sales
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
              Discuss custom solutions and enterprise features. Get a personalized quote for your organization.
            </p>
            <button className="group/btn bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center hover:shadow-lg hover:shadow-emerald-500/25">
              Get Quote
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        <div className="scroll-reveal delay-400 text-center">
          <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 backdrop-blur-sm border border-gray-600/50 rounded-3xl p-12">
            <h3 className="text-3xl font-bold mb-6 text-white">
              Join the Knowledge Revolution
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Don't let valuable company knowledge stay buried in documents. 
              Empower your team with instant access to the information they need.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
                <span className="flex items-center">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              <p className="text-gray-400 text-sm">
                Setup in minutes • No credit card required • 30-day free trial
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};