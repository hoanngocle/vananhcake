# Vân Anh Cake — Implementation Plan

> ĐÃ ĐƯỢC THAY THẾ. Dùng [plan ba trang](2026-12-11-van-anh-cake-three-pages.md). Không triển khai các task catalog chi tiết, blog, giỏ hàng, checkout hoặc backend đặt hàng trong bản cũ bên dưới.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Đề xuất triển khai trực tiếp trong chat hiện tại; kế hoạch chờ người dùng duyệt.

**Goal:** Chuyển toàn bộ website nguồn sang Next.js, bảo toàn trang/nội dung/giao diện/hiệu ứng, đổi thương hiệu Vân Anh Cake và tạo logo bằng ImageGen.

**Architecture:** Next.js App Router + TypeScript, React cho tương tác, tái sử dụng CSS/font/ảnh gốc. Server Components render nội dung, Client Components quản lý carousel/cuộn/giỏ hàng/form; dữ liệu có nguồn xuất xứ và adapter riêng cho các tích hợp backend.

**Tech Stack:** Next.js, React, TypeScript, CSS gốc, browser APIs, ImageGen; kiểm thử luồng bằng công cụ trình duyệt khả dụng và unit test logic giỏ hàng. Chọn/pin phiên bản theo tài liệu chính thức và Node trong môi trường khi bắt đầu triển khai.

**Spec:** [Thiết kế và kiểm kê nguồn](../specs/2026-12-11-van-anh-cake-design.md).

## Global Constraints

- Dùng **Next.js + React, giữ giao diện gốc** theo lựa chọn người dùng; không nạp jQuery trong sản phẩm mới.
- Tên thương hiệu hiển thị chính xác **Vân Anh Cake**; logo phải tạo bằng ImageGen.
- Giữ nguyên `old_code/` để đối chiếu. Không thay ảnh sản phẩm bằng ảnh AI hoặc tự đổi nội dung/giá.
- Giữ selector, font, màu `#e26968`/`#fac623`, breakpoint, thứ tự section và hiệu ứng gốc khi có nguồn.
- Không tái sử dụng token phiên hoặc gửi request ghi dữ liệu tới domain nguồn.
- Chưa đủ nguồn thì ghi trạng thái thiếu, không đánh dấu clone hoàn tất. Không giả lập thông báo đặt đơn/gửi email thành công.
- Kiểm thử viewport 390×844, 768×1024, 1440×900; kiểm tra breakpoint ảnh hưởng từ CSS nguồn.
- Thông tin liên hệ của thương hiệu nguồn phải qua cấu hình và được xác nhận trước khi công khai; giữ attribution từ nguồn.

## Review Focus

1. URL chi tiết/danh mục không tồn tại hoặc query phân trang sai: phải trả 404 hoặc trạng thái rỗng đúng, không crash.
2. localStorage hỏng, variant khác nhau, refresh sau thêm hàng: phải khôi phục an toàn, tổng tiền và badge chính xác.
3. Điều hướng rồi quay lại: carousel, reveal và navbar không bị chạy nhiều timer/listener hoặc ẩn mất nội dung.
4. Khuyến mại quá hạn và backend chưa cấu hình: giao diện phản ánh trạng thái thật, không tự tạo ưu đãi hoặc gửi thành công giả.
5. Font tiếng Việt/logo và màn hình hẹp: không mất dấu, sai font, tràn viewport hoặc dùng link điều hướng về domain cũ.

## Cấu trúc dự kiến

```text
app/
  layout.tsx, page.tsx, not-found.tsx
  shop/page.tsx, shop/[categoryId]/page.tsx
  shop/product/[productId]/page.tsx
  about/page.tsx, blog/page.tsx, blog/[articleId]/page.tsx
  contact/page.tsx, cart/page.tsx
  checkout/page.tsx                 # URL mới đề xuất, chỉ chốt sau khi xác minh flow nguồn
  api/contact/route.ts, api/orders/route.ts  # nếu phạm vi/tích hợp được xác nhận
components/
  layout/{Header,Footer,ScrollToTop}.tsx
  home/{HeroCarousel,Services,CategoryGrid,FeaturedProducts,Promotion,Testimonials}.tsx
  motion/{Reveal,AnimatedCounter}.tsx
  catalog/{ProductCard,CategoryFilter,Pagination,ProductOptions}.tsx
  cart/{CartProvider,CartTable,CartSummary}.tsx
  forms/{ContactForm,OrderForm}.tsx
lib/
  catalog.ts, content.ts, cart.ts, money.ts, site-config.ts
  integrations/{contact,orders}.ts
data/
  products.json, categories.json, articles.json, content-vi.json
public/
  legacy/{css,fonts,img}/
  brand/{logo-header.png,logo-footer.png,favicon.png}
styles/legacy.css, styles/compatibility.css, styles/fonts.css
scripts/audit-assets.mjs
tests/cart.test.ts, tests/catalog.test.ts
docs/migration/{route-inventory,asset-audit,visual-checklist,verification}.md
```

