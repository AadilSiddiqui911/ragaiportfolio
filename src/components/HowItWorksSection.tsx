import React from 'react';
import { Upload, Cpu, MessageSquare, CheckCircle } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Documents",
      description: "Admins securely upload company documents, policies, and guidelines",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: Cpu,
      title: "AI Processing",
      description: "RAG AI analyzes and understands the content using advanced NLP",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: MessageSquare,
      title: "Ask Questions",
      description: "Employees chat naturally with the AI about company topics",
      color: "from-emerald-400 to-emerald-600"
    },
    {
      icon: CheckCircle,
      title: "Get Answers",
      description: "Receive accurate, contextual answers based on company documents",
      color: "from-orange-400 to-orange-600"
    }
  ];

  return (
    <section id="how-it-works" className="relative py-32 bg-gradient-to-b from-gray-900 to-gray-800 animated-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.15),transparent_50%)]"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-40 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-float-slow parallax-slow"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float parallax-medium"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-shimmer">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            Simple setup, powerful results. Get your team connected to company knowledge in minutes
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className={`scroll-reveal-scale delay-${(index + 1) * 100} relative`}>
              <div className="group glass rounded-2xl p-8 glass-card magnetic h-full">
                <div className="mb-6">
                  <div className={`inline-flex p-4 rounded-2xl glass-blue`}>
                    <step.icon className={`h-8 w-8 text-blue-400 animate-pulse-glow`} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-400 mb-2 text-shimmer">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-100 transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-500">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 animate-pulse">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 opacity-70"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="scroll-reveal-scale delay-500">
          <div className="glass-dark rounded-3xl p-12 glass-card">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-6 text-white">
                See It In Action
              </h3>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Watch how RAG AI transforms a simple question into an accurate, 
                company-specific answer in real-time
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="glass-blue rounded-2xl p-6 magnetic">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-500 rounded-full p-2 animate-pulse-glow">
                      <MessageSquare className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-blue-300 font-medium mb-2">Employee asks:</p>
                      <p className="text-white">"What's our remote work policy for engineering teams?"</p>
                    </div>
                  </div>
                </div>
                
                <div className="glass-emerald rounded-2xl p-6 magnetic">
                  <div className="flex items-start space-x-4">
                    <div className="bg-emerald-500 rounded-full p-2 animate-pulse-glow">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-emerald-300 font-medium mb-2">RAG AI responds:</p>
                      <p className="text-white">"According to the Engineering Handbook (Section 4.2), engineering teams can work remotely up to 3 days per week, with mandatory in-office collaboration on Tuesdays and Thursdays..."</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glass-purple rounded-2xl p-8 glass-card">
                <h4 className="text-2xl font-bold mb-6 text-white">Key Benefits</h4>
                <div className="space-y-4">
                  {[
                    "Instant access to company policies",
                    "No more digging through documents", 
                    "Always up-to-date information",
                    "Context-aware responses"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-400 mr-3 animate-pulse" />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};