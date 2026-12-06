import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Palette, BookOpen, Smile } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';

const Hero = () => {
  const { brand, hero } = siteContent;
  const [activePhoto, setActivePhoto] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);

  // Swipeable + auto-moving right-to-left anchor bar on mobile
  const tickerRef = useRef(null);
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const id = setTimeout(() => setSlidesReady(true), 600);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % hero.slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [hero.slides.length]);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId;
    const step = () => {
      if (!isInteractingRef.current && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += 0.65;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTicker = () => {
    isInteractingRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  };

  const resumeTickerDelayed = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, 1400);
  };

  const currentSlide = hero.slides[activePhoto];

  return (
    <section
      id="home"
      className="relative pt-[68px] sm:pt-[84px] md:pt-[92px] bg-cream overflow-hidden"
    >
      {/* Huge blended Adhigam tree emblem watermark: positioned upward behind text on mobile, centered-middle on desktop */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-14 sm:top-20 lg:top-1/2 lg:-translate-x-[58%] lg:-translate-y-[52%] w-[340px] sm:w-[480px] lg:w-[680px] aspect-square pointer-events-none select-none z-0 opacity-[0.17] mix-blend-multiply"
        style={{
          maskImage: 'radial-gradient(circle at center, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 74%)',
          WebkitMaskImage: 'radial-gradient(circle at center, rgba(0,0,0,1) 42%, rgba(0,0,0,0) 74%)',
        }}
      >
        <img
          src={brand.treeWatermark}
          alt=""
          width="720"
          height="720"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Subtle corner youth & art background watermark icons */}
      <BookOpen
        strokeWidth={1.3}
        className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-16 left-3 sm:bottom-20 sm:left-8 text-secondary/[0.22] rotate-12 pointer-events-none select-none z-0"
      />
      <Palette
        strokeWidth={1.3}
        className="w-20 h-20 sm:w-36 sm:h-36 absolute top-24 right-3 sm:top-28 sm:right-8 text-teal-dark/[0.16] rotate-12 pointer-events-none select-none z-0"
      />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 pb-8 sm:pb-12 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-6 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-1.5 bg-secondary text-navy font-extrabold text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-1.5 rounded-full mb-3.5 sm:mb-5 shadow-sm">
              <Sparkles size={13} className="text-navy" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="text-[2.25rem] sm:text-6xl lg:text-[4.6rem] font-black tracking-tight leading-[1.03] text-navy mb-3.5 sm:mb-7">
              {hero.headline.line1} <br />
              {hero.headline.line2} <br />
              <span className="text-primary">{hero.headline.highlight}</span>
            </h1>

            <p className="text-sm sm:text-lg md:text-xl text-muted leading-relaxed max-w-xl mb-5 sm:mb-9 font-medium">
              {hero.description}
            </p>

            {/* Primary & Outline CTAs — side by side on standard mobile, wraps cleanly below 340px */}
            <div className="flex flex-wrap min-[340px]:flex-nowrap items-center gap-2.5 sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className="bg-primary text-navy px-4 py-2.5 sm:px-8 sm:py-4 rounded-full font-extrabold text-xs sm:text-base md:text-lg shadow-lg shadow-primary/25 hover:bg-[#e5641b] hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                {hero.primaryCta.label}
                <ArrowRight size={14} className="sm:w-[18px] sm:h-[18px]" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="bg-teal-soft/85 text-teal-dark border-2 border-teal px-4 py-2.5 sm:px-8 sm:py-4 rounded-full font-extrabold text-xs sm:text-base md:text-lg hover:bg-teal hover:text-white hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center justify-center gap-1.5 sm:gap-2 shadow-sm whitespace-nowrap"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            {/* Youth Trust Strip — avatars + text always on a single horizontal line */}
            <div className="mt-5 pt-4 sm:mt-10 sm:pt-7 border-t border-navy/10 flex items-center flex-nowrap gap-2.5 sm:gap-4">
              <div className="flex -space-x-2 sm:-space-x-3 flex-shrink-0">
                {hero.trust.avatars.map((avatar) => (
                  <img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    width="40"
                    height="40"
                    decoding="async"
                    className="w-7 h-7 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-cream"
                  />
                ))}
              </div>
              <p className="text-[11px] sm:text-sm text-muted font-semibold leading-snug min-w-0">
                <span className="text-teal-dark font-extrabold">{hero.trust.highlight}</span>{' '}
                {hero.trust.text}
              </p>
            </div>
          </div>

          {/* Right Visual Stage: Circular Youth Showcase */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center">
            <div className="relative w-[265px] h-[265px] sm:w-[490px] sm:h-[490px] lg:w-[540px] lg:h-[540px] xl:w-[580px] xl:h-[580px] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-2.5 sm:inset-3 rounded-full border-2 border-dashed border-teal/45 animate-spin-reverse-slow pointer-events-none" />
              <div className="absolute inset-4 sm:inset-5 rounded-full bg-gradient-to-br from-teal/20 via-secondary/15 to-primary/15 pointer-events-none" />

              {/* Main Large Circular Photo Carousel */}
              <div className="relative w-[236px] h-[236px] sm:w-[440px] sm:h-[440px] lg:w-[490px] lg:h-[490px] xl:w-[530px] xl:h-[530px] rounded-full overflow-hidden border-[5px] sm:border-[8px] border-white shadow-[0_20px_50px_rgba(30,27,58,0.16)] bg-navy">
                {hero.slides.map((slide, idx) => {
                  if (idx !== 0 && !slidesReady && idx !== activePhoto) return null;
                  return (
                    <img
                      key={slide.label}
                      src={slide.img}
                      alt={slide.label}
                      width="530"
                      height="530"
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      decoding="async"
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        idx === activePhoto ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  );
                })}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                <div className="absolute bottom-5 sm:bottom-9 left-4 right-4 text-center text-white">
                  <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-secondary text-navy text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-1 shadow-sm">
                    {currentSlide.label}
                  </span>
                  <p className="text-xs sm:text-sm text-white/90 font-medium hidden sm:block">
                    {currentSlide.caption}
                  </p>
                </div>
              </div>

              {/* Clean Floating Sunday Badge */}
              <div className="animate-float-gentle absolute top-1 -right-2 sm:top-8 sm:-right-3 bg-navy text-white rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-xl border-2 border-cream z-20 flex items-center gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/25 text-secondary flex items-center justify-center">
                  <Smile size={14} className="sm:w-[18px] sm:h-[18px]" />
                </div>
                <div className="leading-tight">
                  <span className="block text-[10px] sm:text-xs font-extrabold text-secondary">{hero.scheduleBadge.title}</span>
                  <span className="block text-[9.5px] sm:text-[11px] text-white/80 font-medium">{hero.scheduleBadge.subtitle}</span>
                </div>
              </div>
            </div>

            {/* Program Switcher Pills Below Circle */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mt-4 sm:mt-6">
              {hero.slides.map((slide, idx) => {
                const IconComp = getIcon(slide.icon, BookOpen);
                const isActive = idx === activePhoto;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => {
                      setSlidesReady(true);
                      setActivePhoto(idx);
                    }}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 transition-all duration-200 border ${
                      isActive
                        ? 'bg-navy text-white border-navy shadow-md -translate-y-0.5'
                        : 'bg-white text-navy/80 border-navy/10 hover:border-primary/40 hover:text-navy'
                    }`}
                  >
                    <IconComp size={12} className={`sm:w-[14px] sm:h-[14px] ${isActive ? 'text-secondary' : 'text-primary'}`} />
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Deep Navy Architectural Anchor Bar */}
      <div className="bg-navy text-white py-3 md:py-4 border-y border-white/10">
        {/* Mobile & Tablet: Swipeable right-to-left continuous marquee */}
        <div
          ref={tickerRef}
          onTouchStart={pauseTicker}
          onTouchEnd={resumeTickerDelayed}
          onPointerDown={pauseTicker}
          onPointerUp={resumeTickerDelayed}
          onMouseEnter={pauseTicker}
          onMouseLeave={resumeTickerDelayed}
          className="md:hidden flex items-center overflow-x-auto no-scrollbar touch-pan-x select-none cursor-grab active:cursor-grabbing"
          aria-label="Program highlights ticker"
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center gap-5 px-3 shrink-0 text-[11px] font-bold tracking-widest uppercase whitespace-nowrap"
            >
              {hero.anchorTopics.map((topic) => (
                <React.Fragment key={`${dupIdx}-${topic.label}`}>
                  <span
                    className={`${
                      topic.tone === 'teal' ? 'text-teal font-extrabold' : 'text-secondary'
                    } inline-flex items-center gap-2`}
                  >
                    {topic.hasDot && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    {topic.label}
                  </span>
                  <span className="text-white/35">•</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>

        {/* Desktop: Clean evenly spaced bar */}
        <div className="hidden md:flex container mx-auto px-8 max-w-7xl items-center justify-between gap-4 text-sm font-bold tracking-widest uppercase">
          {hero.anchorTopics.map((topic, idx) => (
            <React.Fragment key={topic.label}>
              {idx > 0 && <span className="text-white/40">•</span>}
              <span
                className={`${
                  topic.tone === 'teal' ? 'text-teal font-extrabold' : 'text-secondary'
                } ${topic.hasDot ? 'flex items-center gap-2' : ''}`}
              >
                {topic.hasDot && <span className="w-2 h-2 rounded-full bg-primary" />}
                {topic.label}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
