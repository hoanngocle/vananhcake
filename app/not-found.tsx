import Link from 'next/link';
export default function NotFound() {
  return <section className="ftco-section text-center"><div className="container"><h1>Không tìm thấy trang</h1><p>Trang bạn tìm kiếm không còn tồn tại.</p><Link className="btn btn-primary" href="/">Về trang chủ</Link></div></section>;
}
