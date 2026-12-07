import { Check, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PLAN_TIERS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="plans" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#F7DF9C] uppercase">
              Fair &amp; Accessible Pricing
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Meet Eternal Lite &amp; Premium Plans
            </h2>
            <p className="mt-2 max-w-xl text-sm text-rose-100/80 sm:text-base">
              Need smarter filters and custom city boundaries without a hefty price tag? Try our
              affordable <strong className="text-[#F7DF9C]">Eternal Lite</strong> budget pass.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full border border-amber-200/25 bg-white/5 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={[
                'rounded-full px-5 py-2 text-xs font-bold transition-all',
                !yearly ? 'bg-[#F7DF9C] text-[#240a0e]' : 'text-rose-100 hover:text-white',
              ].join(' ')}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={[
                'rounded-full px-5 py-2 text-xs font-bold transition-all',
                yearly ? 'bg-[#F7DF9C] text-[#240a0e]' : 'text-rose-100 hover:text-white',
              ].join(' ')}
            >
              Yearly (Save 30%)
            </button>
          </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {PLAN_TIERS.map((tier, idx) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <ScrollReveal
                key={tier.id}
                variant="up"
                delay={idx * 100}
                className="h-full"
              >
                <div
                  className={[
                    'flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5',
                    isFeatured
                      ? 'border-2 border-[#F7DF9C] bg-gradient-to-b from-[#4a141d] to-[#290b10] shadow-2xl shadow-amber-500/15 hover:border-amber-200 hover:from-[#5c1924] hover:to-[#360e15] hover:shadow-amber-400/25'
                      : 'border border-amber-200/20 bg-white/5 backdrop-blur-md hover:border-[#F7DF9C]/65 hover:bg-gradient-to-b hover:from-[#41121a] hover:to-[#26090e] hover:shadow-xl hover:shadow-amber-500/10',
                  ].join(' ')}
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                    {tier.badge && (
                      <span
                        className={[
                          'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase',
                          isFeatured
                            ? 'bg-[#F7DF9C] text-[#240a0e]'
                            : 'bg-white/15 text-[#F7DF9C]',
                        ].join(' ')}
                      >
                        {isFeatured && <Sparkles className="h-3 w-3" />}
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-[#F7DF9C]">
                      {yearly ? tier.yearlyPrice : tier.monthlyPrice}
                    </span>
                    <span className="text-xs text-rose-200/75">
                      {tier.id === 'free' ? 'forever' : yearly ? '/ year' : '/ month'}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-rose-100/80">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-rose-50">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={[
                    'mt-7 w-full rounded-full py-3 text-xs font-bold transition-all',
                    isFeatured
                      ? 'bg-[#F7DF9C] text-[#240a0e] hover:brightness-105'
                      : 'border border-amber-200/30 bg-white/10 text-white hover:bg-white/20',
                  ].join(' ')}
                >
                  Choose {tier.name}
                </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