Chỉ tạo những module có sử dụng thực tế. Tiếng Anh thêm vào cấu trúc khi thu thập được nội dung gốc; không tự dịch rồi coi là bản clone.

### Task 1: Chốt inventory toàn bộ nguồn

**Files:** tạo `docs/migration/route-inventory.md`, `docs/migration/asset-audit.md`, dữ liệu nguồn trong `data/`; tạo `scripts/audit-assets.mjs`.

**Interfaces:** mỗi route có `path`, `source`, `status` (`verified`, `partial`, `missing`), các trạng thái cần đối chiếu và link/asset phụ thuộc. `Product` gồm `id`, `categoryId`, `name`, `image`, `priceVnd`, `variants` nếu nguồn có; variant gồm `id`, `label`, `priceVnd`.

- [x] Đọc trang chủ/CSS/JS và kiểm tra nội dung thực tế của `cart/getCount.html`; xác nhận chưa có ứng dụng hoặc Git.
- [x] Tra nội dung công khai của shop/about/blog/contact/cart và `/blog/1`; ghi rõ giới hạn bản lưu web.
- [ ] Thu thập snapshot nhất quán của mọi danh mục, trang phân trang, product ID, bài viết, ngôn ngữ và bước đặt hàng phát hiện được; không chỉ làm các link xuất hiện ở trang chủ.
- [ ] Ghi lại DOM, screenshot desktop/mobile, trạng thái tương tác và nguồn ảnh/font cho từng mẫu trang; khi không truy cập được, liệt kê chính xác source cần bổ sung.
- [ ] Kiểm tra phụ thuộc CSS, font icon, ảnh trang con; chạy `node scripts/audit-assets.mjs`, yêu cầu không có asset nội bộ mất mà chưa được giải thích.

**Điều kiện hoàn tất:** inventory bao phủ route đã phát hiện và phân biệt rõ phần xác minh/thiếu. Không đoán tổng số sản phẩm từ các bản cache mâu thuẫn.

### Task 2: Tạo logo và nền ứng dụng Next.js

**Files:** package/config Next.js/TypeScript, `app/layout.tsx`, `styles/*`, `public/legacy/*`, `public/brand/*`, `lib/site-config.ts`, `components/layout/*`.

**Interfaces:** `siteConfig` chứa `name: 'Vân Anh Cake'`, logo và các trường liên hệ tách riêng; `Header`/`Footer` dùng config, link nội bộ và provider chung.

- [ ] Xác minh phiên bản Next.js/React/Node qua tài liệu chính thức, pin dependency và tạo lockfile. Thiết lập `dev`, `build`, `start`, `typecheck`, `test`.
- [ ] Dùng ImageGen tạo logo PNG trong suốt: chữ `Vân Anh Cake`, biểu tượng bánh, coral/vàng phù hợp giao diện gốc, không slogan/năm thành lập. Kiểm tra dấu và độ đọc ở 140×70px; lưu ảnh vào workspace và tạo bản footer/favicon.
- [ ] Copy tài nguyên cần thiết, remap URL tương đối/Google font về local; giữ thứ tự CSS gốc và chỉ thêm override có lý do.
- [ ] Dựng layout/header/footer, metadata `Vân Anh Cake`, điều hướng nội bộ, responsive menu và cấu hình liên hệ. Giữ thông báo attribution có sẵn.
- [ ] Chạy typecheck/build; mở layout ở ba viewport, kiểm tra font/icon/logo và đường dẫn asset.

**Điều kiện hoàn tất:** ứng dụng Next.js chạy local, nhận diện mới đúng, khung chung bám nguồn và không có asset thiếu chưa xử lý.

