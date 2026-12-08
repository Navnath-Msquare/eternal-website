import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

interface HeroSliderProps {
  onOpenGetApp: () => void;
}

export function HeroSlider({ onOpenGetApp }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frameId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setScrollOffset(Math.min(window.scrollY * 0.14, 70));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-rose-600/20 blur-3xl transition-transform duration-150 ease-out"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, -${scrollOffset * 0.7}px, 0)` }}
        className="pointer-events-none absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-amber-400/10 blur-3xl transition-transform duration-150 ease-out"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <ScrollReveal variant="left" className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#F7DF9C] backdrop-blur-md sm:px-4 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>The Dating App Designed to Be Deleted</span>
          </div>

          <h1 className="font-serif-display mt-5 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:mt-6 sm:text-5xl xl:text-6xl">
            Meet Someone Real{' '}
            <span className="bg-gradient-to-r from-[#F7DF9C] via-amber-200 to-rose-300 bg-clip-text text-transparent">
              Near You.
            </span>{' '}
            Leave Endless Swiping Behind.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-rose-100/80 sm:text-lg">
            Built for genuine relationships with{' '}
            <strong className="font-semibold text-white">50 km Near Me</strong> discovery,{' '}
            <strong className="font-semibold text-white">India Privacy Shield</strong>{' '}
            (screenshot protection &amp; contact pre-blocking), verified selfies, and transparent
            safety appeals.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onOpenGetApp}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-rose-950/50 transition-all hover:scale-[1.02] hover:brightness-110"
            >
              Download for iOS &amp; Android
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F7DF9C] backdrop-blur-md transition-colors hover:bg-white/10"
            >
              See How Eternal Works
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-8 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
            <div>
              <p className="text-lg font-extrabold text-[#F7DF9C] sm:text-2xl">50 km</p>
              <p className="mt-0.5 text-[11px] leading-snug text-rose-200/75 sm:text-xs">Near Me GPS Feed</p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#F7DF9C] sm:text-2xl">100%</p>
              <p className="mt-0.5 text-[11px] leading-snug text-rose-200/75 sm:text-xs">Completed Profiles Only</p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#F7DF9C] sm:text-2xl">₹149/mo</p>
              <p className="mt-0.5 text-[11px] leading-snug text-rose-200/75 sm:text-xs">Budget Eternal Lite Tier</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Animated Sliding Image Carousel */}
        <ScrollReveal variant="right" delay={120} className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-amber-200/25 bg-[#1a070b] shadow-2xl shadow-black/60">
            {/* Top Progress Indicators */}
            <div className="absolute top-4 right-5 left-5 z-20 flex gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <div
                    key={`${slide.id}-${activeIndex === idx ? 'active' : 'idle'}`}
                    className={[
                      'h-full rounded-full bg-[#F7DF9C]',
                      idx < activeIndex
                        ? 'w-full'
                        : idx === activeIndex
                          ? 'w-full animate-slide-progress'
                          : 'w-0',
                    ].join(' ')}
                  />
                </button>
              ))}
            </div>

            {/* Sliding Track */}
            <div className="relative aspect-[4/4.8] w-full overflow-hidden sm:aspect-[16/11] lg:aspect-[4/4.1]">
              <div
                className="flex h-full transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <div key={slide.id} className="relative h-full w-full shrink-0 overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className={[
                        'h-full w-full object-cover',
                        activeIndex === idx ? 'animate-kenburns' : '',
                      ].join(' ')}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#190508] via-[#190508]/25 to-transparent" />
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Animated Badge */}
            <div className="animate-float-slow absolute top-10 left-3 z-20 inline-flex items-center gap-1.5 rounded-2xl border border-emerald-300/30 bg-[#140508]/80 px-3 py-1.5 text-[11px] font-semibold text-emerald-200 backdrop-blur-md sm:top-12 sm:left-4 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 sm:h-4 sm:w-4" />
              <span>{currentSlide.trustBadge}</span>
            </div>

            {/* Bottom Slide Caption & Controls */}
            <div className="absolute right-0 bottom-0 left-0 z-20 p-4 sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                <div className="max-w-md">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#F7DF9C] uppercase sm:text-xs">
                    <BadgeCheck className="h-3.5 w-3.5 text-sky-400 sm:h-4 sm:w-4" />
                    <span>{currentSlide.eyebrow}</span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-white sm:mt-1.5 sm:text-2xl">
                    {currentSlide.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-rose-100/85 sm:mt-1.5 sm:text-sm">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:border-[#F7DF9C] hover:text-[#F7DF9C] sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:border-[#F7DF9C] hover:text-[#F7DF9C] sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
