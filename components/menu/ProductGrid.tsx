import ProductCard, { type MenuProduct } from './ProductCard';
import Reveal from '@/components/motion/Reveal';
export default function ProductGrid({ products }: { products: MenuProduct[] }) {
  return <div className="row">{products.map((product,index) => <Reveal key={product.id} className="col-md-6 col-lg-4" delayMs={(index%3)*50}><ProductCard product={product} /></Reveal>)}</div>;
}