### Task 3: Port toàn bộ trang chủ và hiệu ứng

**Files:** `app/page.tsx`, `components/home/*`, `components/motion/*`, `components/layout/ScrollToTop.tsx`, `lib/content.ts`.

**Interfaces:** `HeroCarousel({ slides })`, `Testimonials({ items })`, `Reveal({ children, effect?, delay? })`, `AnimatedCounter({ value, durationMs })`; dữ liệu chữ/ảnh lấy từ snapshot, không viết lại.

- [ ] Port đủ 4 hero, lợi ích, lưới danh mục, 9 sản phẩm nổi bật, ưu đãi, 9 đánh giá, đăng ký và footer từ HTML.
- [ ] Tái tạo menu animation 1.500ms; hero fade/autoplay/dots và carousel đánh giá theo cấu hình gốc. Xác minh autoplay delay thực tế trong Owl trước khi port.
- [ ] Tái tạo scroll reveal 95% viewport, delay 100ms/stagger 50ms; navbar mốc 150/350px, hover và scroll-to-top 500ms. Chỉ áp dụng parallax/lightbox/bộ đếm khi nguồn thực sự sử dụng.
- [ ] Xử lý timer ưu đãi hết hạn bằng dữ liệu gốc; reduced-motion vẫn đọc được nội dung. Cleanup observer/listener/timer khi unmount.
- [ ] Đối chiếu ảnh và thao tác; đi trang khác/quay lại ít nhất 3 lần để xác minh không nhân đôi carousel/timer và không mất reveal.

**Điều kiện hoàn tất:** mọi section trang chủ có mặt, nội dung khớp, hiệu ứng được đối chiếu ở cùng trạng thái thay vì chỉ so ảnh tĩnh ban đầu.

### Task 4: Cửa hàng, danh mục và chi tiết sản phẩm

**Files:** `app/shop/**`, `components/catalog/*`, `lib/catalog.ts`, `lib/money.ts`, `data/products.json`, `data/categories.json`, `tests/catalog.test.ts`.

**Interfaces:** `getProduct(id: string): Product | undefined`; `listProducts({ categoryId?, page }): { items: Product[]; page: number; pageCount: number }`; `formatVnd(value: number): string`. Dùng số nguyên VND, không parse chuỗi giá từ UI để tính tiền.

- [ ] Viết/run test cho ID lạ, danh mục rỗng, page sai và giá/variant; chạy thất bại trước khi triển khai logic.
- [ ] Render tất cả danh mục và phân trang từ inventory, giữ URL gốc `/shop/:categoryId` và `/shop/product/:productId`; link danh mục và card dẫn đúng trang.
- [ ] Port chi tiết, mô tả, ảnh, size/variant và nút mua đúng nguồn; chưa có nguồn thì giữ mục tương ứng ở trạng thái thiếu thay vì bịa nội dung.
- [ ] Thêm metadata sản phẩm và 404 cho ID không tồn tại; đối chiếu tên/giá/ảnh/thứ tự trên toàn catalog.
- [ ] Chạy test, typecheck và kiểm tra thao tác lọc/phân trang/variant ở desktop/mobile.

### Task 5: Giới thiệu, tin tức, bài viết, liên hệ và ngôn ngữ

**Files:** `app/about/page.tsx`, `app/blog/**`, `app/contact/page.tsx`, `components/forms/ContactForm.tsx`, `data/articles.json`, `data/content-vi.json`, `lib/integrations/contact.ts`.

**Interfaces:** `getArticle(id: string): Article | undefined`; adapter gửi góp ý trả `{ ok: boolean; message: string }`, chỉ `ok: true` khi dịch vụ thật nhận thành công.

- [ ] Port nội dung và bố cục giới thiệu, counter/testimonial, blog listing/sidebar, bài viết, breadcrumb và newsletter đúng từng trang nguồn.
- [ ] Port liên hệ, trường form, validation, bản đồ và thao tác chuyển bản đồ theo nguồn. Đưa thông tin thương hiệu cần thay vào cấu hình, không tự đoán.
- [ ] Nếu chưa có dịch vụ góp ý, hiển thị rõ chưa thể gửi và giữ dữ liệu người nhập; khi có dịch vụ, kiểm tra một lần thành công và một lần lỗi theo adapter.
- [ ] Xác minh hành vi `en/vi`; nếu có đủ snapshot thì port cùng cơ chế chọn ngôn ngữ. Nếu thiếu, ghi là phụ thuộc chưa hoàn tất; không giả định có bản tiếng Anh hoàn chỉnh.
- [ ] Kiểm tra route trực tiếp, bài viết lạ trả 404, toàn bộ link nội bộ, nhãn form, font tiếng Việt và overflow ở ba viewport.

