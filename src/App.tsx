import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { WhyUs } from './components/WhyUs';
import { Destinations } from './components/Destinations';
import { Experiences } from './components/Experiences';
import { Packages } from './components/Packages';
import { Testimonials } from './components/Testimonials';
import { Stats } from './components/Stats';
import { Gallery } from './components/Gallery';
import { Faq } from './components/Faq';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedPackageForQuote, setSelectedPackageForQuote] = useState<string | undefined>(undefined);

  const handleOpenQuoteModal = (packageName?: string) => {
    setSelectedPackageForQuote(packageName);
    setQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setQuoteModalOpen(false);
    setSelectedPackageForQuote(undefined);
  };

  return (
    <div className="min-h-screen bg-[#050A14] text-slate-100 font-sans selection:bg-[#D4AF37] selection:text-slate-950 overflow-x-hidden">
      {/* Sticky Fixed Navigation Header */}
      <Header onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Trust Logos */}
        <TrustBar />

        {/* Why Choose Us / Value Proposition */}
        <WhyUs />

        {/* Featured Destinations */}
        <Destinations onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Sensory Experiences */}
        <Experiences onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Pricing & Packages */}
        <Packages onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Social Proof & Testimonials */}
        <Testimonials />

        {/* Stats & Accomplishments */}
        <Stats />

        {/* Visual Gallery / Lightbox */}
        <Gallery />

        {/* FAQ Accordion */}
        <Faq />

        {/* Final Conversion Call to Action */}
        <CtaSection onOpenQuoteModal={handleOpenQuoteModal} />
      </main>

      {/* Footer & Privacy */}
      <Footer />

      {/* Interactive WhatsApp Quote Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={handleCloseQuoteModal}
        preSelectedPackage={selectedPackageForQuote}
      />

      {/* Floating & Mobile Sticky WhatsApp Widget */}
      <FloatingWhatsApp onOpenQuoteModal={() => handleOpenQuoteModal()} />
    </div>
  );
}
