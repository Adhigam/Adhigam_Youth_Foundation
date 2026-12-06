import React, { useState } from 'react';
import { Check, Sparkles, BookOpen, Palette, Pencil, ChevronDown } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';
import Reveal from './Reveal';

const variantStyles = {
  primary: {
    accentBg: 'bg-primary',
    badgeBg: 'bg-primary/10 text-primary',
    checkBg: 'bg-primary/15 text-primary',
    iconBg: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
    toggleText: 'text-primary',
  },
  secondary: {
    accentBg: 'bg-secondary',
    badgeBg: 'bg-secondary/25 text-navy',
    checkBg: 'bg-secondary/25 text-navy',
    iconBg: 'bg-secondary/25 text-navy group-hover:bg-secondary group-hover:text-navy',
    toggleText: 'text-[#D98A00]',
  },
  teal: {
    accentBg: 'bg-teal',
    badgeBg: 'bg-teal/10 text-teal-dark',
    checkBg: 'bg-teal/15 text-teal-dark',
    iconBg: 'bg-teal/10 text-teal-dark group-hover:bg-teal group-hover:text-white',
    toggleText: 'text-teal-dark',
  },
};

const Programs = () => {
  const { programs } = siteContent;
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (title) => {
    setExpandedCards((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section id="programs" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream-soft relative overflow-hidden">
      <BookOpen strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 left-3 sm:top-12 sm:left-8 text-primary/[0.08] -rotate-12 pointer-events-none select-none z-0" />
      <Palette strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-8 right-3 sm:bottom-12 sm:right-8 text-secondary/[0.24] rotate-12 pointer-events-none select-none z-0" />
      <Pencil strokeWidth={1.3} className="w-20 h-20 sm:w-32 sm:h-32 absolute top-14 right-4 sm:top-16 sm:right-12 text-teal-dark/[0.16] rotate-45 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-navy/10 shadow-sm">
            <Sparkles size={13} className="text-primary" />
            {programs.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-5 tracking-tight">
            {programs.headingPrefix} <span className="text-primary">{programs.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{programs.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {programs.items.map((program, index) => {
            const IconComp = getIcon(program.icon, BookOpen);
            const styles = variantStyles[program.variant] || variantStyles.primary;
            const isExpanded = !!expandedCards[program.title];

            return (
              <Reveal
                key={program.title}
                delay={index * 80}
                className="h-full sm:last:col-span-2 sm:last:w-full sm:last:max-w-[calc(50%-0.75rem)] sm:last:mx-auto md:last:col-span-1 md:last:max-w-none"
              >
                <div className="bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-[0_12px_36px_rgba(30,27,58,0.06)] hover:shadow-[0_22px_50px_rgba(30,27,58,0.12)] transition-all duration-300 hover:-translate-y-2 border border-navy/5 flex flex-col h-full group">
                  <div className={`h-2 sm:h-2.5 w-full ${styles.accentBg}`} />
                  <div className="p-4 sm:p-8 md:p-9 flex flex-col flex-grow">
                    <div className="flex items-center justify-between gap-3 mb-3 sm:mb-6">
                      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-colors duration-300 ${styles.iconBg}`}>
                        <IconComp size={20} className="sm:w-[26px] sm:h-[26px]" />
                      </div>
                      <span className={`inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-extrabold ${styles.badgeBg}`}>
                        {program.age}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-2xl font-extrabold text-navy mb-1.5 sm:mb-3">{program.title}</h3>
                    <p className="text-muted mb-3 sm:mb-7 flex-grow leading-relaxed text-xs sm:text-[15px]">
                      {program.desc}
                    </p>

                    {/* Mobile Collapsible Key Highlights - Clean neutral text trigger */}
                    <div className="md:hidden border-t border-navy/10 pt-2.5">
                      <button
                        type="button"
                        onClick={() => toggleCard(program.title)}
                        aria-expanded={isExpanded}
                        className={`w-full flex items-center justify-between gap-2 py-1 text-left transition-opacity hover:opacity-80 ${styles.toggleText}`}
                      >
                        <span className="text-xs font-extrabold">Key Highlights</span>
                        <ChevronDown
                          size={15}
                          className={`flex-shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isExpanded ? 'max-h-60 pt-3 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="space-y-2">
                          {program.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2">
                              <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${styles.checkBg}`}>
                                <Check size={10} strokeWidth={3} />
                              </div>
                              <span className="text-navy/85 font-semibold text-xs">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Desktop Always-Visible Highlights */}
                    <div className="hidden md:block space-y-3 border-t border-navy/10 pt-6">
                      {program.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${styles.checkBg}`}>
                            <Check size={13} strokeWidth={3} />
                          </div>
                          <span className="text-navy/85 font-semibold text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Programs;
