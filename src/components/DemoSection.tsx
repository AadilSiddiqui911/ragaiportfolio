import React, { useState } from 'react';
import { MessageSquare, Send, FileText, User, Bot } from 'lucide-react';

export const DemoSection: React.FC = () => {
  const [currentMessage, setCurrentMessage] = useState(0);
  
  const demoMessages = [
    {
      type: 'user',
      message: "What's our vacation policy for full-time employees?",
      timestamp: "2:34 PM"
    },
    {
      type: 'bot',
      message: "According to the Employee Handbook (Section 3.4), full-time employees receive 15 days of paid vacation in their first year, increasing to 20 days after 2 years of service. Vacation requests should be submitted at least 2 weeks in advance through the HR portal.",
      timestamp: "2:34 PM",
      sources: ["Employee Handbook v2.3", "HR Policy Updates 2024"]
    },
    {
      type: 'user',
      message: "How do I set up my development environment for the new React project?",
      timestamp: "2:35 PM"
    },
    {
      type: 'bot',
      message: "Based on the Engineering Setup Guide, here's how to set up your React development environment:\n\n1. Install Node.js v18+ and npm\n2. Clone the repository from our GitLab\n3. Run 'npm install' to install dependencies\n4. Copy .env.example to .env and configure your API keys\n5. Run 'npm run dev' to start the development server\n\nFor troubleshooting, check the Common Issues section in the guide.",
      timestamp: "2:35 PM",
      sources: ["Engineering Setup Guide", "React Project Documentation"]
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % demoMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="demo" className="relative py-32 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(139,92,246,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              See RAG AI in Action
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the power of conversational AI that understands your company's unique context
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-reveal">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-b border-gray-700/50 p-6">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Bot className="h-10 w-10 text-purple-400" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-gray-800"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">RAG AI Assistant</h3>
                    <p className="text-sm text-gray-400">Online • Ready to help</p>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 h-96 overflow-hidden">
                <div className="space-y-6">
                  {demoMessages.slice(0, currentMessage + 1).map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                      <div className={`max-w-xs lg:max-w-sm ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                        <div className={`p-4 rounded-2xl ${
                          msg.type === 'user' 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                            : 'bg-gray-700/50 text-gray-100 border border-gray-600/50'
                        }`}>
                          <p className="text-sm leading-relaxed whitespace-pre-line">{msg.message}</p>
                          {msg.sources && (
                            <div className="mt-3 pt-3 border-t border-gray-600/30">
                              <p className="text-xs text-gray-400 mb-1">Sources:</p>
                              <div className="flex flex-wrap gap-1">
                                {msg.sources.map((source, i) => (
                                  <span key={i} className="text-xs bg-gray-600/30 text-gray-300 px-2 py-1 rounded-full">
                                    <FileText className="h-3 w-3 inline mr-1" />
                                    {source}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1 text-center">{msg.timestamp}</p>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        msg.type === 'user' ? 'order-1 mr-3 bg-blue-500' : 'order-2 ml-3 bg-purple-500'
                      }`}>
                        {msg.type === 'user' ? <User className="h-4 w-4 text-white" /> : <Bot className="h-4 w-4 text-white" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="border-t border-gray-700/50 p-4">
                <div className="flex items-center space-x-3 bg-gray-700/30 rounded-2xl p-3">
                  <MessageSquare className="h-5 w-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Ask anything about your company..."
                    className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                    disabled
                  />
                  <Send className="h-5 w-5 text-purple-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-reveal delay-200 space-y-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 text-white">Key Features</h3>
              <div className="space-y-4">
                {[
                  "Natural language conversation",
                  "Context-aware responses",
                  "Source attribution",
                  "Real-time answers",
                  "Multi-document analysis"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-6 text-white">Use Cases</h3>
              <div className="space-y-4">
                {[
                  "HR policy questions",
                  "Technical documentation",
                  "Compliance guidelines", 
                  "Process procedures",
                  "Company standards"
                ].map((useCase, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                    <span className="text-gray-300">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};