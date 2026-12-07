import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { DATING_FAQS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

interface FaqSectionProps {
  onOpenGetApp: () => void;
}

export function FaqSection({ onOpenGetApp }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(DATING_FAQS[0].id);

  return (
    <section id="faq" className="border-t border-amber-200/10 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro & Download CTA Card */}
          <ScrollReveal variant="left" className="lg:col-span-5">
            <span className="text-xs font-bold tracking-widest text-[#F7DF9C] uppercase">
              Questions &amp; Safety
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Everything You Should Know Before Matching
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/80 sm:text-base">
              Real relationships start with clarity and privacy. Here is how Eternal protects your
              identity, time, and conversations from day one.
            </p>

            <div className="mt-8 rounded-3xl border border-amber-300/30 bg-gradient-to-br from-[#3c1018] via-[#2b0b11] to-[#190509] p-6 shadow-xl transition-all duration-300 hover:border-[#F7DF9C]/65 hover:shadow-amber-500/15">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>18+ Verified Community</span>
              </div>
              <h3 className="font-serif-display mt-3 text-2xl font-bold text-[#F7DF9C]">
                Ready to Meet Someone Real?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-rose-100/80 sm:text-sm">
                Join Eternal on iOS or Android and start with 20 curated daily likes, Screenshot
                Shield, and Contact Block protection free.
              </p>
              <button
                type="button"
                onClick={onOpenGetApp}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F7DF9C] to-amber-300 px-6 py-3 text-sm font-bold text-[#240a0e] shadow-lg transition hover:brightness-105 sm:w-auto"
              >
                Get Eternal App
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </ScrollReveal>

          {/* Right Expandable FAQ Accordion */}
          <ScrollReveal variant="right" delay={120} className="lg:col-span-7">
            <div className="space-y-3.5">
              {DATING_FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={[
                      'rounded-2xl border transition-all duration-300',
                      isOpen
                        ? 'border-[#F7DF9C]/55 bg-[#360f16] shadow-lg shadow-amber-500/10'
                        : 'border-amber-200/20 bg-white/5 hover:border-amber-200/45 hover:bg-white/[0.08]',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-sm font-bold text-white sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={[
                          'h-5 w-5 shrink-0 text-[#F7DF9C] transition-transform duration-300',
                          isOpen ? 'rotate-180' : '',
                        ].join(' ')}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-5 pt-3 pb-5 text-xs leading-relaxed text-rose-100/85 sm:px-6 sm:text-sm">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
