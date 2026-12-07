import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { COUPLE_STORIES } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % COUPLE_STORIES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="stories"
      className="border-t border-amber-200/10 bg-[#FFF8F9] py-16 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest text-rose-700 uppercase">
              Success Stories
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-[#240a0e] sm:text-4xl">
              Couples Who Deleted Eternal
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + COUPLE_STORIES.length) % COUPLE_STORIES.length)
              }
              aria-label="Previous couple story"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 bg-white text-[#240a0e] shadow-xs hover:bg-rose-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % COUPLE_STORIES.length)}
              aria-label="Next couple story"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 bg-white text-[#240a0e] shadow-xs hover:bg-rose-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="zoom" delay={120}>
          <div className="overflow-hidden rounded-[2rem] border border-rose-200 bg-white shadow-xl shadow-rose-900/5 transition-all duration-300 hover:border-rose-400 hover:bg-rose-50/40 hover:shadow-2xl hover:shadow-rose-900/10">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {COUPLE_STORIES.map((story) => (
              <div
                key={story.id}
                className="grid w-full shrink-0 grid-cols-1 items-center md:grid-cols-12"
              >
                <div className="h-56 w-full overflow-hidden sm:h-64 md:col-span-5 md:h-full md:min-h-[320px]">
                  <img
                    src={story.image}
                    alt={story.names}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-8 md:col-span-7 lg:p-10">
                  <Quote className="h-8 w-8 text-rose-300" />
                  <p className="mt-4 text-base leading-relaxed font-medium text-slate-700 sm:text-lg">
                    "{story.quote}"
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-rose-100 pt-4">
                    <div>
                      <p className="text-base font-bold text-[#240a0e]">{story.names}</p>
                      <p className="text-xs text-slate-500">{story.matchTag}</p>
                    </div>
                    <span className="rounded-full bg-[#240a0e] px-3.5 py-1 text-xs font-semibold text-[#F7DF9C]">
                      {story.timeline}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
