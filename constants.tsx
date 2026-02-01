
import React from 'react';
import { BonusItem, SocialProofEvent } from './types';

export const CHECKOUT_URL = "https://pagamento.protocolocorpofit.shop/checkout/v5/Ekcm2FDsBXnlIXieJBhG";

export const BONUS_LIST: BonusItem[] = [
  { id: 1, name: "Protocolo Definição Extrema 14 Dias", value: 67, description: "🎁 Bônus 1" },
  { id: 2, name: "Guia Completo Nutrição Ganho Muscular", value: 97, description: "🎁 Bônus 2" },
  { id: 3, name: "Mentalidade Imparável - Áudio Training", value: 47, description: "🎁 Bônus 3" },
  { id: 4, name: "Treinos Express 7 Minutos", value: 47, description: "🎁 Bônus 4" },
  { id: 5, name: "Guia Fotográfico de Progresso", value: 27, description: "🎁 Bônus 5" },
];

export const SOCIAL_PROOF_EVENTS: SocialProofEvent[] = [
  { name: "João P.", action: "fez upgrade há 3 min", time: "3 min" },
  { name: "Maria S.", action: "garantiu o plano completo", time: "1 min" },
  { name: "Carlos R.", action: "aproveitou a oferta", time: "agora" },
  { name: "Ana B.", action: "fez upgrade há 5 min", time: "5 min" },
  { name: "Roberto M.", action: "garantiu acesso vitalício", time: "2 min" },
  { name: "Fernanda L.", action: "acabou de entrar", time: "agora" },
];

export const CHECK_ICON = (
  <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

export const X_ICON = (
  <svg className="w-5 h-5 text-zinc-600" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);
