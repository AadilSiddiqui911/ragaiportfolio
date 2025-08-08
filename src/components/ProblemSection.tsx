import React from 'react';
import { Search, Clock, Citrus as Frustrated, HelpCircle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="relative py-32 bg-gradient-to-b from-gray-900 to-gray-800 animated-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent text-shimmer">
              The Problem
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto glass p-6 rounded-2xl">
            Employees waste countless hours searching for company information, 
            while critical knowledge remains buried in documents
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Search,
              title: "Lost in Documents",
              description: "Employees spend hours searching through countless files and documents",
              delay: "delay-100",
              color: "glass-blue"
            },
            {
              icon: Clock,
              title: "Time Wasted",
              description: "Productivity drops as workers struggle to find relevant information",
              delay: "delay-200",
              color: "glass-purple"
            },
            {
              icon: Frustrated,
              title: "Frustrated Teams",
              description: "Team morale suffers when simple questions take forever to answer",
              delay: "delay-300",
              color: "glass-emerald"
            },
            {
              icon: HelpCircle,
              title: "Knowledge Gaps",
              description: "Critical company knowledge becomes inaccessible and underutilized",
              delay: "delay-400",
              color: "glass"
            }
          ].map((problem, index) => (
            <div 
              key={index} 
              className={`scroll-reveal-scale ${problem.delay} group ${problem.color} rounded-2xl p-8 glass-card magnetic`}
            >
              <div className="mb-6">
                <div className="relative inline-block">
                  <problem.icon className="h-12 w-12 text-red-400 group-hover:text-red-300 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-red-400/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-100 transition-colors duration-500">
                {problem.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-500">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 scroll-reveal delay-500 text-center">
          <div className="glass-dark rounded-3xl p-12 glass-card">
            <h3 className="text-3xl font-bold mb-6 text-white">
              The Cost of Inefficiency
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="magnetic">
                <div className="text-4xl font-bold text-red-400 mb-2 text-shimmer">40%</div>
                <p className="text-gray-300">Time wasted searching</p>
              </div>
              <div className="magnetic">
                <div className="text-4xl font-bold text-orange-400 mb-2 text-shimmer">$2.5M</div>
                <p className="text-gray-300">Annual productivity loss</p>
              </div>
              <div className="magnetic">
                <div className="text-4xl font-bold text-yellow-400 mb-2 text-shimmer">85%</div>
                <p className="text-gray-300">Knowledge underutilized</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};