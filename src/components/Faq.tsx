import React, { useState } from 'react';
import { FAQS } from '../data/landingData';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';

export const Faq: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#060A14] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Tire Suas Dúvidas
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-300 font-light text-base">
            Respostas transparentes sobre documentação, pagamentos e planejamento do seu pacote.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0E1729] border-[#D4AF37]/40 shadow-lg'
                    : 'bg-glass-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif-display text-base sm:text-lg font-bold text-white flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full bg-slate-900 border border-slate-700 text-[#D4AF37] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#D4AF37] text-slate-950' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-slate-300 font-light leading-relaxed border-t border-slate-800/60 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
          <p className="text-sm text-slate-300">
            Ainda tem alguma pergunta específica sobre seu grupo ou datas?
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20espec%C3%ADfica%20sobre%20a%20viagem%20para%20Lisboa.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-slate-950 text-xs font-bold uppercase tracking-wider transition duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar com um Consultor pelo WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
