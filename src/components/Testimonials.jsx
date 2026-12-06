import React, { useState } from 'react';
import { Quote, MessageCircleHeart, ChevronDown } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import Reveal from './Reveal';
import SwipeTrack from './SwipeTrack';

const avatarRingStyles = {
  secondary: 'ring-secondary',
  teal: 'ring-teal',
  primary: 'ring-primary',
};

const roleBadgeStyles = {
  secondary: 'bg-cream text-primary',
  teal: 'bg-teal-soft text-teal-dark',
  primary: 'bg-cream text-primary',
};

const Testimonials = () => {
  const { testimonials } = siteContent;
  const [expanded, setExpanded] = useState({});

  const toggleQuote = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section className="lazy-section py-12 sm:py-16 md:py-28 bg-cream-soft relative overflow-hidden">
      <Quote className="w-28 h-28 sm:w-40 sm:h-40 absolute text-primary/[0.08] top-6 left-3 sm:top-12 sm:left-8 z-0 rotate-12 pointer-events-none" />
      <Quote className="w-24 h-24 sm:w-36 sm:h-36 absolute text-secondary/[0.24] bottom-6 right-3 sm:bottom-12 sm:right-8 z-0 -rotate-12 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-navy/10 shadow-sm">
            <MessageCircleHeart size={13} className="text-primary" />
            {testimonials.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {testimonials.headingPrefix} <span className="text-primary">{testimonials.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{testimonials.subtitle}</p>
        </Reveal>

        {/* Swipeable 2-card carousel on mobile, 3-column grid on desktop */}
        <SwipeTrack itemCount={testimonials.items.length} desktopClassName="md:grid md:grid-cols-3 md:gap-7">
          {testimonials.items.map((t, index) => {
            const isOpen = !!expanded[t.name];
            return (
              <Reveal
                key={t.name}
                delay={index * 80}
                className="snap-start shrink-0 w-[84%] min-[340px]:w-[calc(50%-6px)] md:w-auto h-auto"
              >
                <div className="bg-white rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-8 shadow-[0_12px_36px_rgba(30,27,58,0.06)] hover:shadow-[0_20px_48px_rgba(30,27,58,0.1)] transition-all duration-300 border border-navy/5 flex flex-col justify-between hover:-translate-y-1.5 h-full">
                  <div>
                    <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2.5 sm:mb-6">
                      <Quote size={14} className="sm:w-5 sm:h-5" />
                    </div>
                    <p
                      className={`text-muted leading-relaxed text-[11px] sm:text-[15px] font-medium ${
                        isOpen ? 'mb-1.5 sm:mb-4' : 'line-clamp-4 md:line-clamp-none mb-1.5 md:mb-8'
                      }`}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleQuote(t.name)}
                      aria-expanded={isOpen}
                      className="md:hidden inline-flex items-center gap-1 text-[10px] font-extrabold text-primary hover:text-navy transition-colors mb-3"
                    >
                      <span>{isOpen ? 'Show less' : 'Read more'}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-4 pt-3 sm:pt-5 border-t border-navy/10">
                    <img
                      src={t.img}
                      alt={t.name}
                      width="56"
                      height="56"
                      loading="lazy"
                      decoding="async"
                      className={`w-8 h-8 sm:w-14 sm:h-14 rounded-full object-cover ring-2 flex-shrink-0 ${avatarRingStyles[t.variant] || 'ring-secondary'}`}
                    />
                    <div className="min-w-0">
                      <h3 className="text-[11px] sm:text-lg font-extrabold text-navy truncate">{t.name}</h3>
                      <span className={`inline-block px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-xs font-bold ${roleBadgeStyles[t.variant] || 'bg-cream text-primary'}`}>
                        {t.role}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </SwipeTrack>
      </div>
    </section>
  );
};

export default Testimonials;
