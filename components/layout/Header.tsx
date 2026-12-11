'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/lib/site-config';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const update = () => setScroll(window.scrollY);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <nav className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light ${scroll > 150 ? `scrolled ${scroll > 350 ? 'awake' : 'sleep'}` : ''}`} id="ftco-navbar" aria-label="Điều hướng chính">
    <div className="container">
      <Link className="navbar-brand" href="/" aria-label={`${siteConfig.name} — Trang chủ`} onClick={() => setOpen(false)}>
        <img className="scaleL brand-logo" src={siteConfig.logo} width="140" height="70" alt={siteConfig.name} />
      </Link>
      <button className="scaleR navbar-toggler" type="button" aria-controls="ftco-nav" aria-expanded={open} aria-label={open ? 'Đóng menu' : 'Mở menu'} onClick={() => setOpen(!open)}>
        <span className="menu-bars" aria-hidden="true"><i /><i /><i /></span> Menu
      </button>
      <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="ftco-nav" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
        <ul className="navbar-nav ml-auto">
          {siteConfig.nav.map(item => <li className={`scaleR nav-item ${pathname === item.href ? 'active' : ''}`} key={item.href}>
            <Link className="nav-link" href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
          </li>)}
        </ul>
      </div>
    </div>
  </nav>;
}
