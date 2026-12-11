import Link from 'next/link';
import source from '@/data/source.json';
export default function CategoryTabs() {
  return <div className="row justify-content-center"><div className="col-md-10 mb-5 text-center">
    <ul className="product-category" aria-label="Danh mục bánh">{source.menuCategories.map((category, index) => <li key={category.id}>
      {index === 0 ? <Link href="/menu" className="active" aria-current="page">{category.label}</Link> : <span className="category-unavailable" aria-disabled="true" title="Danh mục này hiện chưa có danh sách bánh.">{category.label}</span>}
    </li>)}</ul>
  </div></div>;
}
