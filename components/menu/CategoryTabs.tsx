import Link from 'next/link';
import source from '@/data/source.json';
import type { MenuState } from '@/lib/menu-state';
export default function CategoryTabs({ state }: { state: MenuState }) {
  const allCurrent = state.status !== 'invalid' && state.categoryId === null;
  return <div className="row justify-content-center"><div className="col-md-10 mb-5 text-center">
    <ul className="product-category" aria-label="Danh mục bánh">{source.menuCategories.map((category, index) => <li key={category.id}>
      {index === 0 ? <Link href="/menu" className={allCurrent ? 'active' : undefined} aria-current={allCurrent ? 'page' : undefined}>{category.label}</Link> : <span className={`category-unavailable ${state.categoryId === category.id ? 'category-current' : ''}`} aria-current={state.categoryId === category.id ? 'true' : undefined} aria-disabled="true" title="Danh mục này hiện chưa có danh sách bánh.">{category.label}</span>}
    </li>)}</ul>
  </div></div>;
}
