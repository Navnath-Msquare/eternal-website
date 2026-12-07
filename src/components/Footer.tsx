import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onOpenGetApp: () => void;
}

export function Footer({ onOpenGetApp }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-amber-300/35 bg-[#120709] pt-8 pb-10 text-rose-50 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
      <img
        src="/footer-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#140508]/75 via-[#1a070b]/55 to-[#120407]/85"
      />

      <ScrollReveal variant="up" className="relative z-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 sm:gap-6 sm:px-6 lg:flex-row lg:items-start lg:px-8">
        <div className="flex items-center gap-4">
          <img
            src="/eternallogo.jpg"
            alt="Eternal Logo"
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-amber-300/50 object-cover shadow-xl shadow-black/50 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
          />
          <div>
            <p className="font-serif-display text-2xl font-bold tracking-wider text-[#F7DF9C] drop-shadow-sm sm:text-3xl">
              ETERNAL
            </p>
            <p className="mt-0.5 text-xs text-rose-100/90 sm:text-sm">
              Designed to be deleted • Real connections offline
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-rose-50/95 sm:gap-6 lg:pt-1">
          <a href="#showcase" className="transition-colors hover:text-[#F7DF9C]">
            Showcase
          </a>
          <a href="#preview" className="transition-colors hover:text-[#F7DF9C]">
            App Preview
          </a>
          <a href="#features" className="transition-colors hover:text-[#F7DF9C]">
            Privacy &amp; Safety
          </a>
          <a href="#plans" className="transition-colors hover:text-[#F7DF9C]">
            Plans
          </a>
          <button
            type="button"
            onClick={onOpenGetApp}
            className="rounded-full border border-amber-300/50 bg-black/35 px-4 py-1.5 font-semibold text-[#F7DF9C] backdrop-blur-md transition hover:bg-[#F7DF9C] hover:text-[#240a0e]"
          >
            Get the App
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 px-4 pt-6 text-center text-[11px] text-rose-100/75 sm:mt-16 sm:px-6 lg:mt-20 lg:px-8">
        © {new Date().getFullYear()} Eternal Dating Platform. Built for 18+ verified adults with
        privacy-first protection.
        </div>
      </ScrollReveal>
    </footer>
  );
}
