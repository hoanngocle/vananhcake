'use client';
import { useEffect, useRef, useState } from 'react';
import source from '@/data/source.json';
import Reveal from '@/components/motion/Reveal';
import { carouselLayout } from '@/lib/carousel-layout';
export default function Testimonials() {
  const length = source.testimonials.length;
  const [position, setPosition] = useState(length);
  const [animate, setAnimate] = useState(true);
  const [width, setWidth] = useState(0);
  const [count, setCount] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const active = position % length;
  useEffect(() => {
    const resize = () => { setCount(innerWidth >= 1000 ? 3 : innerWidth >= 600 ? 2 : 1); setWidth(viewport.current?.clientWidth ?? 0); };
    resize(); window.addEventListener('resize', resize);
    const observer = new ResizeObserver(resize);
    if (viewport.current) observer.observe(viewport.current);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => { clearInterval(timer); if (!motion.matches) timer = setInterval(() => setPosition(n => n + 1), 5000); };
    sync(); motion.addEventListener('change', sync);
    return () => { clearInterval(timer); observer.disconnect(); window.removeEventListener('resize', resize); motion.removeEventListener('change', sync); };
  }, []);
  useEffect(() => {
    if (animate) return;
    let second = 0;
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(() => setAnimate(true)); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second); };
  }, [animate]);
  const layout = carouselLayout(width, count, position);
  return <section className="ftco-section" aria-label="Đánh giá của khách hàng"><div className="container">
    <div className="row justify-content-center mb-5 pb-3"><Reveal className="col-md-7 heading-section text-center"><span className="subheading">Khách hàng nói gì về chúng tôi</span><h2 className="mb-4">Những chia sẻ gần đây</h2><p /></Reveal></div>
    <Reveal className="row"><div className="col-md-12"><div className="carousel-testimony owl-carousel react-testimonials" aria-roledescription="carousel">
      <div className="testimonials-window" ref={viewport}><div className="testimonials-track" style={{ '--visible-count': count, transform: `translate3d(${-layout.offset}px,0,0)`, transition: animate ? 'transform 250ms ease' : 'none' } as React.CSSProperties} onTransitionEnd={event => {
        if (event.target === event.currentTarget && position >= length * 2) { setAnimate(false); setPosition(length); }
      }}>
        {Array.from({ length: length * 3 }, (_, index) => {
          const item = source.testimonials[index % length];
          return <div className="testimonials-item" key={index} aria-hidden={index < layout.firstVisible || index > layout.lastVisible}><div className="testimony-wrap p-4 pb-5"><div className="user-img mb-5" style={{ backgroundImage: `url("${item.image}")` }} /><div className="text text-center"><p className="mb-5 pl-4 line">{item.text}</p><p className="name">{item.name}</p><span className="position">{item.position}</span></div></div></div>;
        })}
      </div></div>
      <div className="owl-dots" aria-label="Chọn đánh giá">{source.testimonials.map((item,index) => <button key={item.name} className={`owl-dot ${index === active ? 'active' : ''}`} aria-label={`Đánh giá ${index+1}`} aria-pressed={index === active} onClick={() => setPosition(length + index)}><span /></button>)}</div>
    </div></div></Reveal>
  </div></section>;
}
