import React from 'react';
import { TrendingUp, Users, Shield, Zap, Clock, Target } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Boost Productivity",
      description: "Employees spend less time searching and more time doing meaningful work",
      stats: "40% increase in productivity",
      color: "from-emerald-400 to-emerald-600"
    },
    {
      icon: Users,
      title: "Improve Collaboration",
      description: "Teams stay aligned with consistent access to company information",
      stats: "85% better team alignment",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: Shield,
      title: "Ensure Compliance",
      description: "Always up-to-date with the latest policies and regulations",
      stats: "100% policy compliance",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: Zap,
      title: "Instant Knowledge",
      description: "Get answers in seconds, not hours or days",
      stats: "10x faster than traditional search",
      color: "from-orange-400 to-orange-600"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "RAG AI never sleeps, providing support around the clock",
      stats: "Always available support",
      color: "from-pink-400 to-pink-600"
    },
    {
      icon: Target,
      title: "Precise Answers",
      description: "Get exactly what you need with context-aware responses",
      stats: "95% accuracy rate",
      color: "from-cyan-400 to-cyan-600"
    }
  ];

  return (
    <section id="benefits" className="relative py-32 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Transform Your Business
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            RAG AI delivers measurable results that impact every aspect of your organization
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`scroll-reveal delay-${(index + 1) * 100} group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-emerald-500/50 transition-all duration-500 hover:transform hover:scale-105`}
            >
              <div className="mb-6">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${benefit.color} bg-opacity-20`}>
                  <benefit.icon className={`h-8 w-8 bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-emerald-100 transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 mb-6">
                {benefit.description}
              </p>
              <div className={`text-lg font-semibold bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}>
                {benefit.stats}
              </div>
            </div>
          ))}
        </div>

        <div className="scroll-reveal delay-700">
          <div className="bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 border border-emerald-500/20 rounded-3xl p-12 backdrop-blur-sm">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-6 text-white">
                Real Impact, Real Results
              </h3>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Companies using RAG AI see immediate improvements in efficiency and employee satisfaction
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { value: "50%", label: "Reduction in support tickets" },
                { value: "3hrs", label: "Daily time saved per employee" },
                { value: "90%", label: "Employee satisfaction increase" },
                { value: "2 weeks", label: "Average implementation time" }
              ].map((stat, index) => (
                <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent mb-2 group-hover:from-blue-400 group-hover:to-purple-500 transition-all duration-300">
                    {stat.value}
                  </div>
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};