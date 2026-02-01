
import React, { useState } from 'react';
import Hero from './components/Hero';
import Comparison from './components/Comparison';
import Benefits from './components/Benefits';
import SocialProof from './components/SocialProof';
import FinalOffer from './components/FinalOffer';
import Guarantee from './components/Guarantee';
import { CHECKOUT_URL } from './constants';

const App: React.FC = () => {
  const [timerExpired, setTimerExpired] = useState(false);

  const handleCheckout = () => {
    window.location.href = CHECKOUT_URL;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500 overflow-x-hidden">
      {/* Premium Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-zinc-900 z-50">
        <div className="h-full bg-gradient-to-r from-orange-600 to-orange-400 transition-all duration-300" style={{ width: '87%' }}></div>
      </div>
      
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-24 md:space-y-32 pb-24 md:pb-32">
        <Hero setTimerExpired={setTimerExpired} />
        <Comparison />
        <Benefits />
        <SocialProof />
        <FinalOffer timerExpired={timerExpired} />
        <Guarantee />
      </main>

      {/* Persistent Mobile CTA - Premium Dark */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-zinc-950/90 backdrop-blur-xl border-t border-white/5 z-40 shadow-2xl">
        <button 
          onClick={handleCheckout}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-xl shadow-[0_4px_20px_rgba(234,88,12,0.3)] transform active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          ⚡ Sim! Quero o Plano Completo
        </button>
      </div>
    </div>
  );
};

export default App;
