import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Horizontal snap-swipe carousel showing 2 cards at a time on mobile (>=340px),
 * supporting both automatic swiping (when visible & idle) and full user touch/click control.
 */
const SwipeTrack = ({
  children,
  itemCount,
  desktopClassName = 'md:grid md:grid-cols-3 md:gap-7',
  forceCarouselOnDesktop = false,
  autoPlayMs = 3800,
}) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const pauseRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const [inView, setInView] = useState(false);

  // Track whether carousel is visible so off-screen carousels don't waste battery/CPU
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pauseAuto = useCallback(() => {
    pauseRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  }, []);

  const scheduleResume = useCallback((delay = 4200) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pauseRef.current = false;
    }, delay);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setActiveDot(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const steps = Math.max(1, itemCount - 1);
    setActiveDot(Math.min(steps, Math.round(ratio * steps)));
  };

  const scrollByCard = useCallback(
    (dir, fromUser = true) => {
      const el = trackRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) return;

      if (fromUser) {
        pauseAuto();
        scheduleResume(4500);
      }

      if (dir > 0 && el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (dir < 0 && el.scrollLeft <= 8) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        const step = Math.max(160, el.clientWidth * 0.52);
        el.scrollBy({ left: dir * step, behavior: 'smooth' });
      }
    },
    [pauseAuto, scheduleResume]
  );

  const scrollToDot = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) return;

    pauseAuto();
    scheduleResume(4500);

    const steps = Math.max(1, itemCount - 1);
    const targetLeft = (idx / steps) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  // Auto-swipe timer (runs only when visible, scrollable, and not paused by user)
  useEffect(() => {
    if (!inView || itemCount <= 1 || !autoPlayMs) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      if (!pauseRef.current) {
        scrollByCard(1, false);
      }
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [inView, itemCount, autoPlayMs, scrollByCard]);

  const trackLayout = forceCarouselOnDesktop
    ? 'flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth gap-3 sm:gap-6 pb-2'
    : `flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth gap-3 pb-2 md:overflow-visible md:pb-0 ${desktopClassName}`;

  return (
    <div
      ref={containerRef}
      onMouseEnter={pauseAuto}
      onMouseLeave={() => scheduleResume(1200)}
      onTouchStart={pauseAuto}
      onTouchEnd={() => scheduleResume(4200)}
      onPointerDown={pauseAuto}
      onPointerUp={() => scheduleResume(4200)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={trackLayout}
      >
        {children}
      </div>

      {/* Interactive Swipe Controls & Clickable Indicator Dots */}
      {itemCount > 1 && (
        <div className={`${forceCarouselOnDesktop ? 'flex' : 'flex md:hidden'} items-center justify-center gap-3 mt-3`}>
          <button
            type="button"
            onClick={() => scrollByCard(-1, true)}
            aria-label="Previous slide"
            className="w-7 h-7 rounded-full bg-white border border-navy/10 text-navy flex items-center justify-center shadow-sm active:scale-95 hover:border-primary/40 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: itemCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToDot(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeDot ? 'w-5 bg-primary' : 'w-1.5 bg-navy/20 hover:bg-navy/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(1, true)}
            aria-label="Next slide"
            className="w-7 h-7 rounded-full bg-white border border-navy/10 text-navy flex items-center justify-center shadow-sm active:scale-95 hover:border-primary/40 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default SwipeTrack;
