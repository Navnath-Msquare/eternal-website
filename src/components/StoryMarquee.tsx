import { ShieldCheck } from 'lucide-react';
import { MARQUEE_CARDS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

export function StoryMarquee() {
  const repeatedCards = [...MARQUEE_CARDS, ...MARQUEE_CARDS];

  return (
    <section
      id="showcase"
      className="marquee-wrapper overflow-hidden border-y border-amber-200/10 bg-[#1a0609]/80 py-10"
    >
      <ScrollReveal variant="up">
        <div className="mx-auto mb-6 flex max-w-7xl flex-col justify-between gap-2 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#F7DF9C] uppercase">
              Real Prompts. Real Vibes.
            </p>
            <h2 className="font-serif-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Authentic Profiles. Protected Privacy.
            </h2>
          </div>
          <p className="text-xs text-rose-200/70">Live auto-scrolling profile prompts</p>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={120}>
        <div className="animate-marquee gap-5 px-4">
        {repeatedCards.map((card, idx) => (
          <article
            key={`${card.id}-${idx}`}
            className="group relative w-64 shrink-0 overflow-hidden rounded-3xl border border-amber-200/20 bg-[#2b0c11] shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F7DF9C]/65 hover:bg-[#3f121a] hover:shadow-2xl hover:shadow-amber-400/15 sm:w-72 lg:w-80"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <img
                src={card.image}
                alt={card.tag}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b0c11] via-transparent to-black/25" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                {card.tag}
              </span>
            </div>

            <div className="p-4">
              <p className="text-[11px] font-semibold tracking-wide text-[#F7DF9C] uppercase">
                {card.meta}
              </p>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-rose-100/85">
                "{card.prompt}"
              </p>
            </div>
          </article>
        ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
