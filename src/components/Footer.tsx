import React, { useState } from 'react';
import { Compass, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, ShieldCheck, Lock, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';

export const Footer: React.FC = () => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <footer className="bg-[#04070F] text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-[#D4AF37]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center text-slate-950">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-serif-display text-2xl font-extrabold text-white tracking-wider">
                LISSABON <span className="text-xs text-[#D4AF37] font-sans font-normal uppercase">LUXURY</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Agência de viagens de alto padrão especializada em roteiros VIP, turismo de luxo, hotelaria seleta e atendimento personalizado para Lisboa, Sintra, Cascais e Portugal.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-[#D4AF37] text-emerald-400 flex items-center justify-center transition"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-[#D4AF37] text-amber-300 flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-[#D4AF37] text-blue-400 flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-display text-sm font-bold text-white uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs font-light text-slate-400">
              <li><a href="#por-que-nos" className="hover:text-[#D4AF37] transition">Por Que Viajar Conosco</a></li>
              <li><a href="#destinos" className="hover:text-[#D4AF37] transition">Destinos Selecionados</a></li>
              <li><a href="#experiencias" className="hover:text-[#D4AF37] transition">Experiências VIP</a></li>
              <li><a href="#pacotes" className="hover:text-[#D4AF37] transition">Pacotes de Viagem</a></li>
              <li><a href="#depoimentos" className="hover:text-[#D4AF37] transition">Depoimentos</a></li>
              <li><a href="#galeria" className="hover:text-[#D4AF37] transition">Galeria de Fotos</a></li>
              <li><a href="#faq" className="hover:text-[#D4AF37] transition">Perguntas Frequentes</a></li>
            </ul>
          </div>

          {/* Addresses */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-display text-sm font-bold text-white uppercase tracking-wider">
              Nossos Escritórios
            </h4>
            <div className="space-y-3 text-xs text-slate-400 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">Lisboa (Portugal):</strong>
                  Av. da Liberdade, 245 - 4º Andar, 1250-143 Lisboa
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">São Paulo (Brasil):</strong>
                  Av. Brig. Faria Lima, 3477 - Itaim Bibi, SP
                </div>
              </div>
            </div>
          </div>

          {/* Map Preview Frame */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-display text-sm font-bold text-white uppercase tracking-wider">
              Localização em Lisboa
            </h4>
            <div className="rounded-xl overflow-hidden border border-slate-800 h-36 relative">
              <iframe
                title="Mapa de Lisboa"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.1256910243!2d-9.1481!3d38.7223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1933827d3b0709%3A0x867a5444e21a6e9a!2sAv.%20da%20Liberdade%2C%20Lisboa!5e0!3m2!1spt-BR!2spt!4v1680000000000!5m2!1spt-BR!2spt"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-500"
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar & LGPD */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>© 2026 Lissabon Viagens de Luxo Ltda. Todos os direitos reservados. CNPJ / RNAVT Registrada.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-[#D4AF37] transition"
            >
              Política de Privacidade & LGPD
            </button>
            <span>•</span>
            <a href="#faq" className="hover:text-[#D4AF37] transition">Termos de Uso</a>
          </div>
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#0D1527] border border-[#D4AF37]/30 rounded-2xl max-w-xl p-6 text-slate-200 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-amber-300">
              <Lock className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif-display text-lg font-bold text-white">Política de Privacidade & LGPD</h3>
            </div>

            <p className="text-xs leading-relaxed text-slate-300 font-light">
              A Lissabon respeita integralmente a sua privacidade e cumpre rigorosamente as normas da Lei Geral de Proteção de Dados (LGPD) e do Regulamento Geral sobre a Proteção de Dados da União Europeia (GDPR).
            </p>
            <p className="text-xs leading-relaxed text-slate-300 font-light">
              Os dados fornecidos no formulário de contato são utilizados exclusivamente para a elaboração do seu orçamento de viagem personalizado e atendimento prioritário via WhatsApp. Jamais compartilhamos suas informações com terceiros sem sua expressa autorização.
            </p>

            <div className="pt-2 text-right">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-5 py-2 rounded-xl bg-slate-800 text-xs font-bold hover:bg-slate-700 transition"
              >
                Compreendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
