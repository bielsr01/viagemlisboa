import React from 'react';
import { PACKAGES } from '../data/landingData';
import { Check, Sparkles, Star, Hotel, Car, Shield, Gift, Zap, Compass } from 'lucide-react';

interface PackagesProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="pacotes" className="py-24 bg-[#060A14] relative">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Planos Exclusivos 2026
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
            Escolha o Seu Estilo de <br />
            <span className="text-gold-gradient">Viagem dos Sonhos</span>
          </h2>
          <p className="text-slate-300 font-light text-base">
            Opções criadas por especialistas com o melhor custo-benefício, conforto absoluto e facilidade de pagamento em até 12x sem juros.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.isPopular
                  ? 'bg-gradient-to-b from-[#142038] via-[#0E1729] to-[#0A1120] border-2 border-[#D4AF37] shadow-2xl gold-glow-lg -translate-y-2 lg:-translate-y-4'
                  : 'bg-glass-card border border-slate-800 hover:border-[#D4AF37]/30'
              }`}
            >
              {/* Badge if Popular or VIP */}
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-slate-950" />
                  <span>{pkg.badge}</span>
                </div>
              )}

              {/* Card Header */}
              <div className="space-y-4 pt-2">
                <h3 className="font-serif-display text-2xl font-bold text-white">
                  {pkg.name}
                </h3>
                
                <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <span className="text-xs text-slate-400">A partir de</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif-display font-extrabold text-[#D4AF37]">
                      {pkg.priceFrom}
                    </span>
                    <span className="text-xs text-slate-400">/ pessoa</span>
                  </div>
                  <div className="text-xs text-emerald-400 font-semibold pt-1">
                    {pkg.installments}
                  </div>
                </div>

                <div className="inline-block px-3 py-1 rounded-md bg-slate-800/80 text-xs text-amber-200/90 font-medium">
                  ⏱️ Duração: {pkg.duration}
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-4 border-t border-slate-800/80 text-xs text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <Hotel className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span><strong>Hospedagem:</strong> {pkg.hotel}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span><strong>Café da Manhã:</strong> {pkg.breakfast}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Compass className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span><strong>Passeios:</strong> {pkg.tours}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span><strong>Transfer:</strong> {pkg.transfer}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Shield className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span><strong>Seguro Viagem:</strong> {pkg.insurance}</span>
                  </div>

                  {/* Extras */}
                  <div className="pt-2 space-y-2 border-t border-slate-800/50">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
                      Benefícios VIP Incluídos:
                    </span>
                    {pkg.extras.map((extra, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-300">
                        <Gift className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{extra}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={() => onOpenQuoteModal(pkg.name)}
                  className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                    pkg.isPopular
                      ? 'bg-gold-gradient text-slate-950 hover:opacity-95 shadow-xl gold-glow'
                      : 'bg-slate-800 hover:bg-[#D4AF37] text-white hover:text-slate-950 border border-slate-700'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Quero Este Pacote</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
