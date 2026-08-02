import React, { useState, useEffect } from 'react';
import { Compass, PhoneCall, Menu, X, Sparkles, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/landingData';

interface HeaderProps {
  onOpenQuoteModal: (packageName?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Por Que Nós', href: '#por-que-nos' },
    { label: 'Destinos', href: '#destinos' },
    { label: 'Experiências', href: '#experiencias' },
    { label: 'Pacotes', href: '#pacotes' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Dúvidas', href: '#faq' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#080D1A]/90 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3.5 shadow-2xl shadow-black/50' 
          : 'bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center text-slate-950 shadow-md group-hover:scale-105 transition-transform duration-300">
            <Compass className="w-6 h-6 animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif-display text-2xl font-extrabold tracking-wider text-white flex items-center gap-1.5">
              LISSABON
              <span className="text-[10px] uppercase tracking-widest font-sans px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
                LUXURY
              </span>
            </span>
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-medium">
              Viagens de Luxo • Portugal
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-widest text-slate-300 hover:text-[#D4AF37] font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20pacotes%20de%20viagem%20para%20Lisboa.`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800/60 transition"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>(11) 99999-8888</span>
          </a>

          <button
            onClick={() => onOpenQuoteModal()}
            className="relative group overflow-hidden px-5 py-2.5 rounded-full bg-gold-gradient text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300 flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Solicitar Orçamento</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7 text-[#D4AF37]" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D1527] border-b border-[#D4AF37]/30 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-[#D4AF37] py-1 border-b border-slate-800/60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full py-3 rounded-xl bg-gold-gradient text-slate-950 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Solicitar Orçamento no WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
