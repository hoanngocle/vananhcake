# Vân Anh Cake — Implementation Plan cho ba trang

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Thực hiện trực tiếp trong chat hiện tại sau khi người dùng duyệt; không tiếp tục các task toàn website trong plan cũ.

**Goal:** Clone home, menu, contact sang Next.js + React, giữ giao diện và hiệu ứng; đổi tên Vân Anh Cake, logo bằng ImageGen; không có giỏ hàng.

**Architecture:** Next.js App Router + TypeScript, tái sử dụng CSS/font/ảnh nguồn. Tách layout dùng chung, component tương tác React và dữ liệu nội dung cục bộ; chỉ ba route `/`, `/menu`, `/contact`.

**Tech Stack:** Next.js, React, TypeScript, CSS gốc, ImageGen, browser APIs. Pin phiên bản tương thích Node sau khi xác minh tài liệu chính thức lúc triển khai.

**Spec:** [Thiết kế ba trang và tiêu chí đối chiếu](../specs/2026-12-11-van-anh-cake-three-pages-design.md).

## Global Constraints

- Nguồn chuẩn: `home/index.html`, `menu/shop.html`, `contact/contact.html`. Không sửa ba thư mục nguồn.
- Chính xác ba trang; không triển khai giỏ hàng, checkout, chi tiết sản phẩm, blog, giới thiệu hoặc ngôn ngữ khác.
- Tên thương hiệu **Vân Anh Cake**; logo tạo bằng ImageGen và lưu vào workspace.
- Giữ chữ/ảnh/giá, DOM/CSS cần thiết, font và timing nguồn; dùng React cho tương tác, không nạp jQuery.
- Bỏ UI/logic giỏ hàng và điều hướng ngoài phạm vi. Không dùng token hoặc POST về website cũ.
- Chỉ 12 sản phẩm đã có trong menu; không bịa nội dung page 2/3 hoặc mapping danh mục. Tương tác thiếu dữ liệu phải có trạng thái rõ ràng.
- Form local có validation, không báo đã gửi khi chưa có backend. Giữ thông tin liên hệ nguồn trong cấu hình chờ dữ liệu thay thế.
- Đối chiếu tại 390×844, 768×1024, 1440×900; giữ attribution hiện có.

## Review Focus

1. Đi ba trang rồi quay lại: không nhân timer/observer, không mất reveal hoặc active nav.
2. Menu chỉ có dữ liệu trang đầu: không bật nút dẫn trang hỏng hoặc phân trang giả.
3. Mobile/font tiếng Việt/logo: không tràn viewport, mất dấu hoặc sai font do remap asset.
4. Form thiếu backend, email sai và Maps không tải: phản hồi trung thực, không mất dữ liệu nhập, điều khiển Maps vẫn đổi mục.
5. CTA từng trỏ shop/product/about/cart/language: không tạo route ngoài phạm vi, không gửi dữ liệu về domain cũ.

## Cấu trúc file dự kiến

```text
app/{layout.tsx,page.tsx,not-found.tsx}
app/menu/page.tsx
app/contact/page.tsx
components/layout/{Header,Footer,ScrollToTop}.tsx
components/home/{HeroCarousel,Services,CategoryGrid,Promotion,Testimonials}.tsx
components/menu/{ProductGrid,ProductCard,CategoryTabs,Pagination}.tsx
components/contact/{ContactForm,MapCarousel}.tsx
components/motion/Reveal.tsx
data/{home,menu,contact}.ts
lib/{site-config,menu-state,contact-validation}.ts
styles/{legacy,fonts,compatibility}.css
public/legacy/{css,fonts,img}/
public/brand/{logo-header.png,logo-footer.png,favicon.png}
scripts/audit-assets.mjs
tests/{menu-state,contact-validation}.test.ts
docs/migration/{three-page-audit,verification}.md
README.md
```

Chỉ tạo module cần dùng. Không thêm API/database/provider giỏ hàng hoặc bộ UI mới.

### Task 1: Chuẩn hóa nguồn, Next.js và nhận diện

