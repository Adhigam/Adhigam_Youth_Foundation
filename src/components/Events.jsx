import React from 'react';
import { Clock, MapPin, ArrowRight, CalendarDays, PartyPopper, Music, Sparkles } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import Reveal from './Reveal';

const calendarStyles = {
  navy: {
    headerBg: 'bg-gradient-to-b from-[#2A264F] to-navy text-secondary',
    pinHead: 'bg-gradient-to-br from-[#FF9452] to-primary',
    ringColor: 'bg-white/80',
    accentBorder: 'hover:border-navy/25',
    peelColor: 'border-t-navy/15',
  },
  primary: {
    headerBg: 'bg-gradient-to-b from-[#FF8B47] to-primary text-navy',
    pinHead: 'bg-gradient-to-br from-[#353063] to-navy',
    ringColor: 'bg-white/85',
    accentBorder: 'hover:border-primary/40',
    peelColor: 'border-t-primary/25',
  },
};

const Events = () => {
  const { events } = siteContent;

  return (
    <section id="events" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream-soft relative overflow-hidden">
      <PartyPopper strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 left-3 sm:top-12 sm:left-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0" />
      <Music strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-8 right-3 sm:bottom-12 sm:right-8 text-secondary/[0.24] -rotate-12 pointer-events-none select-none z-0" />
      <Sparkles strokeWidth={1.3} className="w-16 h-16 sm:w-28 sm:h-28 absolute top-10 right-4 sm:top-14 sm:right-12 text-navy/[0.05] rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-soft text-teal-dark font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4 border border-teal/25 shadow-sm">
            <CalendarDays size={13} className="text-teal-dark" />
            {events.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {events.headingPrefix} <span className="text-primary">{events.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{events.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 max-w-5xl mx-auto pt-3">
          {events.items.map((event, index) => {
            const style = calendarStyles[event.variant] || calendarStyles.navy;
            return (
              <Reveal key={event.title} delay={index * 80} className="h-full">
                <div
                  className={`relative bg-white rounded-2xl sm:rounded-[2rem] p-5 sm:p-7 md:p-8 shadow-[0_14px_34px_rgba(30,27,58,0.07)] hover:shadow-[0_22px_50px_rgba(30,27,58,0.13)] transition-all duration-300 border border-navy/8 ${style.accentBorder} group hover:-translate-y-1 flex flex-col h-full`}
                >
                  {/* 3D Die-Cut Pinned Calendar Sticker at Top-Right Corner */}
                  <div className="absolute -top-4 right-3 sm:right-6 z-20 rotate-[4deg] group-hover:rotate-0 group-hover:-translate-y-0.5 transition-all duration-300 select-none">
                    {/* 3D Push-Pin Tack with glossy highlight + pin shadow */}
                    <div className="relative mx-auto -mb-2 z-20 w-4 h-4 flex items-center justify-center">
                      <span className="absolute top-1.5 left-1 w-3 h-3 rounded-full bg-navy/25 blur-[2px]" />
                      <span className={`relative w-3.5 h-3.5 rounded-full ${style.pinHead} ring-2 ring-white shadow-md block`}>
                        <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/75" />
                      </span>
                    </div>

                    {/* Stacked second sheet behind for 3D paper depth */}
                    <div className="relative">
                      <div className="absolute inset-0 translate-y-1 translate-x-0.5 rounded-2xl bg-navy/10 blur-[1px]" />
                      <div className="absolute inset-0 translate-y-0.5 rounded-2xl bg-cream border border-navy/15" />

                      {/* White Die-Cut Sticker Border */}
                      <div className="relative p-[3px] rounded-2xl bg-white shadow-[0_12px_24px_rgba(30,27,58,0.18),0_3px_0_rgba(30,27,58,0.12)] border border-navy/10">
                        <div className="w-[62px] sm:w-[74px] rounded-[13px] overflow-hidden bg-white text-center border border-navy/10">
                          {/* Top Header with dual calendar binder loops */}
                          <div className={`relative pt-2 pb-1 px-2 text-[9px] sm:text-[10px] font-black uppercase tracking-widest shadow-inner ${style.headerBg}`}>
                            <span className={`absolute top-1 left-2.5 w-1.5 h-1.5 rounded-full ${style.ringColor} shadow-sm`} />
                            <span className={`absolute top-1 right-2.5 w-1.5 h-1.5 rounded-full ${style.ringColor} shadow-sm`} />
                            {event.date.month}
                          </div>

                          {/* Crisp 3D Sheet Body with subtle corner fold */}
                          <div className="relative py-2 sm:py-2.5 px-1 bg-gradient-to-b from-white to-cream">
                            <span className="block text-base sm:text-xl font-black text-navy leading-none tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
                              {event.date.day}
                            </span>
                            {/* Subtle peeled paper corner curl */}
                            <span
                              aria-hidden="true"
                              className={`absolute bottom-0 right-0 w-0 h-0 border-t-[8px] border-r-[8px] border-r-transparent ${style.peelColor}`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="pr-20 sm:pr-24 mb-2.5 sm:mb-4">
                    <h3 className="text-base sm:text-2xl font-extrabold text-navy leading-snug">
                      {event.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1.5 sm:gap-2 mb-3 sm:mb-4 text-muted text-xs sm:text-sm">
                    <p className="flex items-center gap-2">
                      <Clock size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      <span className="font-semibold">{event.time}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="text-primary flex-shrink-0 sm:w-4 sm:h-4" />
                      <span className="font-semibold">{event.location}</span>
                    </p>
                  </div>

                  <p className="text-muted text-xs sm:text-[15px] mb-4 sm:mb-5 flex-grow leading-relaxed">
                    {event.desc}
                  </p>

                  {event.link && (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-secondary text-navy font-extrabold hover:brightness-95 transition-all text-[11px] sm:text-xs uppercase tracking-wider mt-auto shadow-sm"
                    >
                      {events.registerLabel} <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Events;
