import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Heart, X, Sparkles, BookOpen, Gift } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';
import Reveal from './Reveal';

const reasonIconStyles = {
  secondary: 'bg-secondary text-navy',
  primary: 'bg-primary text-navy',
  teal: 'bg-teal text-white',
};

const highlightTextStyles = {
  teal: 'text-teal',
  primary: 'text-primary',
  secondary: 'text-secondary',
};

const Donate = () => {
  const [showDialog, setShowDialog] = useState(false);
  const { donate } = siteContent;

  useEffect(() => {
    if (!showDialog) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowDialog(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showDialog]);

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setShowDialog(true);
  };

  return (
    <section id="donate" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream-soft relative overflow-hidden">
      <Gift strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 right-3 sm:top-12 sm:right-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0" />
      <BookOpen strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-8 left-3 sm:bottom-12 sm:left-8 text-secondary/[0.24] -rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white text-navy font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-navy/10 shadow-sm">
            <Sparkles size={13} className="text-primary" />
            {donate.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {donate.headingPrefix} <span className="text-primary">{donate.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{donate.subtitle}</p>
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-5 sm:gap-10 max-w-6xl mx-auto items-stretch">
          {/* Info Side */}
          <div className="lg:w-1/2">
            <div
              className="bg-navy text-white rounded-2xl sm:rounded-[2.2rem] p-5 sm:p-8 md:p-11 h-full shadow-xl flex flex-col justify-between relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 94% 6%, rgba(242, 115, 41, 0.28) 0%, transparent 42%)',
              }}
            >

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-5 sm:mb-8">
                  {donate.whyDonateTitlePrefix} <span className="text-secondary">{donate.whyDonateTitleHighlight}</span>
                </h3>

                <div className="space-y-4 sm:space-y-7 mb-6 sm:mb-10">
                  {donate.reasons.map((reason) => {
                    const IconComp = getIcon(reason.icon, Heart);
                    return (
                      <div key={reason.title} className="flex gap-3 sm:gap-4 items-start">
                        <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md ${reasonIconStyles[reason.variant] || reasonIconStyles.primary}`}>
                          <IconComp size={18} className="sm:w-[22px] sm:h-[22px]" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-lg font-extrabold text-white mb-0.5 sm:mb-1">{reason.title}</h4>
                          <p className="text-white/75 text-xs sm:text-sm leading-relaxed">{reason.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-white/15 pt-5 sm:pt-7 relative z-10">
                {donate.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`text-center ${idx === 1 ? 'border-l border-r border-white/15' : ''}`}
                  >
                    <h4 className={`text-lg sm:text-2xl font-black mb-0.5 sm:mb-1 ${highlightTextStyles[item.variant] || 'text-secondary'}`}>
                      {item.value}
                    </h4>
                    <p className="text-[9.5px] sm:text-[11px] text-white/70 font-bold uppercase tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-2xl sm:rounded-[2.2rem] p-5 sm:p-8 md:p-11 shadow-[0_14px_45px_rgba(30,27,58,0.08)] border border-navy/5 relative overflow-hidden h-full">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy mb-4 sm:mb-7">{donate.form.title}</h3>

              <form onSubmit={handleDonateSubmit} className="space-y-3 sm:space-y-5">
                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 sm:gap-4">
                  <input
                    type="text"
                    placeholder={donate.form.namePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy placeholder:text-muted/70 font-medium"
                  />
                  <input
                    type="email"
                    placeholder={donate.form.emailPlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy placeholder:text-muted/70 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2.5 sm:gap-4">
                  <input
                    type="tel"
                    placeholder={donate.form.phonePlaceholder}
                    required
                    className="w-full px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy placeholder:text-muted/70 font-medium"
                  />
                  <input
                    type="number"
                    placeholder={donate.form.amountPlaceholder}
                    min={donate.form.minAmount}
                    required
                    className="w-full px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy placeholder:text-muted/70 font-bold"
                  />
                </div>

                <div>
                  <select
                    required
                    defaultValue=""
                    className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 text-sm sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy font-medium"
                  >
                    <option value="" disabled>
                      {donate.form.purposePlaceholder}
                    </option>
                    {donate.form.purposes.map((purpose) => (
                      <option key={purpose.value} value={purpose.value}>
                        {purpose.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <textarea
                    placeholder={donate.form.messagePlaceholder}
                    rows="3"
                    className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 text-sm sm:text-base bg-cream border border-navy/10 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-navy placeholder:text-muted/70 resize-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-navy py-3 sm:py-4 rounded-full font-extrabold text-sm sm:text-base md:text-lg hover:bg-[#e5641b] transition-all duration-300 shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Heart size={18} className="fill-navy/20 sm:w-5 sm:h-5" /> {donate.form.submitText}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Donation Dialog Modal via Portal */}
      {showDialog &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={() => setShowDialog(false)} />
            <div className="relative bg-cream rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 text-center max-w-sm w-full shadow-2xl border border-white">
              <button
                type="button"
                onClick={() => setShowDialog(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-navy hover:bg-primary hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <div className="w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                <Heart size={26} />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy mb-2.5">{donate.modal.title}</h2>
              <p className="text-sm sm:text-base text-muted mb-6 leading-relaxed">
                {donate.modal.messagePrefix}{' '}
                <strong className="text-navy border-b-2 border-primary pb-0.5">{donate.modal.contactNumber}</strong>{' '}
                {donate.modal.messageSuffix}
              </p>
              <button type="button" onClick={() => setShowDialog(false)} className="w-full btn-primary">
                {donate.modal.closeText}
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Donate;
