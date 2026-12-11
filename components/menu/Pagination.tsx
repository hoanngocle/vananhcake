import Link from 'next/link';
export default function Pagination() {
  return <div className="row mt-5"><div className="col text-center"><nav className="block-27" aria-label="Trang menu"><ul>
    <li className="disabled" aria-disabled="true"><span aria-label="Trang trước">‹</span></li>
    <li className="active"><Link href="/menu" aria-current="page">1</Link></li>
    {[2,3].map(page => <li key={page} className="disabled" aria-disabled="true"><span title="Trang này hiện chưa có danh sách bánh.">{page}</span></li>)}
    <li className="disabled" aria-disabled="true"><span aria-label="Trang sau chưa khả dụng">›</span></li>
  </ul></nav><p className="menu-availability-note">Hiện đang hiển thị danh sách bánh có sẵn. Các danh mục và trang tiếp theo sẽ được cập nhật.</p></div></div>;
}
