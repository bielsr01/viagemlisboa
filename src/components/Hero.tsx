import React from 'react';
import { Star, ArrowRight, ShieldCheck, Clock, Award, Sparkles, CheckCircle, Flame, Wine, Compass } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#080D1A]">
      {/* Background Image Layer with Parallax & Depth Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop"
          alt="Lisboa ao Pôr do Sol com Elétrico e Ponte 25 de Abril"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Layered Gradient Overlays for Luxury Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/70 to-[#080D1A]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/85 to-transparent" />
        
        {/* Subtle Ambient Golden Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Content (Left Side) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Trust Rating Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-glass border border-[#D4AF37]/30 text-amber-200 text-xs sm:text-sm font-medium shadow-xl">
              <div className="flex items-center text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-white font-semibold">Mais de 5.000 viajantes atendidos</span>
              <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15]">
              Descubra Lisboa <br />
              <span className="text-gold-gradient italic font-normal">Como Você Sempre Sonhou</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
              Pacotes exclusivos, hotéis 5★ selecionados, roteiros personalizados e atendimento completo em português para transformar sua viagem em uma experiência inesquecível.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onOpenQuoteModal()}
                className="relative group overflow-hidden px-8 py-4 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-base uppercase tracking-wider shadow-2xl gold-glow hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <span>Quero Meu Orçamento</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <a
                href="#pacotes"
                className="px-8 py-4 rounded-full bg-glass-light hover:bg-slate-800/80 border border-white/20 text-white font-semibold text-base text-center transition duration-300 hover:border-[#D4AF37]/50"
              >
                Ver Pacotes Exclusivos
              </a>
            </div>

            {/* Animated Value Proposition Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Atendimento Personalizado</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Parcelamento em 12x</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Suporte Completo 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-medium">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Segurança e Garantia VIP</span>
              </div>
            </div>

          </div>

          {/* Floating Highlight Card (Right Side) */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="relative p-6 rounded-3xl bg-glass-card border border-[#D4AF37]/30 shadow-2xl space-y-5 animate-float gold-glow">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400 animate-bounce" />
                  <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">Temporada 2026</span>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Embarques Abertos
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                    <Wine className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif-display text-base font-bold text-white">Lisboa & Sintra Gold</h4>
                    <p className="text-xs text-slate-400">Hotéis 5★ + Degustações & Guias</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5 text-slate-300">
                  <div className="flex justify-between">
                    <span>Acomodação:</span>
                    <strong className="text-white">Avenida da Liberdade 5★</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Passeios:</span>
                    <strong className="text-white">Sintra VIP + Veleiro no Tejo</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Apartir de:</span>
                    <strong className="text-[#D4AF37] text-sm font-bold">R$ 582,50 /mês</strong>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenQuoteModal("Pacote Premium Lisboa Gold")}
                className="w-full py-3 rounded-xl bg-gold-gradient text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition"
              >
                Garantir Proposta Exclusiva
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Resposta imediata pelo WhatsApp</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