### Task 6: Giỏ hàng và luồng đặt hàng

**Files:** `lib/cart.ts`, `components/cart/*`, `app/cart/page.tsx`, `tests/cart.test.ts`; form/order route và adapter chỉ tạo theo flow đã xác minh.

**Interfaces:** `CartItem = { productId: string; variantId?: string; quantity: number }`; `addItem`, `setQuantity`, `removeItem`, `clearCart`, `getCartTotal` là hàm thuần. Context expose các thao tác đó và `items`, `count`, `totalVnd`. `loadCart` xác thực dữ liệu localStorage theo catalog.

- [ ] Viết/run test thất bại cho thêm trùng, tách biến thể, số lượng sai, xóa hết, tổng tiền nguyên VND, storage JSON hỏng và sản phẩm đã bị xóa khỏi catalog.
- [ ] Triển khai hàm thuần/provider/persistence; badge không hydration mismatch, thêm hàng giữ đúng feedback gốc và giỏ còn sau refresh.
- [ ] Port trang giỏ rỗng/có hàng, cập nhật/xóa dòng, clear, subtotal/discount/total. Mã giảm giá chỉ hoạt động theo dữ liệu thật; không tự tạo mã hợp lệ.
- [ ] Thu thập và port các bước đặt hàng nguồn; xác định có biến thể, phí vận chuyển, xác nhận thủ công và phương thức thanh toán nào trước khi nối backend.
- [ ] Khi thiếu backend, kiểm thử giao diện local và thông báo giới hạn; không ghi đơn giả hoặc đưa khách sang domain nguồn. Khi đủ adapter, kiểm thử validate/gửi thành công/lỗi/nhấp gửi lặp với dịch vụ được cấu hình.
- [ ] Chạy unit test, test thao tác thêm → sửa → refresh → xóa; kiểm tra giỏ lưu hỏng vẫn mở trang được.

### Task 7: Đối chiếu tổng thể và bàn giao

**Files:** `docs/migration/visual-checklist.md`, `docs/migration/verification.md`, `README.md`; sửa các file có sai khác được quan sát.

- [ ] Lập bảng từng route và trạng thái, nguồn snapshot, viewport, ảnh đối chiếu, phần khác biệt được chấp nhận và phần còn thiếu.
- [ ] So screenshot trang nguồn/trang mới tại cùng viewport/font/scroll/slide; tắt hoặc cố định animation khi cần so pixel, kiểm tra chuyển động bằng thao tác riêng.
- [ ] Kiểm tra ảnh/font 404, console, link về domain cũ, timer/listener sau chuyển trang, loading/error/empty states và reduced-motion.
- [ ] Chạy `npm run test`, `npm run typecheck`, `npm run build`. Ghi lệnh và kết quả thực tế, không tuyên bố pass nếu không chạy được.
- [ ] README ghi lệnh chạy local, cấu trúc dữ liệu, cách đổi liên hệ/logo, cấu hình adapter và các giới hạn backend/nguồn còn thiếu.
- [ ] Bàn giao preview local và báo cáo đối chiếu. Chỉ ghi clone đầy đủ khi mọi route và hành vi trong inventory đã xác minh; giữ phần chưa đủ bằng chứng ở trạng thái chưa hoàn tất.

## Trạng thái hiện tại và bước tiếp

Khảo sát ban đầu và lựa chọn kiến trúc đã xong; thiết kế đã được reviewer đọc và không phát hiện câu hỏi quan trọng cản trở việc lập kế hoạch. Chưa scaffold, cài dependency hoặc sinh logo. Tiếp theo là người dùng duyệt thiết kế/kế hoạch, rồi triển khai trực tiếp từ Task 1. Các phụ thuộc nguồn/backend sẽ được xử lý hoặc báo rõ tại task liên quan, không chặn các trang độc lập đã có đủ nguồn.
