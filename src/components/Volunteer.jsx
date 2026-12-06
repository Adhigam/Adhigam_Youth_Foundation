import React from 'react';
import { Heart, Users, HandHeart, ArrowRight, Flame, Smile } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';
import Reveal from './Reveal';

const benefitCircleStyles = {
  primary: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
  secondary: 'bg-secondary/25 text-navy group-hover:bg-secondary group-hover:text-navy',
  teal: 'bg-teal/10 text-teal group-hover:bg-teal group-hover:text-white',
};

const Volunteer = () => {
  const { volunteer } = siteContent;

  return (
    <section id="volunteer" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream relative overflow-hidden">
      <HandHeart strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 left-3 sm:top-12 sm:left-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0" />
      <Users strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-[40%] right-3 sm:right-8 text-secondary/[0.24] -rotate-12 pointer-events-none select-none z-0" />
      <Smile strokeWidth={1.3} className="w-20 h-20 sm:w-32 sm:h-32 absolute bottom-8 left-4 sm:bottom-12 sm:left-10 text-teal-dark/[0.16] rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-secondary/25 text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
            <Flame size={13} className="text-primary" />
            {volunteer.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {volunteer.headingPrefix} <span className="text-primary">{volunteer.headingHighlight}</span> {volunteer.headingSuffix}
          </h2>
          <p className="text-xs sm:text-lg text-muted">{volunteer.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-7 mb-10 sm:mb-16">
          {volunteer.benefits.map((b, index) => {
            const IconComp = getIcon(b.icon, Heart);
            return (
              <Reveal key={b.title} delay={index * 60} className="h-full">
                <div className="bg-white rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-7 shadow-[0_12px_36px_rgba(30,27,58,0.06)] hover:shadow-[0_20px_48px_rgba(242,115,41,0.12)] transition-all duration-300 border border-navy/5 hover:-translate-y-2 group flex flex-col items-center text-center h-full">
                  <div className={`w-10 h-10 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-2.5 sm:mb-5 transition-colors duration-300 ${benefitCircleStyles[b.variant] || benefitCircleStyles.primary}`}>
                    <IconComp size={18} className="sm:w-7 sm:h-7" />
                  </div>
                  <h4 className="text-xs sm:text-xl font-extrabold text-navy mb-1.5 sm:mb-3 leading-snug">{b.title}</h4>
                  <p className="text-muted text-[11px] sm:text-[15px] leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Navy Feature CTA Card with lightweight CSS radial-gradient glows on all screens */}
        <Reveal className="max-w-4xl mx-auto relative">
          <div
            className="relative bg-navy text-white rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 text-center shadow-2xl overflow-hidden"
            style={{
              backgroundImage:
                'radial-gradient(circle at 92% 8%, rgba(242, 115, 41, 0.32) 0%, transparent 45%), radial-gradient(circle at 8% 92%, rgba(253, 191, 69, 0.24) 0%, transparent 45%)',
            }}
          >

            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary text-navy font-extrabold text-[10px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 relative z-10">
              {volunteer.cta.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3 sm:mb-4 relative z-10">
              {volunteer.cta.headingPrefix} <span className="text-primary">{volunteer.cta.headingHighlight}</span>
            </h3>
            <p className="text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto relative z-10 text-xs sm:text-base md:text-lg">
              {volunteer.cta.description}
            </p>

            <a
              href={volunteer.cta.buttonHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 sm:gap-3 bg-primary text-navy px-7 py-3 sm:px-9 sm:py-4 rounded-full font-extrabold text-sm sm:text-base md:text-lg hover:bg-[#e5641b] transition-all duration-300 shadow-lg hover:-translate-y-0.5 relative z-10"
            >
              {volunteer.cta.buttonText} <ArrowRight size={20} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Volunteer;
