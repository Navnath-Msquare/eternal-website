import { CheckCircle2, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { APP_PREVIEW_SLIDES } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

export function AppShowcaseSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APP_PREVIEW_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = APP_PREVIEW_SLIDES[activeIndex];

  return (
    <section id="preview" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <ScrollReveal variant="up">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 lg:flex-row lg:items-end">
        <div>
          <span className="inline-block text-xs font-bold tracking-widest text-[#F7DF9C] uppercase">
            Interactive App Walkthrough
          </span>
          <h2 className="font-serif-display mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Every Screen Built for{' '}
            <span className="text-[#F7DF9C]">Real Trust</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {APP_PREVIEW_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={[
                'rounded-full px-4 py-2 text-xs font-semibold transition-all',
                activeIndex === idx
                  ? 'bg-[#F7DF9C] text-[#240a0e] shadow-md'
                  : 'border border-amber-200/20 bg-white/5 text-rose-100 hover:bg-white/10',
              ].join(' ')}
            >
              {slide.badge}
            </button>
          ))}
        </div>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="zoom" delay={100}>
        <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] border border-amber-200/20 bg-gradient-to-br from-[#350e15] via-[#240a0e] to-[#170509] p-5 shadow-2xl sm:p-8 md:grid-cols-12 md:gap-8 lg:gap-10 lg:p-10">
          {/* Left Animated Phone Mockup Frame */}
          <ScrollReveal variant="left" delay={180} className="flex justify-center md:col-span-5">
          <div className="relative w-full max-w-[270px] rounded-[2.4rem] border-[6px] border-amber-200/30 bg-[#140508] p-2.5 shadow-2xl shadow-black/80 sm:max-w-[290px] sm:rounded-[2.6rem] sm:p-3 lg:max-w-[300px]">
            {/* Notch */}
            <div className="mx-auto mb-3 h-5 w-28 rounded-full bg-[#2b0d13]" />

            <div className="overflow-hidden rounded-[1.9rem] bg-[#240a0e]">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {APP_PREVIEW_SLIDES.map((slide) => (
                  <div key={slide.id} className="w-full shrink-0 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src="/eternallogo.jpg"
                          alt="Eternal"
                          className="h-7 w-7 rounded-lg border border-amber-300/30 object-cover"
                        />
                        <span className="text-xs font-bold text-[#F7DF9C]">ETERNAL</span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                        <Lock className="h-2.5 w-2.5" />
                        Protected
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#FFFDF9] p-4 text-slate-900 shadow-lg">
                      <p className="text-sm font-extrabold text-[#240a0e]">
                        {slide.mockHeader}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-rose-600">
                        {slide.mockSubheader}
                      </p>

                      <div className="mt-3 space-y-2">
                        {slide.mockCards.map((card) => (
                          <div
                            key={card.title}
                            className="rounded-xl border border-rose-100 bg-rose-50/70 p-2.5 transition-colors duration-200 hover:border-rose-300 hover:bg-rose-100/90"
                          >
                            <p className="text-xs font-bold text-slate-900">{card.title}</p>
                            <p className="text-[11px] text-slate-600">{card.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Right Details Column */}
          <ScrollReveal variant="right" delay={240} className="md:col-span-7">
          <span className="inline-block rounded-full border border-amber-300/35 bg-amber-300/10 px-3.5 py-1 text-xs font-bold tracking-wider text-[#F7DF9C] uppercase">
            {current.badge}
          </span>

          <h3 className="font-serif-display mt-4 text-2xl font-bold text-white sm:text-4xl">
            {current.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-rose-100/85 sm:text-base">
            {current.description}
          </p>

          <ul className="mt-6 space-y-3">
            {current.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-rose-50">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + APP_PREVIEW_SLIDES.length) % APP_PREVIEW_SLIDES.length
                )
              }
              aria-label="Previous screen preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 bg-white/5 text-[#F7DF9C] transition hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % APP_PREVIEW_SLIDES.length)}
              aria-label="Next screen preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 bg-white/5 text-[#F7DF9C] transition hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-2 text-xs font-medium text-rose-200/75">
              Slide {activeIndex + 1} of {APP_PREVIEW_SLIDES.length}
            </span>
          </div>
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </section>
  );
}
