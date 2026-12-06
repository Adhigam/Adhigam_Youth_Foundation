import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, BookOpen, ArrowRight, Star, Award, Rocket, Users } from 'lucide-react';
import siteContent from '../content/siteContent.json';
import { getIcon } from './iconMap';
import Reveal from './Reveal';
import SwipeTrack from './SwipeTrack';

const CountUp = ({ end, suffix, duration = 1600 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let observer;
    let startTime;
    let animationFrame;

    const startAnimation = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      setCount(Math.floor(end * easeOut));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(startAnimation);
      } else {
        setCount(end);
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrame = requestAnimationFrame(startAnimation);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (observer) observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const statRingStyles = {
  primary: 'border-primary/40 text-primary bg-primary/10',
  teal: 'border-teal/50 text-teal-dark bg-teal-soft',
  secondary: 'border-secondary/60 text-navy bg-secondary/25',
};

const Impact = () => {
  const [activeStory, setActiveStory] = useState(null);
  const { statsSection, storiesSection } = siteContent.impact;

  useEffect(() => {
    if (!activeStory) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveStory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStory]);

  const stories = storiesSection.stories;
  const useStoryCarousel = stories.length > 2;

  return (
    <section id="impact" className="lazy-section py-12 sm:py-16 md:py-28 bg-cream relative overflow-hidden">
      <Award strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-8 right-3 sm:top-14 sm:right-8 text-primary/[0.08] rotate-12 pointer-events-none select-none z-0" />
      <Star strokeWidth={1.3} className="w-24 h-24 sm:w-36 sm:h-36 absolute top-[42%] left-3 sm:left-8 text-secondary/[0.24] -rotate-12 pointer-events-none select-none z-0" />
      <Rocket strokeWidth={1.3} className="w-20 h-20 sm:w-32 sm:h-32 absolute bottom-8 right-4 sm:bottom-14 sm:right-10 text-teal-dark/[0.16] -rotate-12 pointer-events-none select-none z-0" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-soft text-teal-dark border border-teal/25 font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
            {statsSection.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy mb-2.5 sm:mb-4 tracking-tight">
            {statsSection.headingPrefix} <span className="text-teal-dark">{statsSection.headingHighlight}</span>
          </h2>
          <p className="text-xs sm:text-lg text-muted">{statsSection.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-7 mb-12 sm:mb-24">
          {statsSection.stats.map((stat, index) => {
            const IconComp = getIcon(stat.icon, Users);
            const ringClass = statRingStyles[stat.variant] || statRingStyles.primary;
            return (
              <Reveal key={stat.label} delay={index * 60}>
                <div className="bg-white rounded-2xl sm:rounded-[2rem] p-3.5 sm:p-6 md:p-8 text-center shadow-[0_10px_30px_rgba(30,27,58,0.06)] border border-navy/5 hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 h-full">
                  <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-16 sm:h-16 rounded-full border-2 mb-2.5 sm:mb-4 ${ringClass}`}>
                    <IconComp size={18} className="sm:w-7 sm:h-7" />
                  </div>
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-black text-navy mb-0.5 sm:mb-1">
                    <CountUp end={stat.count} suffix={stat.suffix} />
                  </h3>
                  <p className="text-muted font-semibold text-[11px] sm:text-sm md:text-base">{stat.label}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Stories Section */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <span className="inline-block px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 text-primary font-bold text-[11px] sm:text-xs uppercase tracking-widest mb-2.5 sm:mb-4">
            {storiesSection.badge}
          </span>
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-extrabold text-navy tracking-tight">
            {storiesSection.headingPrefix} <span className="text-primary">{storiesSection.headingHighlight}</span>
          </h2>
        </div>

        {(() => {
          const renderStoryCard = (story, idx, wrapperClass) => (
            <Reveal key={story.id} delay={idx * 80} className={wrapperClass}>
              <div className="group bg-white rounded-2xl sm:rounded-[2.2rem] p-3.5 sm:p-8 shadow-[0_14px_40px_rgba(30,27,58,0.07)] hover:shadow-[0_22px_50px_rgba(242,115,41,0.14)] transition-all duration-300 hover:-translate-y-1.5 border border-navy/5 flex flex-col items-center text-center h-full">
                <div className="relative mb-3.5 sm:mb-6">
                  <div className="w-16 h-16 sm:w-40 sm:h-40 rounded-full overflow-hidden border-[3px] sm:border-4 border-secondary/70 shadow-lg bg-cream">
                    <img
                      src={story.image}
                      alt={story.name}
                      width="160"
                      height="160"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-navy text-white text-[8.5px] sm:text-[11px] font-bold shadow-md">
                    {story.tag}
                  </span>
                </div>

                <h4 className="text-xs sm:text-xl font-extrabold text-navy mt-1 sm:mt-2 mb-1.5 sm:mb-3 leading-snug">
                  {story.title}: <span className="text-primary block sm:inline">{story.name}</span>
                </h4>
                <p className="text-muted text-[11px] sm:text-[15px] leading-relaxed mb-3.5 sm:mb-6 flex-1 line-clamp-6 sm:line-clamp-none">
                  {story.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-full bg-cream text-navy font-extrabold text-[10px] sm:text-sm border border-navy/15 hover:bg-primary hover:text-navy hover:border-primary transition-all duration-300 group/btn"
                >
                  <BookOpen size={12} className="sm:w-[15px] sm:h-[15px]" />
                  <span>{storiesSection.readMoreLabel}</span>
                  <ArrowRight size={12} className="sm:w-[15px] sm:h-[15px] transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </Reveal>
          );

          if (useStoryCarousel) {
            return (
              <div className="max-w-5xl mx-auto">
                <SwipeTrack itemCount={stories.length} forceCarouselOnDesktop>
                  {stories.map((story, idx) =>
                    renderStoryCard(
                      story,
                      idx,
                      'snap-start shrink-0 w-[84%] min-[340px]:w-[calc(50%-6px)] md:w-[calc(50%-12px)] h-auto'
                    )
                  )}
                </SwipeTrack>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-8 max-w-5xl mx-auto">
              {stories.map((story, idx) => renderStoryCard(story, idx, 'h-full'))}
            </div>
          );
        })()}
      </div>

      {/* Story Modal rendered via Portal so fixed positioning always centers over viewport */}
      {activeStory &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={() => setActiveStory(null)} />
            <div className="relative bg-cream rounded-2xl sm:rounded-[2rem] w-full max-w-2xl max-h-[82vh] overflow-y-auto shadow-2xl border border-white/60">
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="sticky top-3 float-right m-3 sm:m-4 p-2 rounded-full bg-white text-navy hover:bg-primary hover:text-white transition-colors z-10 shadow-md"
                aria-label="Close Story"
              >
                <X size={18} />
              </button>
              <div className="p-5 sm:p-10">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary/40 text-navy font-extrabold text-[10px] sm:text-xs uppercase tracking-wider mb-3">
                  {activeStory.tag}
                </span>
                <h2 className="text-lg sm:text-3xl font-extrabold text-navy mb-4 sm:mb-6 pb-3 border-b border-navy/10 pr-8">
                  {activeStory.title}: {activeStory.name}
                </h2>
                <div className="text-muted text-xs sm:text-lg leading-relaxed space-y-3 sm:space-y-4">
                  {activeStory.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Impact;
