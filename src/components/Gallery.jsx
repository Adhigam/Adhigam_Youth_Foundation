import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Shapes, Smile, X, ChevronLeft, ChevronRight } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import Reveal from './Reveal';
import SwipeTrack from './SwipeTrack';

const tagStyles = {
  secondary: 'bg-secondary text-navy',
  teal: 'bg-teal text-white',
  primary: 'bg-primary text-navy',
};

const Gallery = () => {
  const { gallery } = siteContent;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = gallery.items;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, items.length]);

  const activeImage = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section id="gallery" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream relative overflow-hidden">
      <Camera strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 right-3 sm:top-12 sm:right-8 text-primary/[0.08] -rotate-12 pointer-events-none select-none z-0" />
      <Shapes strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-8 left-3 sm:bottom-12 sm:left-8 text-secondary/[0.24] rotate-12 pointer-events-none select-none z-0" />
      <Smile strokeWidth={1.3} className="w-20 h-20 sm:w-32 sm:h-32 absolute top-10 left-4 sm:top-14 sm:left-12 text-teal-dark/[0.16] -rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-soft text-teal-dark border border-teal/25 font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
            <Camera size={13} className="text-teal-dark" />
            {gallery.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {gallery.headingPrefix} <span className="text-teal-dark">{gallery.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{gallery.subtitle}</p>
        </Reveal>

        <SwipeTrack itemCount={items.length} desktopClassName="md:grid md:grid-cols-3 md:gap-7">
          {items.map((img, index) => (
            <Reveal
              key={img.title}
              delay={index * 80}
              className="snap-start shrink-0 w-[84%] min-[340px]:w-[calc(50%-6px)] md:w-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${img.title}`}
                className="relative group rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-[0_14px_38px_rgba(30,27,58,0.09)] h-48 sm:h-60 md:h-80 w-full cursor-pointer border-[3px] sm:border-4 border-white text-left block focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    img.src.includes('theater') ? 'object-[center_26%]' : 'object-center'
                  } transition-transform duration-700 group-hover:scale-110`}
                />
                <span className={`absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[9.5px] sm:text-xs font-extrabold shadow-md ${tagStyles[img.variant] || tagStyles.secondary}`}>
                  {img.tag}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-transparent opacity-85 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 sm:p-7">
                  <h3 className="text-xs sm:text-xl font-extrabold text-white mb-0.5 sm:mb-1 md:translate-y-3 md:group-hover:translate-y-0 transition-transform duration-300">
                    {img.title}
                  </h3>
                  <p className="text-white/85 text-[10px] sm:text-sm md:translate-y-3 md:group-hover:translate-y-0 transition-transform duration-300 delay-75 line-clamp-2">
                    {img.desc}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </SwipeTrack>
      </div>

      {/* Gallery Image Lightbox Modal */}
      {activeImage &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-navy/80 backdrop-blur-sm" onClick={() => setSelectedIndex(null)} />
            <div className="relative z-10 w-full max-w-4xl bg-cream rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-2xl border border-white/60">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image viewer"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 rounded-full bg-white/95 text-navy hover:bg-primary hover:text-white transition-colors shadow-md"
              >
                <X size={18} />
              </button>

              <div className="relative bg-navy flex items-center justify-center">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="max-h-[72vh] w-full object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex - 1 + items.length) % items.length)}
                      aria-label="Previous image"
                      className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 text-navy hover:bg-primary hover:text-white flex items-center justify-center shadow-lg transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                      aria-label="Next image"
                      className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 text-navy hover:bg-primary hover:text-white flex items-center justify-center shadow-lg transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 bg-cream">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-extrabold mb-1.5 ${tagStyles[activeImage.variant] || tagStyles.secondary}`}>
                    {activeImage.tag}
                  </span>
                  <h3 className="text-base sm:text-xl font-extrabold text-navy">{activeImage.title}</h3>
                  <p className="text-xs sm:text-sm text-muted">{activeImage.desc}</p>
                </div>
                <span className="text-xs font-bold text-muted bg-white px-3 py-1 rounded-full border border-navy/10">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Gallery;
