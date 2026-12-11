import Link from 'next/link';
import source from '@/data/source.json';
import Reveal from '@/components/motion/Reveal';
function Category({ index }: { index: number }) {
  const item = source.categories[index];
  return <Reveal className="category-wrap img mb-4 d-flex align-items-end" delayMs={index*50}><div className="category-image" style={{ backgroundImage: `url("${item.image}")` }} /><div className="text px-3 py-1"><h2 className="mb-0"><Link href="/menu">{item.label}</Link></h2></div></Reveal>;
}
export default function CategoryGrid() {
  return <section className="ftco-section ftco-category ftco-no-pt"><div className="container"><div className="row">
    <div className="col-md-8"><div className="row">
      <div className="col-md-6 order-md-last align-items-stretch d-flex"><Reveal className="category-wrap-2 img align-self-stretch d-flex" delayMs={100}>
        <div className="category-image" style={{ backgroundImage: 'url("/legacy/img/client/shop/product-5.webp")' }} /><div className="overlaya" /><div className="text text-center"><h2 className="text-cate">Các loại bánh</h2><p className="p-cate">Tạo điểm nhấn cho bữa tiệc của bạn</p><p><Link href="/menu" className="btn btn-primary">Xem menu</Link></p></div>
      </Reveal></div>
      <div className="col-md-6"><Category index={0} /><Category index={1} /></div>
    </div></div>
    <div className="col-md-4"><Category index={2} /><Category index={3} /></div>
  </div></div></section>;
}
