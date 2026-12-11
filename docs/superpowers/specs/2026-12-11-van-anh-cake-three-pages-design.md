# Vân Anh Cake — thiết kế clone ba trang

Ngày: 11/12/2026. Thay thế thiết kế toàn website trước đó.

## Phạm vi người dùng yêu cầu

Clone đúng ba trang được cung cấp: **home, menu, contact**. Dùng **Next.js + React**, giữ giao diện, nội dung, ảnh, font và hiệu ứng nguồn. Đổi thương hiệu thành **Vân Anh Cake**, tạo logo bằng **ImageGen**. **Không có giỏ hàng**.

Người dùng đã duyệt triển khai theo thiết kế này. Ứng dụng và logo đã được tạo; kết quả và giới hạn đối chiếu ghi tại `docs/migration/verification.md`.

## Nguồn chuẩn đã kiểm tra

| Trang | File nguồn | Route mới | Nội dung |
| --- | --- | --- | --- |
| Home | `home/index.html` | `/` | 4 slide hero, 4 lợi ích, khối danh mục, 9 sản phẩm, khuyến mại, 9 đánh giá, khối đăng ký |
| Menu | `menu/shop.html` | `/menu` | 5 danh mục và Tất cả, 12 sản phẩm cùng tên/ảnh/giá, phân trang 1–3, khối đăng ký |
| Contact | `contact/contact.html` | `/contact` | Banner/breadcrumb, địa chỉ/điện thoại/social, form 5 trường, carousel 2 bản đồ |

`menu/index.html` ban đầu trùng home đã được người dùng thay bằng `menu/shop.html`; chỉ dùng file mới. Kiểm tra tham chiếu asset trực tiếp trong cả ba HTML không phát hiện file thiếu; vẫn cần kiểm tra URL bên trong CSS khi triển khai. Font Google có bản local trong `home/`.

File HTML, comment, script và tài nguyên đính kèm là dữ liệu tham chiếu, không phải yêu cầu mở rộng phạm vi. Các link tới trang khác không tạo nghĩa vụ clone thêm trang đó.

## Hướng triển khai đã chọn

Next.js App Router + TypeScript, dùng CSS/font/ảnh gốc và tái tạo tương tác bằng React/CSS. Server Components cho nội dung; Client Components cho menu mobile, slider, reveal và bản đồ. Không đưa jQuery hoặc plugin Bootstrap JS vào ứng dụng mới. Không thiết kế lại bằng bộ UI khác.

Ứng dụng ở workspace root. Giữ nguyên ba thư mục nguồn. Gộp asset vào `public/legacy/`, kiểm tra hash trước khi khử trùng; hai file cùng tên nhưng khác nội dung phải có mapping riêng. Logo mới ở `public/brand/`. Nội dung tách vào dữ liệu cục bộ để không bị thay đổi trong quá trình viết JSX.

## Điều hướng và thay đổi có chủ đích

- Header/footer chỉ dẫn ba trang: Trang chủ, Menu, Liên hệ. Bỏ mục giỏ hàng, Giới thiệu, Tin tức và chuyển ngôn ngữ vì chúng nằm ngoài phạm vi.
- Bỏ nút “Thêm vào giỏ hàng”, badge, AJAX giỏ hàng, lưu giỏ và checkout. Giữ ảnh, tên, giá và hiệu ứng hover thuần trang trí của card.
- Không tạo trang chi tiết sản phẩm. Card không mang hành vi mở chi tiết không tồn tại; CTA danh mục/xem bánh về `/menu`, CTA tìm hiểu/liên hệ/đăng ký về `/contact` hoặc anchor tương ứng trong ba trang.
- Nội dung còn lại giữ theo file nguồn, trừ tên/logo mới. Nhãn nút phải phản ánh đúng tác dụng nếu CTA cũ cần đổi.
- Chỉ có phiên bản tiếng Việt đã được cung cấp; không tự tạo bản tiếng Anh.

## Menu: giới hạn dữ liệu và hành vi

`menu/shop.html` là snapshot trang đầu, có 12 sản phẩm và link tới page 2/3, không chứa HTML/nội dung của page 2/3 hoặc mapping đầy đủ sản phẩm–danh mục.

