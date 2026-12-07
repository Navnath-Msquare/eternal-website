import { Heart, ShieldCheck, UserCheck } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteContent';
import { ScrollReveal } from './ScrollReveal';

const STEP_ICONS = [UserCheck, ShieldCheck, Heart];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-amber-200/10 bg-[#FFF8F9] py-14 text-slate-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3.5 py-1 text-xs font-bold tracking-widest text-rose-700 uppercase">
              Simple 3-Step Journey
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-bold text-[#240a0e] sm:text-4xl lg:text-5xl">
              How Eternal Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Built to take you from verified online introductions to genuine offline conversations
              without games or ghost profiles.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Heart;
            return (
              <ScrollReveal key={item.step} variant="up" delay={idx * 110} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-rose-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-400 hover:bg-gradient-to-br hover:from-rose-50 hover:to-amber-50/80 hover:shadow-xl hover:shadow-rose-900/10 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif-display text-3xl font-bold text-rose-300 transition-colors group-hover:text-rose-500">
                        {item.step}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#240a0e] text-[#F7DF9C] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-rose-600 group-hover:to-amber-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#240a0e] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-rose-100 pt-4">
                    <span className="inline-block rounded-full bg-rose-100/80 px-3 py-1 text-xs font-semibold text-rose-800">
                      {item.highlight}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
