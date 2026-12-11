import source from '@/data/source.json';

export const siteConfig = {
  name: 'Quán Cậu Nem',
  logo: '/brand/logo.png?v=quan-cau-nem',
  favicon: '/brand/favicon.png?v=quan-cau-nem',
  nav: [{ href: '/', label: 'Trang chủ' }, { href: '/menu', label: 'Menu' }, { href: '/contact', label: 'Liên hệ' }],
  // Contact details retained from the supplied snapshots; replace here with your business details.
  email: 'odouceurs@gmail.com',
  description: 'Từ năm 2014, chúng tôi đã trở thành một trong những tiệm bánh Pháp hàng đầu tại Hà Nội. Hiện nay, chúng tôi có hai cơ sở tại Hà Nội, một ở Phố Cổ và một ở khu vực Hồ Tây.',
  addresses: ['72 Đ. Xuân Diệu, Tứ Liên, Tây Hồ, Hà Nội', '56d P. Trần Nhân Tông, Nguyễn Du, Hai Bà Trưng, Hà Nội'],
  footerPhones: ['038 5957 272', '086 8119 220'],
  contactPhones: ['0972651706', '024 6291 8575', '086 8119 220'],
  maps: source.maps,
  socials: [
    { label: 'Threads', href: 'https://www.threads.net/@odouceurs_bakery', image: '/legacy/img/threads.svg' },
    { label: 'Facebook', href: 'https://www.facebook.com/odouceurs', icon: 'icon-facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/odouceurs_bakery/', icon: 'icon-instagram' },
    { label: 'Tripadvisor', href: 'https://www.tripadvisor.com.vn/Restaurant_Review-g293924-d7789388-Reviews-O_Douceurs_French_Pastry_Bakery-Hanoi.html', image: '/legacy/img/tripadvisor.svg' },
  ],
};
