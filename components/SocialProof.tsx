
import React from 'react';
import { SOCIAL_PROOF_EVENTS } from '../constants';

const SocialProof: React.FC = () => {
  return (
    <section className="overflow-hidden py-10">
      {/* Premium Ticker */}
      <div className="relative flex items-center bg-zinc-900/50 border-y border-white/5 py-8 mb-16">
         <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-[#050505] to-transparent z-10" />
         <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-[#050505] to-transparent z-10" />
         
         <div className="animate-ticker">
           {[...SOCIAL_PROOF_EVENTS, ...SOCIAL_PROOF_EVENTS].map((event, idx) => (
             <div 
              key={idx} 
              className="flex items-center gap-6 px-12 whitespace-nowrap"
             >
               <div className="w-12 h-12 rounded-full bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500 font-black text-base shadow-[0_0_15px_rgba(234,88,12,0.1)]">
                 {event.name.charAt(0)}
               </div>
               <div className="space-y-0.5">
                 <p className="text-sm font-black text-white uppercase tracking-tight">{event.name} <span className="font-bold text-zinc-500 ml-1 italic lowercase">{event.action}</span></p>
                 <div className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-orange-500 rounded-full animate-pulse"></span>
                    <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest">{event.time}</p>
                 </div>
               </div>
               <div className="w-px h-8 bg-white/5 mx-6" />
             </div>
           ))}
         </div>
      </div>

      {/* Stats - Grid Pro */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-6 bg-zinc-900 border border-white/5 p-8 rounded-3xl shadow-2xl hover:border-orange-500/30 transition-all group">
          <div className="text-4xl grayscale group-hover:grayscale-0 transition-all">🔥</div>
          <div>
            <p className="text-2xl font-black text-white tracking-tighter uppercase italic">28 ALUNOS</p>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mt-1">Iniciaram o upgrade hoje</p>
          </div>
        </div>
        <div className="flex items-center gap-6 bg-zinc-900 border border-white/5 p-8 rounded-3xl shadow-2xl hover:border-orange-500/30 transition-all group">
          <div className="text-4xl grayscale group-hover:grayscale-0 transition-all">⚡</div>
          <div>
            <p className="text-2xl font-black text-white tracking-tighter uppercase italic">87% TAXA</p>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mt-1">De satisfação no plano pro</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
