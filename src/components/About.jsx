import React, { useState, useEffect } from 'react';
import {
  Eye,
  Target,
  Heart,
  HandHeart,
  GraduationCap,
  Lightbulb,
  Compass,
} from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon, renderIcon } from './iconMap';
import Reveal from './Reveal';

const About = () => {
  const { about } = siteContent;
  const valuesData = about.values.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % valuesData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused, valuesData.length]);

  const activeValue = valuesData[activeIndex];

  return (
    <section id="about" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream relative overflow-hidden">
      <Lightbulb
        strokeWidth={1.3}
        className="w-24 h-24 sm:w-36 sm:h-36 absolute top-6 left-3 sm:top-12 sm:left-8 text-secondary/[0.22] -rotate-12 pointer-events-none select-none z-0"
      />
      <GraduationCap
        strokeWidth={1.3}
        className="w-24 h-24 sm:w-40 sm:h-40 absolute bottom-6 right-3 sm:bottom-12 sm:right-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0"
      />
      <Compass
        strokeWidth={1.3}
        className="w-20 h-20 sm:w-32 sm:h-32 absolute top-1/2 left-[40%] text-navy/[0.04] rotate-12 pointer-events-none select-none z-0 hidden lg:block"
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-soft text-teal-dark border border-teal/25 font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
            <HandHeart size={13} className="text-teal" />
            {about.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy mb-2.5 sm:mb-5 tracking-tight">
            {about.headingPrefix} <span className="text-primary">{about.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg md:text-xl text-muted leading-relaxed">
            {about.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Vision & Mission Cards (2-col side-by-side on >=340px mobile, stacked below 340px and on lg) */}
          <div className="lg:col-span-5 grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-6">
            <Reveal direction="left" className="h-full">
              <div className="bg-white rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-8 shadow-[0_12px_36px_rgba(30,27,58,0.06)] hover:shadow-[0_20px_48px_rgba(242,115,41,0.12)] transition-all duration-300 border border-navy/5 group relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-16 sm:w-28 h-16 sm:h-28 bg-primary/5 rounded-bl-[2.5rem] sm:rounded-bl-[4rem] transition-transform duration-500 group-hover:scale-125" />
                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-5 relative z-10">
                  <div className="w-9 h-9 sm:w-14 sm:h-14 flex-shrink-0 bg-primary/10 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:rotate-6">
                    <Eye size={18} className="sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <span className="text-[9.5px] sm:text-xs font-extrabold uppercase tracking-widest text-primary block">
                      {about.vision.eyebrow}
                    </span>
                    <h3 className="text-sm sm:text-2xl font-extrabold text-navy mt-0.5 mb-1.5 sm:mb-3">{about.vision.title}</h3>
                    <p className="text-muted leading-relaxed text-[11px] sm:text-[15px]">
                      {about.vision.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={100} className="h-full">
              <div className="bg-white rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-8 shadow-[0_12px_36px_rgba(30,27,58,0.06)] hover:shadow-[0_20px_48px_rgba(26,178,166,0.18)] transition-all duration-300 border border-teal/15 group relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-16 sm:w-28 h-16 sm:h-28 bg-teal-soft rounded-bl-[2.5rem] sm:rounded-bl-[4rem] transition-transform duration-500 group-hover:scale-125" />
                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-5 relative z-10">
                  <div className="w-9 h-9 sm:w-14 sm:h-14 flex-shrink-0 bg-teal-soft rounded-xl sm:rounded-2xl flex items-center justify-center text-teal-dark group-hover:bg-teal group-hover:text-white transition-all duration-300 group-hover:-rotate-6">
                    <Target size={18} className="sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <span className="text-[9.5px] sm:text-xs font-extrabold uppercase tracking-widest text-teal-dark block">
                      {about.mission.eyebrow}
                    </span>
                    <h3 className="text-sm sm:text-2xl font-extrabold text-navy mt-0.5 mb-1.5 sm:mb-3">{about.mission.title}</h3>
                    <p className="text-muted leading-relaxed text-[11px] sm:text-[15px]">
                      {about.mission.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Stylish Solar-Orbit Circle Architecture UI */}
          <Reveal direction="scale" className="lg:col-span-7">
            <div
              className="bg-white rounded-3xl sm:rounded-[2.5rem] p-4 sm:p-8 md:p-10 shadow-[0_20px_60px_rgba(30,27,58,0.08)] border border-navy/5 relative overflow-hidden"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-navy text-secondary flex items-center justify-center shadow-md">
                    <Heart size={20} className="fill-primary text-primary" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-primary block">
                      {about.values.eyebrow}
                    </span>
                    <h3 className="text-2xl font-extrabold text-navy leading-tight">{about.values.title}</h3>
                  </div>
                </div>
                <span className="text-xs font-semibold text-muted bg-cream px-3.5 py-1.5 rounded-full border border-navy/10">
                  {isPaused ? about.values.statusPaused : about.values.statusOrbiting}
                </span>
              </div>

              <div className="relative mx-auto w-full max-w-[530px] aspect-square my-3 select-none">
                <div
                  className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full opacity-20 blur-3xl pointer-events-none transition-colors duration-500"
                  style={{ backgroundColor: activeValue.color }}
                />

                {/* Static Outer Halo Ring */}
                <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none">
                  <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(30, 27, 58, 0.05)" strokeWidth="1" strokeDasharray="3 6" />
                  <circle cx="200" cy="200" r="148" fill="none" stroke="rgba(30, 27, 58, 0.08)" strokeWidth="1.5" />
                </svg>

                {/* Counter-rotating Inner Decorative Dotted Ring */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 w-full h-full pointer-events-none animate-spin-reverse-slow"
                  style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="104"
                    fill="none"
                    stroke={activeValue.color}
                    strokeOpacity="0.35"
                    strokeWidth="2"
                    strokeDasharray="6 10"
                    strokeLinecap="round"
                    style={{ transition: 'stroke 0.4s ease' }}
                  />
                  <circle cx="200" cy="96" r="3.5" fill="#F27329" opacity="0.7" />
                  <circle cx="200" cy="304" r="3.5" fill="#22C55E" opacity="0.7" />
                </svg>

                {/* Synchronized Rotating Constellation Wheel */}
                <div
                  className="absolute inset-0 w-full h-full animate-spin-slow"
                  style={{
                    animationDuration: '48s',
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                >
                  <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none">
                    <circle
                      cx="200"
                      cy="200"
                      r="148"
                      fill="none"
                      stroke="rgba(242, 115, 41, 0.3)"
                      strokeWidth="2"
                      strokeDasharray="10 12"
                      strokeLinecap="round"
                    />
                    {valuesData.map((val, idx) => {
                      const rad = ((idx * (360 / valuesData.length) - 90) * Math.PI) / 180;
                      const x2 = 200 + 148 * Math.cos(rad);
                      const y2 = 200 + 148 * Math.sin(rad);
                      const isActive = idx === activeIndex;
                      return (
                        <line
                          key={val.name}
                          x1="200"
                          y1="200"
                          x2={x2}
                          y2={y2}
                          stroke={isActive ? val.color : 'rgba(30, 27, 58, 0.08)'}
                          strokeWidth={isActive ? '2.5' : '1'}
                          strokeDasharray={isActive ? 'none' : '3 5'}
                          style={{ transition: 'stroke 0.35s ease, stroke-width 0.35s ease' }}
                        />
                      );
                    })}
                  </svg>

                  {/* 8 Orbital Nodes with GPU counter-rotation */}
                  {valuesData.map((val, idx) => {
                    const IconComponent = getIcon(val.icon, Heart);
                    const angleRad = ((idx * (360 / valuesData.length) - 90) * Math.PI) / 180;
                    const leftPct = 50 + 37 * Math.cos(angleRad);
                    const topPct = 50 + 37 * Math.sin(angleRad);
                    const isActive = idx === activeIndex;

                    return (
                      <button
                        key={val.name}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                        aria-label={`Select value ${val.name}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-30 group focus:outline-none"
                      >
                        <div
                          className="flex flex-col items-center animate-spin-reverse-slow"
                          style={{
                            animationDuration: '48s',
                            animationPlayState: isPaused ? 'paused' : 'running',
                          }}
                        >
                          <div
                            className={`relative w-9 h-9 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 shadow-md transition-transform duration-300 ${
                              isActive
                                ? 'bg-navy text-white border-white scale-[1.14]'
                                : 'group-hover:scale-110 group-hover:shadow-lg'
                            }`}
                            style={
                              isActive
                                ? { boxShadow: `0 0 0 3px ${val.color}40, 0 10px 22px rgba(30,27,58,0.28)` }
                                : {
                                    backgroundColor: val.softBg,
                                    color: val.color,
                                    borderColor: `${val.color}55`,
                                  }
                            }
                          >
                            {isActive && (
                              <span
                                className="animate-pulse-ring absolute inset-0 rounded-full border-2 pointer-events-none"
                                style={{ borderColor: val.color }}
                              />
                            )}
                            <IconComponent
                              size={16}
                              className="sm:w-[22px] sm:h-[22px] relative z-10"
                              style={{ color: val.color }}
                            />
                          </div>

                          <span
                            className={`mt-1 sm:mt-1.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-xs font-extrabold whitespace-nowrap shadow-sm border transition-all duration-300 ${
                              isActive
                                ? 'bg-navy text-white border-navy scale-105'
                                : 'bg-white text-navy border-navy/10 group-hover:border-primary/40'
                            }`}
                          >
                            {val.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Central Interactive Core Hub Circle */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[124px] h-[124px] sm:w-[178px] sm:h-[178px] rounded-full p-[3px] shadow-[0_16px_40px_rgba(30,27,58,0.28)]">
                  <div
                    className="absolute inset-0 rounded-full animate-spin-slow opacity-90"
                    style={{
                      animationDuration: '8s',
                      background: `conic-gradient(from 0deg, ${activeValue.color}, #FDBF45, transparent 60%, ${activeValue.color})`,
                    }}
                  />

                  <div className="relative w-full h-full rounded-full bg-navy text-white flex flex-col items-center justify-center p-2.5 sm:p-4 text-center border-2 border-cream/80 overflow-hidden">
                    <div key={activeValue.name} className="animate-core-fade flex flex-col items-center">
                      <div
                        className="w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center mb-1 sm:mb-1.5"
                        style={{ backgroundColor: `${activeValue.color}28`, color: activeValue.color }}
                      >
                        {renderIcon(activeValue.icon, { size: 14, className: 'sm:w-5 sm:h-5' }, Heart)}
                      </div>
                      <h4 className="text-[11px] sm:text-base font-extrabold tracking-tight text-white leading-tight">
                        {activeValue.name}
                      </h4>
                      <p className="text-[8.5px] sm:text-[11px] text-white/80 leading-[1.25] mt-0.5 sm:mt-1 px-1.5">
                        {activeValue.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
