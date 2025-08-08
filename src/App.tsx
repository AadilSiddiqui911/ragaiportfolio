import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BenefitsSection } from './components/BenefitsSection';
import { DemoSection } from './components/DemoSection';
import { CTASection } from './components/CTASection';
import { useScrollAnimations } from './hooks/useScrollAnimations';

function App() {
  useScrollAnimations();

  return (
    <div className="bg-gray-900 text-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <BenefitsSection />
        <DemoSection />
        <CTASection />
      </main>
    </div>
  );
}

export default App;