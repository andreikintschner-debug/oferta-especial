
import React, { useState, useEffect } from 'react';
import { CHECK_ICON, CHECKOUT_URL } from '../constants';

interface FinalOfferProps {
  timerExpired: boolean;
}

const FinalOffer: React.FC<FinalOfferProps> = ({ timerExpired }) => {
  const [timeLeft, setTimeLeft] = useState(375); // 06:15 in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `[${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}]`;
  };

  const handleCheckout = () => {
    window.location.href = CHECKOUT_URL;
  };

  return (
    <section className="bg-black rounded-[4rem] p-10 md:p-24 text-center text-white relative border-2 border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-orange-600 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-orange-900 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 space-y-12">
        <div className="inline-flex items-center bg-orange-600 text-white px-10 py-3 rounded-full font-black text-sm tracking-widest shadow-[0_0_30px_rgba(234,88,12,0.4)] animate-pulse uppercase">
          {formatTime(timeLeft)} RESTANTES
        </div>

        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
          GARANTA SEU <br/> <span className="text-orange-600">PLANO PRO:</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
          {[
            "Tudo do Plano Básico",
            "Protocolo Definição Extrema 14 Dias",
            "Guia Completo de Nutrição",
            "Mentalidade Imparável",
            "Treino Express 7 Minutos",
            "Guia Fotográfico",
            "PDFs e Planilhas",
            "Suporte Prioritário"
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 backdrop-blur-md group hover:bg-white/10 transition-all">
              <span className="transform group-hover:scale-125 transition-transform">{CHECK_ICON}</span>
              <span className="text-xs font-black uppercase tracking-widest text-zinc-300 group-hover:text-white">{item}</span>
            </div>
          ))}
        </div>

        <div className="space-y-4 pt-10">
          <p className="text-zinc-600 font-black uppercase tracking-[0.4em] text-xs">VALOR DE MERCADO: R$ 312,90</p>
          <p className="text-zinc-800 line-through text-4xl font-black italic tracking-tighter opacity-50">DE R$ 27,00</p>
          <div className="flex flex-col items-center">
            <p className="text-orange-500 font-black text-sm uppercase tracking-[0.3em] mb-4">Invista apenas:</p>
            <div className="relative">
                <p className="text-8xl md:text-[10rem] font-black text-white leading-none tracking-tighter">R$ 14,00</p>
                <div className="absolute -bottom-4 left-0 w-full h-2 bg-orange-600 blur-md"></div>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto pt-10">
          <button 
            onClick={handleCheckout}
            className="group w-full bg-orange-600 hover:bg-orange-500 text-white text-2xl md:text-4xl font-black py-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(234,88,12,0.5)] transform hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-tighter relative overflow-hidden"
          >
            <span className="relative z-10">⚡ QUERO O MEU UPGRADE AGORA</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] transition-transform" />
          </button>
        </div>

        {/* Trust Badges - Minimalist Dark */}
        <div className="flex flex-wrap justify-center items-center gap-12 pt-12 border-t border-white/5">
          <div className="flex items-center gap-3 text-[10px] font-black uppercase text-zinc-500 tracking-widest">
            <svg className="w-5 h-5 text-zinc-700" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05l-4.293 4.293a1 1 0 01-1.414 0l-4.293-4.293a1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.789l1.599.8L9 4.323V3a1 1 0 011-1z" /></svg>
            Pagamento Seguro
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase text-zinc-500 tracking-widest">
            <svg className="w-5 h-5 text-zinc-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Acesso Imediato
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase text-zinc-500 tracking-widest">
            <svg className="w-5 h-5 text-zinc-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Garantia 7 Dias
          </div>
        </div>

        <p className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em]">
          OFERTA EXCLUSIVA PARA ESTA SESSÃO. AO SAIR, O LINK IRÁ EXPIRAR.
        </p>
      </div>
    </section>
  );
};

export default FinalOffer;
