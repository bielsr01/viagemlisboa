import React, { useState } from 'react';
import { X, Send, ShieldCheck, Sparkles, Phone, User, Calendar, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';
import { QuoteFormData } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedPackage?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, preSelectedPackage }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    phone: '',
    destination: 'Lisboa & Sintra (Completo)',
    travelDate: 'Próximos 3 Meses',
    travelers: '2 Pessoas (Casal)',
    selectedPackage: preSelectedPackage || 'Pacote Premium Lisboa Gold',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const messageText = `Olá! Gostaria de um orçamento personalizado para viagem a Lisboa:
📌 *Nome:* ${formData.name}
📱 *WhatsApp:* ${formData.phone}
🏆 *Pacote de Interesse:* ${formData.selectedPackage}
🗺️ *Destino:* ${formData.destination}
📅 *Data Desejada:* ${formData.travelDate}
👥 *Viajantes:* ${formData.travelers}
${formData.message ? `💬 *Observações:* ${formData.message}` : ''}

Aguardo o contato com as melhores opções!`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp in new tab after brief confirmation
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-[#0D1527] border border-[#D4AF37]/30 rounded-2xl shadow-2xl overflow-hidden z-10 text-slate-100 gold-glow">
        {/* Header Bar */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-[#0F192E] via-[#16233B] to-[#0F192E] border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif-display text-xl font-bold text-slate-100">Solicitar Orçamento VIP</h3>
              <p className="text-xs text-amber-200/80">Atendimento prioritário em menos de 2 horas</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="font-serif-display text-2xl font-bold text-white">Solicitação Enviada!</h4>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Você está sendo redirecionado para o WhatsApp de nosso especialista em viagens de luxo...
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-sm font-medium transition"
              >
                Fechar Janela
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                Seu Nome Completo *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="Ex: Dra. Patrícia Alencar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                  WhatsApp com DDD *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-8888"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                  Pacote de Interesse
                </label>
                <select
                  value={formData.selectedPackage}
                  onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
                >
                  <option value="Pacote Premium Lisboa Gold">Pacote Premium Lisboa Gold</option>
                  <option value="Pacote Essencial Lisboa">Pacote Essencial Lisboa</option>
                  <option value="Pacote Experiência Luxo & Quinta">Pacote Experiência Luxo & Quinta</option>
                  <option value="Roteiro 100% Personalizado">Roteiro 100% Personalizado</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                  Previsão da Viagem
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <select
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
                  >
                    <option value="Próximos 30 dias">Próximos 30 dias</option>
                    <option value="Próximos 3 Meses">Próximos 3 Meses</option>
                    <option value="Segundo Semestre 2026">Segundo Semestre 2026</option>
                    <option value="Ano Novo / Férias de Fim de Ano">Ano Novo / Férias de Fim de Ano</option>
                    <option value="Ainda sem data definida">Ainda sem data definida</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                  Nº de Viajantes
                </label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <select
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
                  >
                    <option value="1 Pessoa (Individual)">1 Pessoa (Individual)</option>
                    <option value="2 Pessoas (Casal)">2 Pessoas (Casal)</option>
                    <option value="Família (3 a 4 pessoas)">Família (3 a 4 pessoas)</option>
                    <option value="Grupo de Amigos (5+ pessoas)">Grupo de Amigos (5+ pessoas)</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-1.5">
                Mensagem ou Pedidos Especiais (Opcional)
              </label>
              <textarea
                rows={2}
                placeholder="Ex: Gostaria de incluir degustação de vinhos no Douro e hotel com vista para o Rio Tejo..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-900/80 border border-slate-700 focus:border-[#D4AF37] rounded-xl text-slate-100 text-sm focus:outline-none transition"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gold-gradient text-slate-950 font-bold text-base hover:opacity-95 shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 group transition duration-300"
              >
                <span>Receber Orçamento no WhatsApp</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Seus dados estão protegidos. Atendimento humano, discreto e sem compromisso.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
