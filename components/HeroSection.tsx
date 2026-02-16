
import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIncoming, Activity, ShieldAlert, Cpu, BarChart } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 bg-[#fdfbf7] relative overflow-hidden">
      {/* Subtle organic light gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(249,115,22,0.06)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-4xl text-center z-20 mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-orange-600 font-bold uppercase text-[10px] tracking-[0.6em] mb-4 block"
        >
          Act I: The Frontline Storm
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-7xl font-black mb-6 text-slate-900 tracking-tighter"
        >
          Drowning in the Queue
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-slate-600 max-w-xl mx-auto font-light leading-relaxed"
        >
          In the heart of the claims department, silence is a luxury. Every ring is a life interrupted, every pause a missed performance metric.
        </motion.p>
      </div>

      <div className="relative w-full max-w-4xl flex justify-center items-center h-[55vh]">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 h-full flex justify-center"
        >
          <div className="relative h-full flex items-center justify-center">
            {/* Main Asset Container */}
            <div className="relative h-full w-fit">
              <img 
                src="https://raw.githubusercontent.com/Sijie0607/Portfolio-project-call-center/main/The%20challenge1.png" 
                alt="The Challenge" 
                className="h-full w-auto object-contain rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)]"
              />
              
              {/* ENHANCED COVERING ELEMENT: Larger Technical HUD Status Plate */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
                className="absolute -bottom-4 -right-4 z-40"
              >
                <div className="bg-slate-950 text-white p-6 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] border-[6px] border-[#fdfbf7] flex flex-col gap-4 min-w-[240px]">
                  <div className="flex items-center gap-4">
                    <div className="bg-orange-600 p-3 rounded-xl shadow-lg">
                      <Cpu size={22} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest leading-none mb-1">System Node</span>
                      <span className="text-xs font-bold uppercase tracking-tight">Resource Critical</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-[10px] font-mono font-bold">
                        <span className="text-slate-500 uppercase">Input Latency</span>
                        <span className="text-orange-500">420ms</span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                         <motion.div 
                           initial={{ width: 0 }}
                           whileInView={{ width: '92%' }}
                           transition={{ duration: 1.5, delay: 1 }}
                           className="h-full bg-orange-600"
                         />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                      <BarChart size={14} className="text-slate-400" />
                      <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Buffer Capacity: 8%</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Alert Indicator */}
              <motion.div 
                animate={{ y: [0, -6, 0], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 left-1/4 bg-red-600 text-white px-6 py-2.5 rounded-2xl shadow-2xl font-black text-[10px] uppercase tracking-[0.2em] border-4 border-white z-20"
              >
                Queue Alert
              </motion.div>

              {/* Distress Icon */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/4 -right-12 bg-orange-600 text-white p-6 rounded-full shadow-[0_20px_50px_rgba(234,88,12,0.4)] border-4 border-white z-20"
              >
                <PhoneIncoming size={36} />
              </motion.div>

              {/* Live Signal */}
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-1/4 -left-16 z-30 bg-white shadow-2xl p-5 rounded-3xl border border-slate-100 flex items-center gap-4 ring-1 ring-black/5"
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-orange-600">
                    <Activity size={24} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                </div>
                <div className="flex flex-col">
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Core Status</span>
                   <span className="text-slate-900 font-bold text-sm tracking-tight">Syncing...</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Background Grid Lines */}
        <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 800 400">
             <defs>
               <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5"/>
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#grid)" />
           </svg>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
