import source from '@/data/source.json';
import Reveal from '@/components/motion/Reveal';
export default function Services() {
  return <section className="ftco-section"><div className="container"><div className="row no-gutters ftco-services">
    {source.services.map((item, index) => <Reveal className="col-md-3 text-center d-flex align-self-stretch" delayMs={index * 50} key={item.title}><div className="media block-6 services mb-md-0 mb-4">
      <div className={`icon bg-color-${index+1} ${index === 0 ? 'active' : ''} d-flex justify-content-center align-items-center mb-2`}><span className={item.icon} aria-hidden="true" /></div>
      <div className="media-body"><h3 className="heading">{item.title}</h3><span>{item.text}</span></div>
    </div></Reveal>)}
  </div></div></section>;
}
