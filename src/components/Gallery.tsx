import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/landingData';
import { GalleryItem } from '../types';
import { ZoomIn, MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const activeItem = activeItemIndex !== null ? GALLERY_ITEMS[activeItemIndex] : null;

  const handlePrev = () => {
    if (activeItemIndex === null) return;
    setActiveItemIndex((activeItemIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    if (activeItemIndex === null) return;
    setActiveItemIndex((activeItemIndex + 1) % GALLERY_ITEMS.length);
  };

  return (
    <section id="galeria" className="py-24 bg-[#080D1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
            Inspiração Visual
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-white">
            Lisboa Através dos <br />
            <span className="text-gold-gradient">Nossos Olhos</span>
          </h2>
          <p className="text-slate-300 font-light text-base">
            Fotografias cinematográficas dos cenários que esperam por você em sua viagem exclusiva.
          </p>
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveItemIndex(idx)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-[#D4AF37]/50 shadow-xl transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="self-end w-10 h-10 rounded-full bg-slate-950/60 backdrop-blur-md text-[#D4AF37] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
                  <ZoomIn className="w-5 h-5" />
                </div>

                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4">
          <button
            onClick={() => setActiveItemIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-slate-900/80 text-white hover:bg-[#D4AF37] hover:text-slate-950 transition z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-slate-900/80 text-white hover:bg-[#D4AF37] hover:text-slate-950 transition z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center space-y-4 z-10">
            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop";
              }}
              className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-[#D4AF37]/30 shadow-2xl"
            />
            <div className="text-center space-y-1">
              <h4 className="font-serif-display text-2xl font-bold text-white">
                {activeItem.title}
              </h4>
              <p className="text-xs text-amber-300 font-medium">
                📍 {activeItem.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
