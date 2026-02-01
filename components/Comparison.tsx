
import React from 'react';
import { CHECK_ICON, X_ICON } from '../constants';

const Comparison: React.FC = () => {
  return (
    <section className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase italic tracking-tighter leading-none">
          QUALIDADE <span className="text-orange-500">STANDARD</span> VS <span className="text-orange-500">PRO</span>
        </h2>
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">A escolha de quem busca resultados reais</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4 items-center">
        {/* Basic Plan */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-10 md:p-12 opacity-50 transform md:scale-90 origin-right transition-all hover:opacity-70">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="text-lg font-black text-zinc-400 uppercase tracking-widest mb-1">Standard</h3>
              <p className="text-xs text-zinc-600 font-bold uppercase">Entregue via E-mail</p>
            </div>
            <span className="text-3xl font-black text-zinc-500">R$ 9,90</span>
          </div>
          <ul className="space-y-5">
            <li className="flex items-center gap-4 font-bold text-zinc-400 text-sm uppercase tracking-tight">{CHECK_ICON} Vídeos de Treino</li>
            <li className="flex items-center gap-4 font-bold text-zinc-400 text-sm uppercase tracking-tight">{CHECK_ICON} Programa 28 Dias</li>
            <li className="flex items-center gap-4 font-bold text-zinc-700 text-sm uppercase tracking-tight">{X_ICON} PDFs e Planilhas</li>
            <li className="flex items-center gap-4 font-bold text-zinc-700 text-sm uppercase tracking-tight">{X_ICON} 5 Bônus Exclusivos</li>
            <li className="flex items-center gap-4 font-bold text-zinc-700 text-sm uppercase tracking-tight">{X_ICON} Suporte Prioritário</li>
          </ul>
        </div>

        {/* Complete Plan */}
        <div className="bg-zinc-900 border-2 border-orange-600 rounded-[2.5rem] p-10 md:p-14 shadow-[0_0_60px_rgba(234,88,12,0.2)] relative z-10 glass orange-glow">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-8 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] whitespace-nowrap shadow-xl">
            Upgrade Recomendado
          </div>
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-1 italic">PLANO PRO</h3>
              <p className="text-xs text-orange-500 font-bold uppercase">Acesso Imediato ao Pack Completo</p>
            </div>
            <span className="text-4xl font-black text-orange-600">R$ 14,00</span>
          </div>
          <ul className="space-y-6">
            <li className="flex items-center gap-4 font-black text-white text-base uppercase tracking-tight">{CHECK_ICON} Tudo do Plano Básico</li>
            <li className="flex items-center gap-4 font-black text-white text-base uppercase tracking-tight">{CHECK_ICON} 5 Bônus Exclusivos (R$ 285)</li>
            <li className="flex items-center gap-4 font-black text-white text-base uppercase tracking-tight">{CHECK_ICON} PDFs e Planilhas</li>
            <li className="flex items-center gap-4 font-black text-white text-base uppercase tracking-tight">{CHECK_ICON} Suporte Prioritário</li>
          </ul>
        </div>
      </div>

      <div className="text-center">
        <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-orange-600/50 to-orange-400/50">
          <p className="bg-black text-white font-black px-10 py-5 rounded-xl text-xl uppercase tracking-tighter italic border border-white/5">
            Por apenas <span className="text-orange-500">+R$ 4,10</span> você leva o PACOTE COMPLETO
          </p>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
