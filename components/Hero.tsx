
import React, { useState, useEffect } from 'react';
import { CHECKOUT_URL } from '../constants';

interface HeroProps {
  setTimerExpired: (expired: boolean) => void;
}

const Hero: React.FC<HeroProps> = ({ setTimerExpired }) => {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) {
      setTimerExpired(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, setTimerExpired]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCheckout = () => {
    window.location.href = CHECKOUT_URL;
  };

  return (
    <section className="text-center">
      {/* Floating Urgency Badge */}
      <div className="inline-flex items-center gap-3 bg-zinc-900 border border-white/5 text-orange-500 px-6 py-2.5 rounded-full font-black text-xs mb-10 tracking-widest uppercase shadow-2xl">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
        </span>
        OFERTA EXPIRA EM: {formatTime(timeLeft)}
      </div>

      <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase italic leading-[0.9]">
        UPGRADE PARA O <br/>
        <span className="text-orange-600">PLANO COMPLETO</span>
      </h1>
      
      <p className="text-zinc-500 font-bold mb-14 uppercase tracking-[0.3em] text-sm md:text-lg">
        CORPOFIT PRO + TODOS OS BÔNUS EXCLUSIVOS
      </p>

      <div className="bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 md:p-16 shadow-[0_0_80px_rgba(0,0,0,0.5)] relative overflow-hidden glass">
        {/* Discount Ribbon */}
        <div className="absolute top-0 right-0 bg-orange-600 text-white px-12 py-3 transform rotate-45 translate-x-10 translate-y-6 font-black text-xs tracking-widest">
          OFERTA ÚNICA
        </div>

        <div className="space-y-6 mb-12">
          <p className="text-zinc-600 line-through text-2xl font-bold italic tracking-tighter">DE R$ 27,00</p>
          <div className="flex flex-col items-center">
            <span className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2">Por apenas</span>
            <div className="relative">
              <p className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-none">R$ 14,00</p>
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-orange-600/30 blur-sm"></div>
            </div>
          </div>
          <p className="text-orange-500 font-black bg-orange-500/10 border border-orange-500/20 inline-block px-8 py-3 rounded-xl text-lg uppercase tracking-tight italic">
            💰 ECONOMIA DE R$ 13,00
          </p>
        </div>

        <button 
          onClick={handleCheckout}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white text-2xl md:text-3xl font-black py-8 rounded-3xl shadow-[0_15px_40px_rgba(234,88,12,0.3)] transform hover:scale-[1.01] active:scale-95 transition-all uppercase tracking-tighter mb-8"
        >
          ⚡ SIM! QUERO O PLANO COMPLETO
        </button>

        <div className="flex items-center justify-center gap-3 text-zinc-500 font-bold text-xs uppercase tracking-widest">
          <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 15.667c-.77 1.333.192(3 1.732 3z" />
          </svg>
          Upgrade disponível apenas nesta página
        </div>
      </div>
    </section>
  );
};

export default Hero;
