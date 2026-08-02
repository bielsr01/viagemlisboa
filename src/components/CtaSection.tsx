import React from 'react';
import { ArrowRight, MessageCircle, Clock, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';

interface CtaSectionProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative py-28 overflow-hidden bg-[#080D1A]">
      {/* Background Image with Night Cinematic Vibe */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1548705085-101177834f47?q=80&w=2000&auto=format&fit=crop"
          alt="Lisboa Iluminada à Noite com Ponte Vasco da Gama e Tejo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/85 to-[#080D1A]/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Urgency Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold shadow-xl animate-pulse">
          <AlertCircle className="w-4 h-4 text-amber-400" />
          <span>Vagas Limitadas para os Próximos Embarques de 2026</span>
        </div>

        {/* Headline */}
        <h2 className="font-serif-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Sua Próxima Viagem <br />
          <span className="text-gold-gradient italic font-normal">Começa Agora</span>
        </h2>

        {/* Persuasive Copy */}
        <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
          Não deixe o sonho de conhecer Lisboa para depois. Receba uma proposta sob medida em poucos minutos e aproveite as condições especiais de parcelamento em até 12x sem juros.
        </p>

        {/* Giant CTA Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onOpenQuoteModal()}
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-base sm:text-lg uppercase tracking-wider shadow-2xl gold-glow hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5" />
            <span>Solicitar Orçamento no WhatsApp</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Trust Points */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto border-t border-slate-800/80 text-xs text-slate-300 font-medium">
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-4 h-4 text-[#D4AF37]" />
            <span>Resposta em menos de 2 horas</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            <span>Proposta 100% Sem Compromisso</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>Atendimento por Especialista Humano</span>
          </div>
        </div>

      </div>
    </section>
  );
};