**Files:** package/lock/config, `app/layout.tsx`, `lib/site-config.ts`, `data/*`, `styles/*`, `public/*`, `scripts/audit-assets.mjs`, `docs/migration/three-page-audit.md`.

**Interfaces:** `siteConfig` chứa `name: 'Vân Anh Cake'`, logo, liên hệ và `nav` chỉ ba route. Dữ liệu `MenuProduct` có `id`, `name`, `image`, `priceText`, `categoryId?`; chỉ gán category khi có bằng chứng nguồn. `menuAvailability` ghi tập page/category có dữ liệu.

- [x] Kiểm tra ba thư mục và xác nhận `menu/shop.html` là bản mới, có 12 card, tab danh mục và phân trang.
- [x] Kiểm tra asset tham chiếu trực tiếp trong ba HTML: chưa phát hiện file thiếu.
- [x] Chốt inventory section/asset, kiểm tra URL bên trong CSS/font; hash asset trước khi gộp, giữ mapping riêng nếu trùng tên khác nội dung.
- [x] Chọn/pin phiên bản Next.js/React/TypeScript theo tài liệu chính thức và Node hiện có; tạo scripts `dev`, `build`, `start`, `typecheck`, `test`.
- [x] Copy asset về `public/legacy/`, remap font local từ `home/fonts.gstatic.com/`; giữ thứ tự CSS nguồn và ghi rõ override tương thích.
- [x] Dùng ImageGen tạo logo PNG nền trong suốt, chữ `Vân Anh Cake`, sắc coral/vàng. Kiểm tra dấu và độ đọc tại 140×70px; lưu logo header/footer/favicon vào `public/brand/`.
- [x] Trích nội dung ba file thành `data/*`; đưa liên hệ/bản đồ/social vào config, không tự đổi sang dữ liệu doanh nghiệp chưa được cung cấp.
- [x] Chạy asset audit, typecheck và build để xác nhận nền ứng dụng hoạt động.

### Task 2: Layout và trang Home

**Files:** `app/page.tsx`, `components/layout/*`, `components/home/*`, `components/menu/ProductCard.tsx`, `components/motion/Reveal.tsx`.

**Interfaces:** `HeroCarousel({ slides })`, `Testimonials({ items })`, `ProductCard({ product })`, `Reveal({ children, effect?, delayMs? })`; mọi timer/observer có cleanup. Header dùng pathname để active nav; link chỉ tới ba route hoặc anchor trong đó.

- [x] Dựng header/footer dùng chung, nav Trang chủ/Menu/Liên hệ; bỏ badge/nút giỏ và menu ngoài phạm vi.
- [x] Port đủ 4 banner, 4 lợi ích, danh mục, 9 sản phẩm, ưu đãi, 9 đánh giá và khối đăng ký.
- [x] Giữ tên/ảnh/giá của card, bỏ thao tác thêm giỏ và mở trang chi tiết. Map CTA xem bánh về `/menu`, đăng ký/tìm hiểu/liên hệ về `/contact` hoặc anchor phù hợp.
- [x] Port menu 1.500ms, hero fade/autoplay/dots, reveal 95% viewport + 100ms/50ms, navbar 150/350px, testimonial breakpoint 0/600/1000, scroll-to-top 500ms và hover thực tế.
- [x] Giữ khuyến mại hết hạn theo 29/08/2024; reduced-motion vẫn hiện đủ nội dung.
- [x] So Home và layout ở ba viewport; chuyển trang/quay lại ba lần để xác minh không trùng animation hoặc listener.

### Task 3: Trang Menu

**Files:** `app/menu/page.tsx`, `components/menu/*`, `lib/menu-state.ts`, `tests/menu-state.test.ts`.

**Interfaces:** `resolveMenuState({ page, categoryId }, availability)` trả trạng thái `available | unavailable | invalid` và lựa chọn active. Không trả hàng của page 1 khi URL yêu cầu page chưa có dữ liệu. `ProductGrid` render dữ liệu đã xác minh.

