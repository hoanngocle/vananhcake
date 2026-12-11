import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: `${siteConfig.name} — Khám phá thực đơn và liên hệ với chúng tôi.`,
  icons: { icon: siteConfig.favicon, apple: siteConfig.favicon },
  openGraph: { title: siteConfig.name, description: 'Khám phá thực đơn và liên hệ với chúng tôi.', locale: 'vi_VN', type: 'website' },
};
const sheets = ['fonts','animate','owl.carousel.min','owl.theme.default.min','ionicons.min','flaticon','icomoon','nav','style','styles','compatibility'];
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><head>{sheets.map(sheet => <link key={sheet} rel="stylesheet" href={`/legacy/css/${sheet}.css`} />)}</head>
    <body className="goto-here"><a className="skip-link" href="#main-content">Đến nội dung chính</a><Header /><main id="main-content">{children}</main><Footer /></body>
  </html>;
}
