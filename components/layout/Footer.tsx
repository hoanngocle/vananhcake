import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import Socials from './Socials';
import ScrollToTop from './ScrollToTop';
export default function Footer() {
  return <footer className="ftco-footer ftco-section"><div className="container">
    <div className="row"><ScrollToTop /></div>
    <div className="row mb-5">
      <div className="col-md"><div className="ftco-footer-widget mb-4">
        <h2 className="ftco-heading-2"><Link href="/"><img src={siteConfig.logo} width="300" height="147" className="footer-logo" alt={siteConfig.name} /></Link></h2>
        <p>{siteConfig.description}</p><Socials />
      </div></div>
      <div className="col-md"><div className="ftco-footer-widget mb-4 ml-md-5"><h2 className="ftco-heading-2">Menu</h2>
        <ul className="list-unstyled">{siteConfig.nav.map(item => <li key={item.href}><Link href={item.href} className="py-2 d-block">{item.label}</Link></li>)}</ul>
      </div></div>
      <div className="col-md"><div className="ftco-footer-widget mb-4"><h2 className="ftco-heading-2">Hãy đến với chúng tôi</h2><div className="block-23 mb-3"><ul>
        {siteConfig.addresses.map((address, index) => <li key={address}><span className="icon icon-map-marker" aria-hidden="true" /><div className="d-flex flex-column"><span className="text">Cơ sở {index + 1} : {address}</span><p className="text">Hotline : <a href={`tel:${siteConfig.footerPhones[index].replaceAll(' ', '')}`}>{siteConfig.footerPhones[index]}</a></p></div></li>)}
        <li><a href={`mailto:${siteConfig.email}`}><span className="icon icon-envelope" aria-hidden="true" /><span className="text">{siteConfig.email}</span></a></li>
      </ul></div></div></div>
    </div>
    <div className="row"><div className="col-md-12 text-center"><p>
      {/* Original template attribution retained. Template is licensed under CC BY 3.0. */}
      Copyright © {new Date().getFullYear()} Xây dựng và thiết kế | Bộ môn Công nghệ thông tin FPL Hải Phòng Hợp tác cùng DEV TEAM K18 FPT Polytechnic Hải Phòng
    </p></div></div>
  </div></footer>;
}
