import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'zoom';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-7',
  down: 'opacity-0 -translate-y-7',
  left: 'opacity-0 -translate-x-4 sm:-translate-x-8',
  right: 'opacity-0 translate-x-4 sm:translate-x-8',
  zoom: 'opacity-0 scale-95 translate-y-4',
};

const VISIBLE_CLASSES = 'opacity-100 translate-x-0 translate-y-0 scale-100';

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 650,
  className = '',
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const revealIfInView = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh - 16 && rect.bottom >= 0) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -12px 0px',
      }
    );

    observer.observe(node);

    // Fallback for fast mobile touch/momentum scrolling
    const onScroll = () => {
      if (revealIfInView() && once) {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    revealIfInView();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${isVisible ? delay : 0}ms`,
      }}
      className={[
        'transition-all ease-out will-change-transform',
        isVisible ? VISIBLE_CLASSES : HIDDEN_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