- [x] Viết test trạng thái page 1 hợp lệ, page 2/3 chưa có dữ liệu, query sai và category chưa có mapping; chạy để xác nhận thất bại trước triển khai logic.
- [x] Port đúng tab Tất cả + 5 danh mục, 12 card, tên/ảnh/giá/thứ tự, thanh phân trang, newsletter và khoảng cách từ `menu/shop.html`.
- [x] Bỏ add-to-cart và điều hướng chi tiết; giữ hover thuần trang trí. Bật lọc khi có mapping nguồn, không đoán từ tên bánh.
- [x] Giữ hình thức phân trang nhưng disable/giải thích lựa chọn thiếu dữ liệu; không tự chia 12 card thành ba trang hoặc dẫn ra website cũ. Dữ liệu bổ sung nếu có vẫn nằm trong route `/menu` bằng query.
- [x] Chạy test và kiểm tra tab/active/disabled/loading phù hợp, nhập trực tiếp query sai không crash; đối chiếu 1/2/3 cột theo breakpoint nguồn.

### Task 4: Trang Contact

**Files:** `app/contact/page.tsx`, `components/contact/*`, `lib/contact-validation.ts`, `tests/contact-validation.test.ts`.

**Interfaces:** `ContactValues = { name, email, phone, subject, message }`; `validateContact(values)` trả lỗi theo tên trường. `MapCarousel({ maps })` chứa active index 0/1 và chuyển thủ công, không autoplay.

- [x] Port banner/breadcrumb, khối địa chỉ/điện thoại/social, form và hai iframe bản đồ theo HTML.
- [x] Viết/run test email sai, nội dung rỗng và giá trị hợp lệ; triển khai validate rồi chạy lại test. Dùng label có thể truy cập mà không làm lệch bố cục.
- [x] Giữ placeholder/focus/hover/nút Gửi góp ý; bỏ action/token cũ. Với bản local, hiện rõ chưa cấu hình gửi và giữ nội dung đã nhập, không báo gửi thành công.
- [x] Port hai nút trước/sau bản đồ với `interval: false`; iframe responsive thay chiều rộng cố định gây tràn mobile.
- [x] Thử validation, chuyển map hai chiều, trạng thái iframe chưa tải và điều hướng bằng bàn phím ở ba viewport.

### Task 5: Đối chiếu, kiểm thử và bàn giao

**Files:** `docs/migration/verification.md`, `README.md`; sửa các sai khác phát hiện được.

- [ ] Chụp ba trang nguồn và bản Next.js ở cùng viewport/scroll/font/slide. So chữ, ảnh, màu, khoảng cách, card, responsive và các sai khác đã cho phép.
- [x] Thử slider/dots, nav mobile, sticky header, reveal, hover, lên đầu trang, Maps, CTA, validation và reduced-motion; đi qua ba route nhiều lần.
- [x] Kiểm tra font/icon/ảnh 404, console, overflow, link nội bộ, refresh trực tiếp. Xác nhận không còn UI/logic giỏ hàng hoặc POST tới domain nguồn.
- [x] Chạy `npm run test`, `npm run typecheck`, `npm run build`; ghi kết quả thật và phần kiểm tra chưa thực hiện được.
- [x] README ghi lệnh chạy local, nơi sửa nội dung/liên hệ/logo, giới hạn dữ liệu phân trang/menu và form gửi thật. Bàn giao preview local và bảng đối chiếu.

## Trạng thái kế hoạch

Đã được người dùng duyệt và triển khai đủ ba trang cùng logo ImageGen. Review độc lập và một lượt sửa đã hoàn tất; 11 test, 4 kiểm tra HTTP, 109 tham chiếu asset, TypeScript và production build đều pass. Tiến độ chi tiết tại `docs/migration/progress.md`, bằng chứng/giới hạn tại `docs/migration/verification.md`. Dữ liệu menu page 2/3, mapping danh mục và dịch vụ gửi góp ý vẫn nằm ngoài dữ liệu đã cung cấp; UI thể hiện đúng trạng thái này. Không có giỏ hàng hoặc trang ngoài phạm vi.
