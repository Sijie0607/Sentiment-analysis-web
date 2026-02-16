
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import HeroSection from './components/HeroSection';
import ChaosSection from './components/ChaosSection';
import LensSection from './components/LensSection';
import DashboardSection from './components/DashboardSection';
import Navigation from './components/Navigation';
import { JourneyAct } from './types';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeAct, setActiveAct] = useState<JourneyAct>(JourneyAct.Hero);
  
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveAct(entry.target.id as JourneyAct);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth bg-[#fdfbf7]"
    >
      <Navigation activeAct={activeAct} />
      
      <section id="hero" className="h-screen w-full snap-start overflow-hidden border-b border-slate-200/50">
        <HeroSection />
      </section>

      <section id="chaos" className="h-screen w-full snap-start overflow-hidden bg-[#faf7f2] border-b border-slate-200/50">
        <ChaosSection />
      </section>

      <section id="lens" className="h-screen w-full snap-start overflow-hidden bg-[#f5f2ed] border-b border-slate-200/50">
        <LensSection />
      </section>

      <section id="dashboard" className="h-screen w-full snap-start overflow-hidden bg-[#fdfbf7] flex items-center justify-center">
        <DashboardSection />
      </section>

      {/* Progress Indicator */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-slate-200 z-50">
        <motion.div 
          className="h-full bg-orange-500 origin-left shadow-[0_0_10px_rgba(249,115,22,0.3)]"
          initial={{ scaleX: 0 }}
          style={{ 
            scaleX: activeAct === JourneyAct.Hero ? 0.25 : 
                    activeAct === JourneyAct.Chaos ? 0.5 : 
                    activeAct === JourneyAct.Lens ? 0.75 : 1 
          }}
          transition={{ type: 'spring', stiffness: 50 }}
        />
      </div>
    </div>
  );
};

export default App;
