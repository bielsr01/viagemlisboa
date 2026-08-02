import React from 'react';
import { Users, ThumbsUp, Calendar, Map, Sparkles } from 'lucide-react';

export const Stats: React.FC = () => {
  const statsList = [
    {
      number: "5.000+",
      label: "Clientes Atendidos",
      sublabel: "Famílias e casais felizes",
      icon: <Users className="w-6 h-6 text-[#D4AF37]" />
    },
    {
      number: "98%",
      label: "Taxa de Satisfação",
      sublabel: "Avaliações 5 estrelas",
      icon: <ThumbsUp className="w-6 h-6 text-[#D4AF37]" />
    },
    {
      number: "12 Anos",
      label: "De Tradição",
      sublabel: "Especialistas em Portugal",
      icon: <Calendar className="w-6 h-6 text-[#D4AF37]" />
    },
    {
      number: "150+",
      label: "Roteiros Exclusivos",
      sublabel: "Experiências sob medida",
      icon: <Map className="w-6 h-6 text-[#D4AF37]" />
    }
  ];

  return (
    <section className="py-16 bg-[#060A14] border-y border-[#D4AF37]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((st, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-2 hover:border-[#D4AF37]/30 transition group">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                {st.icon}
              </div>
              <div className="font-serif-display text-3xl sm:text-4xl font-extrabold text-gold-gradient">
                {st.number}
              </div>
              <div className="text-sm font-bold text-white">
                {st.label}
              </div>
              <div className="text-xs text-slate-400 font-light">
                {st.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
