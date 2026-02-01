
import React from 'react';
import { BONUS_LIST, CHECK_ICON } from '../constants';

const Benefits: React.FC = () => {
  return (
    <section className="space-y-16">
      <div className="text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter uppercase italic leading-none">
          O QUE ESTÁ <span className="text-orange-500">INCLUSO</span> NO UPGRADE:
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2rem] space-y-8 glass">
          <h3 className="text-2xl font-black text-white uppercase tracking-widest border-b border-white/10 pb-4 italic">Recursos Pro</h3>
          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <span className="mt-1">{CHECK_ICON}</span>
              <div>
                <p className="font-black text-white uppercase text-sm tracking-widest">Tudo do Plano Básico</p>
                <p className="text-zinc-500 text-xs font-bold uppercase mt-1">Vídeos e Programa de 28 dias</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-1">{CHECK_ICON}</span>
              <div>
                <p className="font-black text-white uppercase text-sm tracking-widest">PDFs e Planilhas</p>
                <p className="text-zinc-500 text-xs font-bold uppercase mt-1">Materiais exclusivos e editáveis</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-1">{CHECK_ICON}</span>
              <div>
                <p className="font-black text-white uppercase text-sm tracking-widest">Suporte Prioritário</p>
                <p className="text-zinc-500 text-xs font-bold uppercase mt-1">Atendimento focado em seus resultados</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-black border border-white/5 p-10 rounded-[2rem] space-y-6">
          <h3 className="text-2xl font-black text-orange-500 uppercase tracking-widest border-b border-orange-500/20 pb-4 italic">Pacote de Bônus</h3>
          <div className="space-y-4">
            {BONUS_LIST.map((bonus) => (
              <div key={bonus.id} className="flex justify-between items-center group cursor-default">
                <span className="text-zinc-400 group-hover:text-white transition-colors font-bold uppercase text-xs tracking-widest">
                  {bonus.description.split(':')[0]}: <span className="text-zinc-200">{bonus.name}</span>
                </span>
                <span className="text-orange-500 font-black text-sm">R$ {bonus.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
