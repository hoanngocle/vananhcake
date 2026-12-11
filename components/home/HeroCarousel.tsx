'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import source from '@/data/source.json';
export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => { clearInterval(timer); if (!motion.matches) timer = setInterval(() => setActive(n => (n + 1) % source.slides.length), 5000); };
    sync(); motion.addEventListener('change', sync);
    return () => { clearInterval(timer); motion.removeEventListener('change', sync); };
  }, []);
  return <section id="home-section" className="hero" aria-label="Bánh và ưu đãi nổi bật" aria-roledescription="carousel">
    <div className="home-slider owl-carousel react-hero">
      {source.slides.map((slide, index) => <div key={slide.image} className={`slider-item react-slide ${index === active ? 'is-active' : ''}`} style={{ backgroundImage: `url("${slide.image}")` }} aria-hidden={index !== active} inert={index !== active}>
        <div className="overlay" /><div className="container"><div className="row slider-text justify-content-center align-items-center">
          <div className={`col-banner text-center ${index === active ? 'hero-text-enter' : ''}`}>
            {index === 0 ? <h1 className="mb-2 text-nowrap font-res">{slide.title}</h1> : <h2 className="mb-2 text-nowrap font-res">{slide.title}</h2>}
            <h2 className="mb-2 text-nowrap font-sub">{slide.subtitle}</h2>
            <div><Link href="/menu" className="btn btn-primary mr-1">Xem menu</Link><Link href="/contact" className="btn btn-primary ml-1">Tìm hiểu thêm</Link></div>
          </div>
        </div></div>
      </div>)}
      <div className="owl-dots" aria-label="Chọn banner">{source.slides.map((slide, index) => <button key={slide.image} className={`owl-dot ${active === index ? 'active' : ''}`} aria-label={`Banner ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)}><span /></button>)}</div>
    </div>
  </section>;
}
