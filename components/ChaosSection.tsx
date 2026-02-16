
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface VoiceBubble {
  id: number;
  name: string;
  msg: string;
  avatar: string;
  initialX: number;
  initialY: number;
  scatterX: number;
  scatterY: number;
  delay: number;
}

const voices: VoiceBubble[] = [
  { id: 1, name: 'Customer A', msg: "Where is my refund?", avatar: '1', initialX: -150, initialY: -100, scatterX: -400, scatterY: -250, delay: 0 },
  { id: 2, name: 'Customer B', msg: "Claim denied again!", avatar: '2', initialX: 180, initialY: -150, scatterX: 450, scatterY: -300, delay: 0.1 },
  { id: 3, name: 'Customer C', msg: "Hold time is 40 mins!", avatar: '3', initialX: -200, initialY: 100, scatterX: -500, scatterY: 200, delay: 0.2 },
  { id: 4, name: 'Customer D', msg: "Help me please!", avatar: '4', initialX: 150, initialY: 120, scatterX: 400, scatterY: 350, delay: 0.3 },
  { id: 5, name: 'Agent X', msg: "System is slow...", avatar: '5', initialX: 0, initialY: -220, scatterX: 50, scatterY: -450, delay: 0.4 },
  { id: 6, name: 'Customer E', msg: "Policy ID not found?", avatar: '6', initialX: -280, initialY: 0, scatterX: -600, scatterY: -50, delay: 0.5 },
  { id: 7, name: 'Customer F', msg: "Rate increase why?", avatar: '7', initialX: 280, initialY: 40, scatterX: 600, scatterY: 100, delay: 0.6 },
  { id: 8, name: 'Customer G', msg: "I need a supervisor!", avatar: '8', initialX: -100, initialY: 240, scatterX: -200, scatterY: 480, delay: 0.7 },
];

const ChaosSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within this specific section to drive the scattering effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <div 
      ref={sectionRef}
      className="relative h-full w-full flex flex-col items-center justify-center bg-[#faf7f2] overflow-hidden px-6"
    >
      {/* Act Title */}
      <div className="absolute top-16 text-center z-30">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-orange-600/60 text-[10px] font-bold uppercase tracking-[0.6em] mb-4"
        >
          Act II: The Chaos
        </motion.p>
        <h3 className="text-4xl font-bold text-slate-900 tracking-tight italic">The Sea of Voices</h3>
      </div>

      <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
        {/* Main Central Asset */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 w-full flex justify-center"
        >
          <img 
            src="https://raw.githubusercontent.com/Sijie0607/Portfolio-project-call-center/main/The%20challenge%202.png" 
            alt="Chaos Scene" 
            className="max-h-[65vh] w-auto object-contain rounded-[2rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)]"
          />
        </motion.div>

        {/* Floating & Scattering Bubbles */}
        <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
          {voices.map((v) => {
            // Map scroll progress to the movement from initial to scatter position
            const x = useTransform(scrollYProgress, [0.3, 0.7], [v.initialX, v.scatterX]);
            const y = useTransform(scrollYProgress, [0.3, 0.7], [v.initialY, v.scatterY]);
            const opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
            const scale = useTransform(scrollYProgress, [0.3, 0.7], [1, 0.8]);

            return (
              <motion.div
                key={v.id}
                style={{ x, y, opacity, scale }}
                className="absolute pointer-events-auto"
              >
                <div className="group relative">
                  {/* Bubble Content */}
                  <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-full py-3 px-5 shadow-xl flex items-center gap-3 min-w-[180px] hover:border-orange-400 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
                      <img src={`https://i.pravatar.cc/100?u=${v.id}`} className="grayscale brightness-110" alt="avatar" />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-[8px] font-black text-orange-600 tracking-widest uppercase leading-none mb-1">{v.name}</span>
                      <p className="text-slate-600 text-[11px] font-medium italic truncate">"{v.msg}"</p>
                    </div>
                  </div>
                  
                  {/* Visual Wave Decoration */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5 items-end h-3 opacity-20 group-hover:opacity-40 transition-opacity">
                    {[...Array(8)].map((_, i) => (
                      <motion.div 
                        key={i}
                        className="w-0.5 bg-orange-600 rounded-full"
                        animate={{ height: [2, Math.random() * 10 + 2, 2] }}
                        transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <h2 className="text-[25vw] font-black uppercase text-slate-900 tracking-tighter italic">VOICES</h2>
      </div>
      
      {/* Scroll Instruction */}
      <motion.div 
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Scroll to Fragment</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-400 to-transparent" />
      </motion.div>
    </div>
  );
};

export default ChaosSection;
