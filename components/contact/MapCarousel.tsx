'use client';
import { useState } from 'react';
import { siteConfig } from '@/lib/site-config';
export default function MapCarousel() {
  const [active, setActive] = useState(0);
  return <div id="map" className="carousel slide w-100 map-carousel" aria-roledescription="carousel" aria-label="Bản đồ các cơ sở">
    <div className="carousel-inner">{siteConfig.maps.map((map, index) => <div key={map} className={`carousel-item ${index === active ? 'active' : ''}`} aria-hidden={index !== active} inert={index !== active}>
      <div className="bg-white" id={`map${index+1}`}><iframe src={map} title={`Bản đồ cơ sở ${index+1}: ${siteConfig.addresses[index]}`} width="600" height="610" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </div>)}</div>
    <button type="button" className="carousel-control-prev" aria-label="Bản đồ trước" onClick={() => setActive(n => (n + siteConfig.maps.length - 1) % siteConfig.maps.length)}><span className="carousel-control-prev-icon" aria-hidden="true" /></button>
    <button type="button" className="carousel-control-next" aria-label="Bản đồ sau" onClick={() => setActive(n => (n + 1) % siteConfig.maps.length)}><span className="carousel-control-next-icon" aria-hidden="true" /></button>
    <span className="sr-only" aria-live="polite">Đang xem cơ sở {active+1}</span>
  </div>;
}
