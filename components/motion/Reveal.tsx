'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export default function Reveal({ children, className = '', delayMs = 0 }: { children: ReactNode; className?: string; delayMs?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'initial' | 'pending' | 'visible'>('initial');
  useEffect(() => {
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    setPhase('pending');
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        timer = setTimeout(() => setPhase('visible'), 100 + delayMs);
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    observer.observe(ref.current);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, [delayMs]);
  return <div ref={ref} className={`ftco-animate ${className} ${phase === 'pending' ? 'reveal-pending' : ''} ${phase === 'visible' ? 'fadeInUp ftco-animated' : ''}`}>{children}</div>;
}
