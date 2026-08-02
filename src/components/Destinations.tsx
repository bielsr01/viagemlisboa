import React, { useState } from 'react';
import { DESTINATIONS } from '../data/landingData';
import { Destination } from '../types';
import { MapPin, ArrowUpRight, Clock, Check, Sparkles, X } from 'lucide-react';

interface DestinationsProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const Destinations: React.FC<DestinationsProps> = ({ onOpenQuoteModal }) => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  return (
    <section id="destinos" className="py-24 bg-[#060A14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Destinos Selecionados
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
              Lugares Mágicos Que <br />
              <span className="text-gold-gradient">Esperam Por Você</span>
            </h2>
          </div>
          <p className="text-slate-300 font-light max-w-md text-sm sm:text-base">
            Dos mistérios seculares dos palácios de Sintra às praias nobres de Cascais e o charme histórico de Lisboa.
          </p>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((item) => (
            <div
              key={item.id}
              className="group relative h-[440px] rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-500"
              onClick={() => setSelectedDestination(item)}
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

              {/* Top Tag & Duration Badge */}
              <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10">
                <span className="px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                  {item.tag}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-[11px] text-slate-300">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {item.duration}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10 space-y-3 transform group-hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center gap-2 text-xs text-amber-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-wider font-semibold">{item.subtitle}</span>
                </div>

                <h3 className="font-serif-display text-2xl font-bold text-white group-hover:text-amber-100 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 font-light leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#D4AF37]">
                  <span>Ver Detalhes do Roteiro</span>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-slate-950 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#0D1527] border border-[#D4AF37]/40 rounded-3xl overflow-hidden shadow-2xl text-slate-100 z-10">
            <div className="relative h-64 sm:h-80">
              <img
                src={selectedDestination.imageUrl}
                alt={selectedDestination.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1527] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedDestination(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs">
                  {selectedDestination.tag}
                </span>
                <h3 className="font-serif-display text-3xl font-bold text-white mt-2">
                  {selectedDestination.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {selectedDestination.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-200 mb-3">
                  Atrações & Experiências Incluídas:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedDestination.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-[#D4AF37]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    const destTitle = selectedDestination.title;
                    setSelectedDestination(null);
                    onOpenQuoteModal(`Roteiro Personalizado: ${destTitle}`);
                  }}
                  className="flex-1 py-3.5 rounded-xl bg-gold-gradient text-slate-950 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Incluir Este Destino no Meu Orçamento</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
