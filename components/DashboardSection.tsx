
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ChevronRight, Activity, ShieldCheck, Users } from 'lucide-react';

const analytics = [
  { region: 'East Coast', mood: 'Stable', vol: '1.2k', health: 82 },
  { region: 'West Coast', mood: 'Anxious', vol: '2.4k', health: 58 },
  { region: 'Central', mood: 'Satisfied', vol: '0.9k', health: 91 },
  { region: 'International', mood: 'Critical', vol: '3.1k', health: 42 },
];

const DashboardSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 h-full flex flex-col justify-center relative py-20">
      {/* Suble background accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_top_right,#0d9488_0%,transparent_50%)]" />

      <div className="text-center mb-16 relative z-10">
        <motion.p 
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
          className="text-orange-600 text-[10px] font-black uppercase mb-4"
        >
          Act IV: Macro View
        </motion.p>
        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Wisdom from Noise</h2>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
          The storm has been mapped. Individual whispers have become actionable data, letting leadership orchestrate a journey of empathy with total clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* LEFT: Supervisor Asset */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="lg:col-span-5 relative group"
        >
          <div className="relative p-3 bg-white border border-slate-200 rounded-[3rem] shadow-2xl overflow-hidden ring-1 ring-black/5">
            <img 
              src="https://raw.githubusercontent.com/Sijie0607/Portfolio-project-call-center/main/Supervisor.png" 
              alt="Supervisor View" 
              className="w-full h-auto rounded-[2.5rem] brightness-105 contrast-110 grayscale hover:grayscale-0 transition-all duration-1000"
            />
            
            {/* HUD Status Overlay */}
            <div className="absolute top-10 left-10 flex items-center gap-3 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-teal-500/20 shadow-xl">
              <ShieldCheck size={18} className="text-teal-600" />
              <span className="text-[10px] text-slate-900 font-black tracking-widest uppercase">Command Matrix</span>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-8 bg-white/50 border-l-4 border-orange-500 rounded-r-2xl backdrop-blur-sm border-y border-r border-slate-200 shadow-sm"
          >
             <p className="text-slate-600 text-sm italic leading-relaxed">
               "We no longer react to phone queues. We anticipate sentiment. By identifying the anxious before they speak, we protect our brand equity."
             </p>
          </motion.div>
        </motion.div>

        {/* RIGHT: Digital Sentiment Table */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] ring-1 ring-black/5">
            <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <div className="flex items-center gap-4">
                 <div className="bg-orange-600 p-3 rounded-2xl text-white shadow-lg shadow-orange-500/30">
                   <TrendingUp size={24} />
                 </div>
                 <h3 className="text-slate-900 font-black text-sm tracking-[0.1em] uppercase">Sentiment Hub</h3>
               </div>
               <div className="flex items-center gap-3">
                  <Activity size={18} className="text-teal-600" />
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Active Monitoring</span>
               </div>
            </div>

            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] text-slate-400 font-black uppercase tracking-widest border-b border-slate-50">
                    <th className="px-10 py-5">Territory</th>
                    <th className="px-10 py-5">State</th>
                    <th className="px-10 py-5">Performance</th>
                    <th className="px-10 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {analytics.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-all group">
                      <td className="px-10 py-7">
                        <span className="text-slate-900 font-bold text-md">{item.region}</span>
                        <div className="flex items-center gap-2 mt-1.5 opacity-50">
                          <Users size={12} />
                          <p className="text-[9px] font-black uppercase">{item.vol} calls</p>
                        </div>
                      </td>
                      <td className="px-10 py-7">
                         <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase border transition-all ${
                           item.mood === 'Stable' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                           item.mood === 'Anxious' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                           item.mood === 'Satisfied' ? 'bg-teal-50 text-teal-700 border-teal-200' :
                           'bg-red-50 text-red-700 border-red-200'
                         }`}>
                           <div className={`w-1.5 h-1.5 rounded-full ${
                             item.mood === 'Stable' ? 'bg-blue-600' :
                             item.mood === 'Anxious' ? 'bg-orange-600' :
                             item.mood === 'Satisfied' ? 'bg-teal-600' : 'bg-red-600'
                           }`} />
                           {item.mood}
                         </div>
                      </td>
                      <td className="px-10 py-7">
                        <div className="flex items-center gap-5">
                           <div className="flex-1 h-2 bg-slate-100 rounded-full w-28 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.health}%` }}
                                transition={{ duration: 1.5, delay: idx * 0.1 }}
                                className={`h-full ${
                                  item.health > 70 ? 'bg-teal-600' : item.health > 50 ? 'bg-orange-600' : 'bg-red-600'
                                }`}
                              />
                           </div>
                           <span className="text-xs text-slate-900 font-mono font-bold">{item.health}%</span>
                        </div>
                      </td>
                      <td className="px-10 py-7 text-right">
                         <ChevronRight size={18} className="text-slate-300 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center lg:justify-start pt-6">
             <button className="bg-slate-900 text-white font-black py-5 px-12 rounded-2xl text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-slate-800 transition-all active:scale-95">
               Download Report
             </button>
             <button className="border border-slate-200 text-slate-900 font-black py-5 px-12 rounded-2xl text-[10px] uppercase tracking-[0.2em] hover:bg-slate-50 transition-all">
               System Details
             </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardSection;
