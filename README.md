# Quán Cậu Nem

Website Next.js + React + TypeScript, clone giao diện từ ba bản HTML người dùng cung cấp. Chỉ có:

- `/` — Home: 4 banner, lợi ích, danh mục, 9 bánh nổi bật, ưu đãi và đánh giá.
- `/menu` — Menu: 12 sản phẩm với ảnh, tên, giá theo nguồn.
- `/contact` — Contact: thông tin, form góp ý và 2 bản đồ chuyển thủ công.

Không có giỏ hàng, đặt hàng, thanh toán, trang chi tiết, blog hoặc backend gửi email.

## Chạy local

Yêu cầu Node.js 20.9+ tương thích Next.js 16; môi trường triển khai đã dùng Node 26.8.2. Để chạy test TypeScript trực tiếp, dùng Node 22.18+ (khuyến nghị Node 24/26).

```powershell
npm.cmd install
npm.cmd run dev
```

Mở http://127.0.0.1:3000. Dùng `npm.cmd` trên PowerShell nếu execution policy chặn `npm.ps1`.

```powershell
npm.cmd test
npm.cmd run audit:assets
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

Khi server đang chạy, `npm.cmd run verify:http` kiểm tra HTML trước hydration, query Menu và route ngoài phạm vi. Có thể đặt `PREVIEW_URL` nếu dùng port khác.

Dừng dev server trước khi chạy production server cùng port.

## Sửa nội dung và nhận diện

- `data/source.json`: chữ, ảnh, giá, banner và đánh giá trích từ HTML nguồn. Đây là dữ liệu tĩnh; không gọi website cũ lúc chạy.
- `lib/site-config.ts`: tên thương hiệu, link ba trang, địa chỉ, điện thoại, email, social và Google Maps.
- `public/brand/logo.png`: logo Quán Cậu Nem nền trong suốt được tạo bằng ImageGen, có biểu tượng nem rán. `favicon.png` dùng cùng ảnh logo; URL có phiên bản mới để tránh cache logo cũ. [Prompt và thông tin tạo logo](docs/branding/quan-cau-nem.md).
- `public/legacy/css/compatibility.css`: các điều chỉnh React/responsive; CSS gốc được giữ riêng và nạp đúng thứ tự trong `app/layout.tsx`.
- `components/`: các phần giao diện/hiệu ứng, không có jQuery. Hero và đánh giá tự chạy mỗi 5 giây; giảm chuyển động theo thiết lập hệ thống.

Địa chỉ, điện thoại, email, mạng xã hội và vị trí Maps đang giữ theo bản nguồn để đối chiếu. Thay các trường trong `site-config.ts` bằng dữ liệu Quán Cậu Nem trước khi công khai.

## Giới hạn theo nguồn đã cung cấp

`menu/shop.html` chỉ có 12 sản phẩm trang đầu. Trang 2/3 và mapping danh mục chưa có dữ liệu; UI giữ bố cục, đánh dấu các lựa chọn đó chưa khả dụng. Không tự phân loại từ tên bánh, không tự chia lại 12 sản phẩm để giả dữ liệu trang nguồn. Query chưa có dữ liệu hiển thị thông báo và link quay lại Menu.

Form liên hệ kiểm tra trường bắt buộc/email/điện thoại. Nội dung nhập được giữ trên form, nhưng **không gửi đi** và không hiện thông báo thành công giả. Muốn gửi thật cần bổ sung dịch vụ riêng; bản này không lưu nội dung xuống server/database.

Theo yêu cầu cập nhật, thời gian khuyến mại hiển thị từ **01/12/2026 đến 31/12/2026**, trong `components/home/Promotion.tsx`. Nhãn hết hạn cũ đã được bỏ. Giá ưu đãi nguồn có số lớn hơn giá gốc vẫn được giữ nguyên.

## Nguồn và chuẩn hóa tài nguyên

Giữ nguyên `home/`, `menu/`, `contact/` làm tham chiếu. `scripts/prepare-source.py` dùng Python standard library để trích dữ liệu và copy tài nguyên, so hash tránh ghi đè asset khác nội dung. Những file export chỉ chứa `No Content:` được bỏ qua; dùng font thật từ home.

```powershell
python scripts/prepare-source.py
./scripts/complete-fonts.ps1
npm.cmd run audit:assets
```

`complete-fonts.ps1` tải các font thiếu đúng URL fonts.gstatic.com trong CSS nguồn, không cần API key. Tất cả font đã có sẵn trong `public/legacy/`, không cần chạy lại khi khởi động ứng dụng.

Chỉ chạy script trích lại khi muốn khôi phục nội dung theo HTML, vì nó sẽ ghi lại `data/source.json` và CSS legacy. Logo đang được lưu trong workspace; bản sao ImageGen gốc ngoài workspace không cần thiết để chạy web.

Để đối chiếu nguồn, `python scripts/reference-server.py` phục vụ ba bản HTML ở http://127.0.0.1:3100, chỉ dùng kiểm tra local. Không deploy máy chủ tham chiếu; nó không thuộc ứng dụng Next.js.

Giữ thông tin attribution của template gốc trong footer. Báo cáo kiểm tra: `docs/migration/verification.md`.
