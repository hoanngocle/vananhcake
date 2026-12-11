import type { Metadata } from 'next';
import Link from 'next/link';
import source from '@/data/source.json';
import CategoryTabs from '@/components/menu/CategoryTabs';
import ProductGrid from '@/components/menu/ProductGrid';
import Pagination from '@/components/menu/Pagination';
import Newsletter from '@/components/layout/Newsletter';
import { resolveMenuState } from '@/lib/menu-state';
import { siteConfig } from '@/lib/site-config';
export const metadata: Metadata = { title: 'Menu' };
export default async function Menu({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const state = resolveMenuState(query);
  return <><h1 className="sr-only">Menu {siteConfig.name}</h1><hr /><section className="ftco-section" style={{ paddingTop: 25 }}><div className="container">
    <CategoryTabs state={state} />
    {state.status === 'available' ? <ProductGrid products={source.menuProducts} /> : <div className="menu-empty text-center py-5" role="status"><h2>{state.status === 'invalid' ? 'Không tìm thấy lựa chọn này' : 'Danh sách bánh đang được cập nhật'}</h2><p>Vui lòng xem danh sách bánh hiện có hoặc liên hệ để được tư vấn.</p><Link href="/menu" className="btn btn-primary mr-2">Xem tất cả</Link><Link href="/contact" className="btn btn-primary">Liên hệ</Link></div>}
    <Pagination state={state} />
  </div></section><Newsletter /></>;
}
