import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: { default: 'Vân Anh Cake — Tiệm bánh Pháp dịu dàng', template: '%s | Vân Anh Cake' },
  description: 'Vân Anh Cake — Cuộc dạo chơi cùng hương vị và màu sắc. Khám phá các loại bánh Pháp tươi ngon hàng ngày.',
  icons: { icon: '/brand/favicon.png', apple: '/brand/favicon.png' },
  openGraph: { title: siteConfig.name, description: 'Tiệm bánh Pháp dịu dàng', locale: 'vi_VN', type: 'website' },
};
const sheets = ['fonts','animate','owl.carousel.min','owl.theme.default.min','ionicons.min','flaticon','icomoon','nav','style','styles','compatibility'];
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><head>{sheets.map(sheet => <link key={sheet} rel="stylesheet" href={`/legacy/css/${sheet}.css`} />)}</head>
    <body className="goto-here"><a className="skip-link" href="#main-content">Đến nội dung chính</a><Header /><main id="main-content">{children}</main><Footer /></body>
  </html>;
}
