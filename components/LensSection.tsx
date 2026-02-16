
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Search } from 'lucide-react';

const LensSection: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-6 relative bg-[#f5f2ed] overflow-hidden">
      {/* Soft cyan center glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,139,139,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="z-20 text-center mb-12">
        <motion.div 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-700 text-[10px] font-bold uppercase tracking-[0.2em] mb-4"
        >
          <Zap size={12} /> Act III: The Bridge to Clarity
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">The AI Lens</h2>
        <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed font-light">
          We strip away the noise and interpret the human heart behind the words, surfacing intent where there was only chaos.
        </p>
      </div>

      <div className="relative w-full max-w-4xl flex items-center justify-center">
        {/* Scanning Elements */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-full h-full max-w-[550px] max-h-[550px] rounded-full border border-teal-500/5 bg-teal-500/[0.02]" />
          <motion.div 
            animate={{ top: ['20%', '80%', '20%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent absolute z-10"
          />
        </div>

        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-30 w-full max-w-lg"
        >
          <div className="bg-white/90 border border-teal-500/10 rounded-[3rem] p-10 shadow-[0_40px_100px_-20px_rgba(0,139,139,0.15)] backdrop-blur-xl">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 border-2 border-teal-500/20 overflow-hidden shadow-inner p-1">
                   <img src="https://i.pravatar.cc/150?u=customerC" className="rounded-full grayscale contrast-125" alt="Customer C" />
                </div>
                <div>
                  <h4 className="text-slate-900 text-lg font-bold tracking-tight">Customer C</h4>
                  <p className="text-teal-600 font-mono text-[9px] font-black uppercase tracking-widest mt-1">Churn Risk: High</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                <Search size={12} className="text-amber-600" />
                <span className="text-[9px] text-amber-600 font-black uppercase tracking-tighter">Analyzing...</span>
              </div>
            </div>

            <p className="text-slate-700 text-xl italic font-light leading-relaxed mb-12 border-l-4 border-teal-500/20 pl-8">
              "Is my policy renewal going to be affected? I am worried about the price increase after this claim..."
            </p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="p-8 bg-teal-50 rounded-3xl flex gap-6 items-center border border-teal-100 group shadow-sm"
            >
              <div className="bg-teal-600 p-4 rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110">
                <Target size={28} />
              </div>
              <div className="flex-1">
                <span className="block text-[8px] font-black text-teal-600 uppercase tracking-[0.3em] mb-1">AI Recommendation</span>
                <span className="text-slate-900 font-bold text-lg">Detected: Renewal Anxiety</span>
                <div className="flex items-center gap-4 mt-3">
                   <div className="flex-1 h-2 bg-teal-200/50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '94%' }}
                        className="h-full bg-teal-600 shadow-[0_0_10px_rgba(13,148,136,0.3)]"
                        transition={{ duration: 1.5 }}
                      />
                   </div>
                   <p className="text-[10px] text-teal-700 font-mono font-bold">94.2%</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LensSection;
