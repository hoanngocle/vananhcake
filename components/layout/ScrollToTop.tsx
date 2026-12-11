'use client';
import { useRef, useEffect } from 'react';
export default function ScrollToTop() {
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const scroll = () => {
    cancelAnimationFrame(frame.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0,0); return; }
    const start = window.scrollY, began = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - began) / 500, 1);
      const ease = t === 0 || t === 1 ? t : t < .5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2;
      window.scrollTo(0, start * (1 - ease));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  return <div className="mouse"><button type="button" className="mouse-icon" aria-label="Về đầu trang" onClick={scroll}><span className="mouse-wheel"><span className="ion-ios-arrow-up" aria-hidden="true" /></span></button></div>;
}
