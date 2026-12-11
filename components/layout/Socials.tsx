import { siteConfig } from '@/lib/site-config';
import Reveal from '@/components/motion/Reveal';
export default function Socials() {
  return <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
    {siteConfig.socials.map((social, index) => <li key={social.label}>
      <Reveal delayMs={index * 50}><a href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
        <span className={'icon' in social ? social.icon : undefined}>{'image' in social && <img src={social.image} width="90%" alt="" />}</span>
      </a></Reveal>
    </li>)}
  </ul>;
}
