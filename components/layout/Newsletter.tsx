import Link from 'next/link';
export default function Newsletter() {
  return <section className="ftco-section ftco-no-pt ftco-no-pb py-5 bg-light"><div className="container py-4"><div className="row d-flex justify-content-center py-5">
    <div className="col-md-6"><h2 style={{ fontSize: 22 }} className="mb-0">Đăng ký nhận ưu đãi</h2><span>Nhận e-mail về những chương trình khuyến mại đặc biệt mới nhất!</span></div>
    <div className="col-md-6 align-items-center"><Link href="/contact#contact-form" className="btn form-control btn-primary newsletter-button" style={{ lineHeight: '200%' }}>Đăng ký</Link></div>
  </div></div></section>;
}
