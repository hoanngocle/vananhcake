import source from '@/data/source.json';
import HeroCarousel from '@/components/home/HeroCarousel';
import Services from '@/components/home/Services';
import CategoryGrid from '@/components/home/CategoryGrid';
import ProductGrid from '@/components/menu/ProductGrid';
import Promotion from '@/components/home/Promotion';
import Testimonials from '@/components/home/Testimonials';
import Reveal from '@/components/motion/Reveal';
import Newsletter from '@/components/layout/Newsletter';
export default function Home() {
  return <><HeroCarousel /><Services /><CategoryGrid />
    <section className="ftco-section"><div className="container"><div className="row justify-content-center mb-3 pb-3"><Reveal className="col-md-12 heading-section text-center"><span className="subheading">Chúng tôi hiểu rằng</span><h2 className="text-ab-h2">BÁNH PHÁP LÀ NGHỆ THUẬT</h2><p>Chúng tôi muốn chia sẻ với quý khách niềm đam mê cho những món bánh hấp dẫn và ngon miệng. Bạn sẽ không phải đi quá xa để trải nghiệm sự phong phú và độc đáo của các món bánh ngọt Pháp.</p></Reveal></div></div><div className="container"><ProductGrid products={source.homeProducts} /></div></section>
    <Promotion /><Testimonials /><hr /><Newsletter />
  </>;
}
