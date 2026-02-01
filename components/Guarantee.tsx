
import React from 'react';

const Guarantee: React.FC = () => {
  return (
    <section className="bg-zinc-950 border border-white/5 rounded-[3rem] p-10 md:p-20 flex flex-col md:flex-row items-center gap-12 md:gap-20 shadow-2xl relative overflow-hidden group hover:border-orange-500/30 transition-all duration-500">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/5 blur-[100px] pointer-events-none" />
      
      <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative">
        <div className="absolute inset-0 bg-orange-600 rounded-full blur-[40px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
        <img 
          src="https://img.icons8.com/color/240/000000/verified-badge.png" 
          alt="Garantia" 
          className="w-full h-full object-contain relative z-10 grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>

      <div className="text-center md:text-left space-y-8">
        <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter flex items-center justify-center md:justify-start gap-4">
          <span className="text-orange-500">🛡️</span> GARANTIA BLINDADA
        </h2>
        <p className="text-xl text-zinc-400 leading-relaxed font-medium italic">
          Invista no seu futuro sem <span className="text-white font-black uppercase tracking-widest">nenhum risco</span>. Explore cada vídeo, PDF e bônus por 7 dias inteiros. 
          Se os resultados não forem absurdos, basta um e-mail. Devolvemos cada centavo sem questionar. 
          O compromisso com seu corpo é seu, o <span className="text-orange-600 font-black uppercase underline decoration-2 underline-offset-8">risco financeiro é nosso</span>.
        </p>
        <div className="flex items-center justify-center md:justify-start gap-6 opacity-30">
          <div className="h-[2px] w-24 bg-gradient-to-r from-orange-600 to-transparent"></div>
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.5em]">CorpoFit Premium Quality</span>
          <div className="h-[2px] w-24 bg-gradient-to-l from-orange-600 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
