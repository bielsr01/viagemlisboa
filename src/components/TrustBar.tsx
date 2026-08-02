import React from 'react';
import { TRUST_LOGOS } from '../data/landingData';
import { Shield, Award, CheckCircle, Star } from 'lucide-react';

export const TrustBar: React.FC = () => {
  return (
    <section className="py-10 bg-[#060A14] border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-widest text-slate-400 font-semibold mb-6">
          Garantia de Qualidade & Parceiros Internacionais Certificados
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
          {TRUST_LOGOS.map((item, idx) => (
            <div 
              key={idx}
              className="px-4 py-3 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-[#D4AF37]/40 text-center space-y-1 transition group"
            >
              <div className="text-xs font-serif-display font-bold text-slate-300 group-hover:text-[#D4AF37] transition-colors">
                {item.name}
              </div>
              <div className="text-[10px] text-slate-500 font-medium tracking-tight">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
