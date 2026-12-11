import Link from 'next/link';
import type { MenuState } from '@/lib/menu-state';
export default function Pagination({ state }: { state: MenuState }) {
  const showingList = state.status === 'available';
  return <div className="row mt-5"><div className="col text-center"><nav className="block-27" aria-label="Trang menu"><ul>
    <li className="disabled" aria-disabled="true"><span aria-label="Trang trước">‹</span></li>
    <li className={showingList ? 'active' : undefined}><Link href="/menu" aria-current={showingList ? 'page' : undefined}>1</Link></li>
    {[2,3].map(page => <li key={page} className={`disabled ${state.page === page ? 'active' : ''}`} aria-disabled="true"><span aria-current={state.page === page ? 'page' : undefined} title="Trang này hiện chưa có danh sách bánh.">{page}</span></li>)}
    <li className="disabled" aria-disabled="true"><span aria-label="Trang sau chưa khả dụng">›</span></li>
  </ul></nav><p className="menu-availability-note">{showingList ? 'Hiện đang hiển thị danh sách bánh có sẵn. Các danh mục và trang tiếp theo sẽ được cập nhật.' : 'Danh sách bánh cho lựa chọn này hiện chưa có. Vui lòng chọn Xem tất cả hoặc liên hệ để được tư vấn.'}</p></div></div>;
}
