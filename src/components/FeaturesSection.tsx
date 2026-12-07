import {
  BadgeCheck,
  CalendarHeart,
  EyeOff,
  MapPin,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const FEATURES = [
  {
    icon: MapPin,
    title: 'Near Me Within 15 km',
    description:
      'Smart GPS distance sorting shows genuine nearby matches first, strictly filtering out incomplete profiles.',
  },
  {
    icon: ShieldAlert,
    title: 'Screenshot Protection',
    description:
      'Built-in screen capture protection across Discover and Likes You keeps your photos safe from unauthorized screenshots.',
  },
  {
    icon: EyeOff,
    title: 'Sign-Up Contact Block List',
    description:
      'Enter phone numbers of family, coworkers, or exes right at registration so neither side ever sees the other.',
  },
  {
    icon: BadgeCheck,
    title: 'Face Check Selfie Verification',
    description:
      'Quick selfie verification builds real confidence across every conversation, with admin verification review.',
  },
  {
    icon: Scale,
    title: 'Zero Silent Bans & Fair Appeals',
    description:
      'Every moderation restriction shows a clear written reason with an instant appeals workflow and refund review.',
  },
  {
    icon: CalendarHeart,
    title: '18+ Verified & Calendar DOB',
    description:
      'Strict age verification paired with fast OTP login and easy calendar birth-date selection during onboarding.',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-amber-200/10 bg-[#FFF8F9] py-16 text-slate-900 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-rose-100 px-3.5 py-1 text-xs font-bold tracking-widest text-rose-700 uppercase">
              Built Around Trust &amp; Privacy
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-bold text-[#240a0e] sm:text-4xl lg:text-5xl">
              Why Singles Switch to Eternal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Every feature solves the real frustrations of modern dating apps — privacy anxiety,
              fake profiles, unexplained bans, and paywalls.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.title}
                variant="up"
                delay={idx * 90}
                className="h-full"
              >
                <div className="group h-full rounded-3xl border border-rose-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-400 hover:bg-gradient-to-br hover:from-rose-50 hover:to-amber-50/80 hover:shadow-xl hover:shadow-rose-900/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#240a0e] text-[#F7DF9C] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-rose-600 group-hover:to-amber-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#240a0e]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
