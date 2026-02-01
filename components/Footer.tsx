
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-16 pb-32 md:pb-16 text-center border-t border-white/5">
      <div className="max-w-3xl mx-auto space-y-16">
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-zinc-900/30 p-8 rounded-2xl border border-white/5 opacity-40 grayscale">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Plano Standard</p>
            <p className="text-3xl font-black text-zinc-600 tracking-tighter italic">R$ 9,90</p>
            <p className="text-[10px] text-zinc-700 font-bold uppercase mt-4 tracking-tight">Conteúdo Básico via E-mail</p>
          </div>
          <div className="bg-orange-600/5 p-8 rounded-2xl border-2 border-orange-600/30 shadow-[0_0_40px_rgba(234,88,12,0.1)]">
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-4">Upgrade Pro</p>
            <p className="text-3xl font-black text-white tracking-tighter italic">R$ 14,00</p>
            <p className="text-[10px] text-orange-500 font-black uppercase mt-4 tracking-tight">VIP + R$ 285 EM BÔNUS</p>
          </div>
        </div>

        <div className="space-y-8">
          <p className="text-3xl md:text-5xl font-black text-white leading-[0.9] uppercase tracking-tighter italic">
            "Por que aceitar o básico se o extraordinário custa apenas <span className="text-orange-500">+R$ 4,10</span>?"
          </p>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-4 text-orange-500 font-black uppercase text-xs tracking-[0.4em] hover:text-white transition-all cursor-pointer group"
          >
            QUERO O MEU UPGRADE AGORA ⚡
            <span className="w-12 h-px bg-orange-600 group-hover:w-20 transition-all"></span>
          </button>
        </div>

        <div className="pt-16 space-y-6">
          <div className="flex justify-center gap-12 text-[10px] text-zinc-600 font-black uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Termos</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Suporte</a>
          </div>
          <p className="text-[10px] text-zinc-700 uppercase font-black tracking-widest">
            CORPOFIT PRO © 2024 - PERFORMANCE SEM DESCULPAS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
