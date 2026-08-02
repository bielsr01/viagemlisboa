import React, { useState, useEffect } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';

interface FloatingWhatsAppProps {
  onOpenQuoteModal: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenQuoteModal }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Floating Desktop & Tablet WhatsApp Badge */}
      <div className="fixed bottom-24 sm:bottom-8 right-6 z-40 flex flex-col items-end gap-2">
        {showTooltip && (
          <div className="relative p-3.5 rounded-2xl bg-[#0D1527] border border-[#D4AF37]/40 shadow-2xl text-slate-100 text-xs max-w-xs animate-bounce gold-glow">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-1 right-1 p-1 text-slate-400 hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <p className="font-semibold text-amber-200">Consultor Online em Lisboa</p>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Olá! Precisa de ajuda com seu pacote para Lisboa? Fale comigo agora!
            </p>
          </div>
        )}

        <button
          onClick={onOpenQuoteModal}
          className="group relative flex items-center gap-3 p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Abrir WhatsApp"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400"></span>
          </span>

          <MessageCircle className="w-7 h-7 fill-slate-950 text-emerald-500" />
          <span className="hidden md:inline text-xs font-bold uppercase tracking-wider pr-2">
            Atendimento VIP
          </span>
        </button>
      </div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#080D1A]/95 backdrop-blur-lg border-t border-[#D4AF37]/30 p-3 shadow-2xl flex items-center justify-between gap-3">
        <div className="flex flex-col pl-2">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Lisboa 2026</span>
          <span className="text-xs font-bold text-[#D4AF37]">Pacotes em 12x Sem Juros</span>
        </div>

        <button
          onClick={onOpenQuoteModal}
          className="px-5 py-2.5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Orçamento WhatsApp</span>
        </button>
      </div>
    </>
  );
};
