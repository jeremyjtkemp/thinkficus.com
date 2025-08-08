"use client";
import { useEffect, useRef } from 'react';
import clsx from 'clsx';

type Props = {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  delayMs?: number;
  durationMs?: number;
};

export default function Reveal({
  children,
  className,
  direction = 'up',
  delayMs = 0,
  durationMs = 1000,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.setProperty('--enter-delay', `${delayMs}ms`);
            el.style.setProperty('--enter-duration', `${durationMs}ms`);
            el.classList.add('enter');
            el.classList.add(`enter-${direction}`);
            observer.unobserve(el);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs, direction, durationMs]);

  return <div ref={ref} className={clsx('will-change-transform', className)}>{children}</div>;
}


