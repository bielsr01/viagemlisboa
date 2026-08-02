import React from 'react';
import { Headset, Sliders, Hotel, Landmark, CreditCard, Sparkles, ShieldAlert, Award } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      icon: <Headset className="w-8 h-8 text-[#D4AF37]" />,
      title: "Atendimento Exclusivo 24/7",
      description: "Consultores VIP dedicados do planejamento até o retorno da viagem. Suporte imediato em português diretamente por WhatsApp."
    },
    {
      icon: <Sliders className="w-8 h-8 text-[#D4AF37]" />,
      title: "Roteiros 100% Personalizados",
      description: "Desenhamos cada itinerário de acordo com seu ritmo, preferências gastronômicas, datas e desejos especiais."
    },
    {
      icon: <Hotel className="w-8 h-8 text-[#D4AF37]" />,
      title: "Hotéis 5★ e Charme Incomparável",
      description: "Parcerias diretas com os hotéis mais cotados de Lisboa, Sintra e Cascais, garantindo mimos e upgrades de categoria sob consulta."
    },
    {
      icon: <Landmark className="w-8 h-8 text-[#D4AF37]" />,
      title: "Passeios VIP Sem Filas",
      description: "Acesso preferencial no Palácio da Pena, Castelo de São Jorge e atrações históricas com guias locais experientes."
    },
    {
      icon: <CreditCard className="w-8 h-8 text-[#D4AF37]" />,
      title: "Parcelamento Sem Juros",
      description: "Facilidade de pagamento em até 12x sem juros no cartão de crédito ou condições diferenciadas com desconto no Pix."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-[#D4AF37]" />,
      title: "Consultoria Pré e Pós Viagem",
      description: "Apoio completo para emissão de seguros, chip internacional, reservas em restaurantes badalados e autorizações de entrada."
    }
  ];

  return (
    <section id="por-que-nos" className="py-24 bg-[#080D1A] relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>Padrão Internacional de Excelência</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
            Por Que Escolher a <span className="text-gold-gradient">Lissabon</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-light">
            Cuidamos de cada detalhe com rigor, sensibilidade e a sofisticação que uma viagem a Lisboa merece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-2xl bg-glass-card border border-slate-800 hover:border-[#D4AF37]/40 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl group-hover:bg-[#D4AF37]/15 transition-colors" />

              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-[#D4AF37]/30 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>

              <h3 className="font-serif-display text-xl font-bold text-white mb-3 group-hover:text-amber-200 transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
