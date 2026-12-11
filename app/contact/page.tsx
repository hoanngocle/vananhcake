import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import Reveal from '@/components/motion/Reveal';
import Socials from '@/components/layout/Socials';
import ContactForm from '@/components/contact/ContactForm';
import MapCarousel from '@/components/contact/MapCarousel';
export const metadata: Metadata = { title: 'Liên hệ' };
export default function Contact() {
  return <><div className="hero-wrap hero-bread" style={{ backgroundImage: 'url("/legacy/img/home/bg-4.webp")' }}><div className="container"><div className="row no-gutters slider-text align-items-center justify-content-center"><Reveal className="col-md-9 text-center"><p className="breadcrumbs"><span className="mr-2"><Link href="/">Trang chủ</Link></span>/<span>Liên hệ</span></p><h1 className="mb-0 bread">Liên hệ</h1></Reveal></div></div></div>
    <section className="ftco-section contact-section bg-light"><div className="container">
      <div className="row d-flex mb-5 contact-info justify-content-around">
        <div className="col-md-4 d-flex"><div className="info bg-white p-3"><p>Địa chỉ:</p>{siteConfig.addresses.map((address,index) => <p key={address}>{index+1}. Cơ sở {index+1} : {address}</p>)}</div></div>
        <div className="col-md-4 d-flex"><div className="info bg-white p-3"><p>Số Điện Thoại:</p>{siteConfig.contactPhones.map((phone,index) => <p key={phone}>{index === 0 ? 'Hotline' : `Cơ sở ${index}`} : <a href={`tel:${phone.replaceAll(' ','')}`}>{phone}</a></p>)}</div></div>
        <div className="col-md-4 d-flex"><div className="info bg-white p-4 d-flex flex-column justify-content-center align-items-center"><p>Mạng xã hội</p><Socials /></div></div>
      </div>
      <div className="row block-9"><div className="col-md-6 order-md-last d-flex"><ContactForm /></div><div className="col-md-6 d-flex"><MapCarousel /></div></div>
    </div></section>
  </>;
}