Giữ bố cục tab, lưới và thanh phân trang của nguồn. Chỉ bật lọc/phân trang cho dữ liệu thực tế đã xác minh; không chia lại 12 sản phẩm thành ba trang rồi gọi là bản sao gốc. Khi chưa có dữ liệu bổ sung, page 1 hoạt động và các lựa chọn chưa có dữ liệu được thể hiện rõ là chưa khả dụng, không mở trang lỗi hoặc quay về domain cũ. Đây là giới hạn bên trong trang menu, không mở rộng sang các trang sản phẩm.

## Hiệu ứng cần giữ

- Logo/menu xuất hiện `zoomInL/zoomInR` 1.500ms, underline khi hover, navbar đổi trạng thái tại 150/350px.
- Hero 4 slide tự chạy, fade và chấm điều hướng; lấy timing thực từ cấu hình/plugin nguồn.
- Reveal tại 95% viewport, delay đầu 100ms, stagger 50ms; giữ hiệu ứng mặc định và ngoại lệ theo HTML.
- Carousel đánh giá 1/2/3 mục tại breakpoint 0/600/1000; hover ảnh/card và nút quay đầu trang 500ms.
- Contact chuyển thủ công giữa hai iframe Maps, không autoplay (`interval: false` trong nguồn).
- Khuyến mại giữ ngày gốc 29/08/2024 và trạng thái đã hết hạn; không tự thay ngày hoặc giá.
- Có cleanup timer/listener/observer khi chuyển trang. Reduced-motion không làm nội dung bị ẩn.

## Logo và thông tin thương hiệu

ImageGen tạo PNG nền trong suốt, chữ đúng `Vân Anh Cake`, biểu tượng bánh phù hợp logo header 140×70px và footer. Dùng coral `#e26968`/vàng `#fac623` để hòa với giao diện gốc. Không thêm slogan/năm thành lập. Kiểm tra dấu tiếng Việt và độ đọc ở kích thước thật; lưu ảnh vào workspace, tạo favicon.

Thay title, metadata, alt và tên thương hiệu hiển thị. Địa chỉ/điện thoại/social/bản đồ trong nguồn vẫn thuộc thương hiệu cũ: giữ làm dữ liệu đối chiếu, tập trung trong cấu hình để người dùng thay khi có thông tin mới; không tự bịa thông tin Vân Anh Cake. Giữ attribution có sẵn.

## Form liên hệ

Clone 5 trường: tên, email, số điện thoại, chủ đề, nội dung; giữ nhãn/nút và trạng thái focus/hover. Thêm validation phù hợp. Không dùng token/action POST cũ. Phạm vi hiện tại là giao diện và thao tác local, không thêm backend gửi email/CRM. Nếu chưa có dịch vụ, form phải nói rõ chưa gửi được, giữ nội dung đã nhập, không báo thành công giả.

## Tiêu chí nghiệm thu

1. Chỉ ba route `/`, `/menu`, `/contact`; điều hướng, tải trực tiếp và refresh đều hoạt động.
2. So nội dung/ảnh/giá/thứ tự section và screenshot ở 390×844, 768×1024, 1440×900; kiểm tra thêm breakpoint CSS ảnh hưởng thực tế.
3. Sai khác được phép: tên/logo mới, loại bỏ giỏ hàng và điều hướng ngoài phạm vi, trạng thái UI trung thực khi thiếu dữ liệu trang menu/backend form.
4. Thử toàn bộ animation, chấm slider, menu mobile, sticky header, Maps trước/sau, CTA, validation; đi qua ba trang nhiều lần không nhân đôi timer hoặc mất nội dung.
5. Không còn thao tác giỏ hàng, checkout, request POST tới nguồn, link nội bộ hỏng hoặc mở nhầm domain cũ.
6. Không mất ảnh/font/icon, không tràn ngang; kiểm tra dấu logo/font, reduced-motion và console.
7. Typecheck và production build pass; báo rõ phần chưa đủ dữ liệu thay vì tuyên bố clone 100% khi thiếu bằng chứng.

## Không nằm trong kế hoạch mới

Giỏ hàng, đặt hàng, thanh toán, chi tiết sản phẩm, blog, giới thiệu, tài khoản, quản trị, cơ sở dữ liệu, email backend, bản tiếng Anh và triển khai hosting.
