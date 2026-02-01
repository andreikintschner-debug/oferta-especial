
import React from 'react';
import { CHECKOUT_URL } from '../constants';

interface ExitIntentPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExitIntentPopup: React.FC<ExitIntentPopupProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleCheckout = () => {
    window.location.href = CHECKOUT_URL;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="bg-zinc-900 border border-white/10 rounded-3xl max-w-lg w-full p-10 text-center shadow-[0_0_100px_rgba(0,0,0,1)] relative animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20">
            <span className="text-4xl">⚠️</span>
          </div>
        </div>

        <h2 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase italic leading-none">
          ESPERA! NÃO SAIA <span className="text-orange-500">AGORA...</span>
        </h2>
        
        <p className="text-zinc-400 mb-10 leading-relaxed text-lg">
          Você estava a <span className="font-black text-orange-500 underline decoration-2 underline-offset-4">1 clique</span> de transformar seu corpo em 28 dias. 
          Antes de ir, desbloqueie sua oferta especial:
        </p>

        <button
          onClick={handleCheckout}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white text-xl font-black py-6 rounded-2xl shadow-[0_8px_30px_rgba(234,88,12,0.3)] transform hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-tighter"
        >
          VER OFERTA ESPECIAL
        </button>

        <p className="mt-6 text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-bold">
          ACESSO EXCLUSIVO POR TEMPO LIMITADO
        </p>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
