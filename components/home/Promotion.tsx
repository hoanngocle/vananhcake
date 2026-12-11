import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
export default function Promotion() {
  return <section className="ftco-section img promotion" style={{ backgroundImage: 'url("/legacy/img/client/shop/1721989305_DSC08500.jpg")' }} aria-label="Chương trình khuyến mại tháng 12">
    <div className="overlay" /><div className="container"><div className="row justify-content-end">
      <Reveal className="col-md-6 heading-section deal-of-the-day"><span className="subheading">Giá ưu đãi cho bạn</span><h2 className="text-sale">Sự kiện giảm giá</h2><h3 className="text-sale">BÁNH MATCHA QUẢ QUÝT NHẬT</h3><span className="price">650.000 Đ</span><span style={{marginLeft:10}}><Link href="/menu" className="sale">Chỉ còn 745.200 Đ</Link></span><div id="timer"><span className="time">Từ <time dateTime="2026-12-01">01/12/2026</time> đến <time dateTime="2026-12-31">31/12/2026</time></span></div></Reveal>
    </div></div>
  </section>;
}
