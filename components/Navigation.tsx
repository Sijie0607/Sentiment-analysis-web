
import React from 'react';
import { JourneyAct } from '../types';
import { Shield, CloudRain, Zap, BarChart3 } from 'lucide-react';

interface NavigationProps {
  activeAct: JourneyAct;
}

const Navigation: React.FC<NavigationProps> = ({ activeAct }) => {
  const steps = [
    { id: JourneyAct.Hero, icon: Shield, label: 'The Storm' },
    { id: JourneyAct.Chaos, icon: CloudRain, label: 'Chaos' },
    { id: JourneyAct.Lens, icon: Zap, label: 'AI Lens' },
    { id: JourneyAct.Dashboard, icon: BarChart3, label: 'Clarity' },
  ];

  return (
    <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-8">
      {steps.map((step) => {
        const Icon = step.icon;
        const isActive = activeAct === step.id;
        return (
          <div key={step.id} className="group relative flex items-center justify-end">
            <span className={`mr-6 text-[10px] font-black tracking-widest uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 ${isActive ? 'text-orange-600' : 'text-slate-400'}`}>
              {step.label}
            </span>
            <div 
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border shadow-sm cursor-pointer
                ${isActive ? 'bg-white border-orange-500 scale-110 shadow-orange-500/10' : 'bg-white/80 border-slate-100 hover:border-slate-300'}`}
              onClick={() => document.getElementById(step.id)?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Icon size={20} className={isActive ? 'text-orange-600' : 'text-slate-300'} />
            </div>
          </div>
        );
      })}
    </nav>
  );
};

export default Navigation;
