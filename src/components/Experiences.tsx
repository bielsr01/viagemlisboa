import React from 'react';
import { EXPERIENCES } from '../data/landingData';
import { Sparkles, Utensils, Compass, Wine, Landmark, ShieldCheck } from 'lucide-react';

interface ExperiencesProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const Experiences: React.FC<ExperiencesProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="experiencias" className="py-24 bg-[#080D1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Moments That Last Forever
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
            Experiências Inesquecíveis <br />
            <span className="text-gold-gradient">Para Se Encantar</span>
          </h2>
          <p className="text-slate-300 font-light text-base">
            Vivencie a cultura portuguesa além do turismo tradicional com itinerários sensoriais e gastronômicos exclusivos.
          </p>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="group rounded-3xl bg-glass-card border border-slate-800 hover:border-[#D4AF37]/40 overflow-hidden transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={exp.imageUrl}
                  alt={exp.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1527] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] uppercase font-bold text-amber-300 border border-[#D4AF37]/30">
                  {exp.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-amber-200/80 font-medium flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Incluso em Pacotes Selected
                  </span>
                  <button
                    onClick={() => onOpenQuoteModal(`Experiência: ${exp.title}`)}
                    className="text-xs font-bold text-[#D4AF37] hover:underline"
                  >
                    Quero Incluir →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
