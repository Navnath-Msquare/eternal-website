import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  onOpenGetApp: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'Showcase', href: '#showcase', id: 'showcase' },
  { label: 'App Preview', href: '#preview', id: 'preview' },
  { label: 'Privacy & Safety', href: '#features', id: 'features' },
  { label: 'Plans', href: '#plans', id: 'plans' },
  { label: 'Stories', href: '#stories', id: 'stories' },
];

export function Navbar({ onOpenGetApp }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const scrollLockUntilRef = useRef(0);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollLockUntilRef.current = performance.now() + 1000;
  };

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 24);

      if (performance.now() < scrollLockUntilRef.current) {
        return;
      }

      const triggerLine = scrollTop + 160;
      let currentId = 'top';
      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
        currentId = NAV_LINKS[NAV_LINKS.length - 1].id;
      } else {
        for (const item of NAV_LINKS) {
          const el = document.getElementById(item.id);
          if (el) {
            const top = el.getBoundingClientRect().top + scrollTop;
            if (top <= triggerLine) {
              currentId = item.id;
            }
          }
        }
      }
      setActiveId(currentId);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScrollState);
    };

    const clearScrollLock = () => {
      scrollLockUntilRef.current = 0;
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('wheel', clearScrollLock, { passive: true });
    window.addEventListener('touchstart', clearScrollLock, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('wheel', clearScrollLock);
      window.removeEventListener('touchstart', clearScrollLock);
    };
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300',
        scrolled
          ? 'border-amber-300/25 bg-[#190509]/95 shadow-2xl shadow-black/50'
          : 'border-amber-200/15 bg-[#240a0e]/85',
      ].join(' ')}
    >
      <div
        className={[
          'mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8',
          scrolled ? 'py-2.5' : 'py-3',
        ].join(' ')}
      >
        <a
          href="#top"
          onClick={() => handleNavClick('top')}
          className="group flex items-center gap-2.5 sm:gap-3.5"
        >
          <div className="h-11 w-11 overflow-hidden rounded-xl border border-amber-300/45 bg-[#320d13] shadow-lg transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13 md:h-14 md:w-14">
            <img
              src="/eternallogo.jpg"
              alt="Eternal Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="font-serif-display block text-xl font-bold tracking-wider text-[#F7DF9C] sm:text-2xl">
              ETERNAL
            </span>
            <span className="block text-[9px] font-medium tracking-widest text-rose-200/75 uppercase sm:text-[10px]">
              Designed to Be Deleted
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-amber-200/15 bg-white/[0.04] p-1 backdrop-blur-md lg:flex xl:gap-1 xl:p-1.5"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={[
                  'relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 xl:px-4 xl:py-2 xl:text-sm',
                  isActive
                    ? 'bg-gradient-to-r from-[#F7DF9C] to-amber-300 text-[#240a0e] shadow-md shadow-amber-400/25'
                    : 'text-rose-100/85',
                ].join(' ')}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenGetApp}
            className="inline-flex whitespace-nowrap items-center rounded-full bg-gradient-to-r from-[#F7DF9C] to-amber-300 px-4 py-2 text-xs font-bold text-[#240a0e] shadow-lg shadow-amber-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-xl hover:shadow-amber-400/30 hover:brightness-105 xl:px-5 xl:py-2.5 xl:text-sm"
          >
            Get Eternal App
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-xl border border-amber-200/25 bg-white/5 p-2.5 text-[#F7DF9C] transition-transform duration-200 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-amber-200/15 bg-[#1b070a]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={[
                    'rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-[#F7DF9C] to-amber-300 text-[#240a0e] shadow-md shadow-amber-400/20'
                      : 'text-rose-100',
                  ].join(' ')}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenGetApp();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#F7DF9C] to-amber-300 px-5 py-3 text-sm font-bold text-[#240a0e] shadow-lg shadow-amber-500/20 transition-all hover:brightness-105"
            >
              Get Eternal App
            </button>
          </div>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-rose-500 via-[#F7DF9C] to-amber-300 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
