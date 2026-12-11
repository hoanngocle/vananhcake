# Vân Anh Cake — thiết kế chuyển đổi website sang Next.js

> ĐÃ ĐƯỢC THAY THẾ. Người dùng thu hẹp phạm vi còn home/menu/contact, không giỏ hàng. Dùng [thiết kế ba trang](2026-12-11-van-anh-cake-three-pages-design.md). Các yêu cầu toàn website bên dưới không còn áp dụng.

Trạng thái: bản thiết kế chờ duyệt. Ngày 11/12/2026.

## Yêu cầu và hướng đã chọn

Chuyển toàn bộ website cũ sang Next.js, giữ nội dung, trang, bố cục và hiệu ứng; đổi tên thương hiệu thành **Vân Anh Cake**, dùng ImageGen tạo logo mới. Người dùng đã chọn **Next.js + React, giữ giao diện gốc** ngày 11/12/2026.

Mục tiêu là bản sao có thể đối chiếu với nguồn, không thiết kế lại. Chữ, ảnh, màu sắc, khoảng cách, font, breakpoint và thời gian hiệu ứng lấy từ nguồn. Logo và tên thương hiệu là thay đổi chủ động đã được yêu cầu.

## Hiện trạng đã kiểm tra

- Workspace chỉ có `old_code/`, chưa có ứng dụng Next.js hoặc repository Git.
- `old_code/index.html`: trang chủ 945 dòng, header/footer, 4 banner, 4 lợi ích, khối danh mục, 9 sản phẩm nổi bật, ưu đãi, 9 đánh giá, đăng ký nhận ưu đãi.
- `old_code/cart/getCount.html`: nội dung `0`, là phản hồi endpoint được lưu thành HTML, không phải trang giỏ hàng.
- Có CSS Bootstrap và CSS tùy chỉnh, 15 file JavaScript, ảnh và font; tổng dữ liệu khoảng 22 MB. Không có mã backend hoặc cơ sở dữ liệu.
- Trang chủ gọi giỏ hàng về domain cũ, có token phiên được lưu trong HTML. Phải thay bằng xử lý của ứng dụng mới, không tái sử dụng token hoặc gửi đơn về website cũ.
- Hiệu ứng gốc: menu `zoomInL/zoomInR` 1,5 giây; underline hover; navbar cuộn ở mốc 150/350px; hero carousel tự chạy với fade; đánh giá 1/2/3 mục ở breakpoint 0/600/1000; reveal ở 95% viewport, delay đầu 100ms và stagger 50ms; nút lên đầu trang 500ms; loader và các hover sản phẩm. Phải kiểm tra phần nào thực sự được trang sử dụng trước khi port các plugin chung.
- Khuyến mại lưu mốc kết thúc 29/08/2024. Giữ nội dung nguồn và trạng thái hết hạn đúng thời gian; không tự đổi ngày để tạo khuyến mại đang hoạt động.
- Font Google đã có bản lưu cục bộ; cần remap URL CSS và kiểm tra từng biến thể/font icon. Kiểm tra tham chiếu trực tiếp của HTML chưa phát hiện asset thiếu, nhưng đây chưa phải kiểm tra phụ thuộc trong CSS.

## Nguồn bổ sung và mức xác minh

Nguồn chuẩn cho trang chủ là `old_code/`. Các kết quả web dưới đây là bản được công cụ tìm kiếm cung cấp, không phải bằng chứng rằng đã tải được toàn bộ website trực tiếp. HTTP trực tiếp trong shell hiện lỗi phân giải domain.

| Trang | Nguồn bổ sung | Hiện trạng |
| --- | --- | --- |
| Cửa hàng | https://odouceurs.com/shop | Có nội dung công khai; 5 danh mục, phân trang và sản phẩm |
| Danh mục | `/shop/1` đến `/shop/5` | Có liên kết; chưa đối chiếu toàn bộ HTML/ảnh |
| Phân trang | `/shop?page=2`, `/shop?page=3` | Có nội dung; các bản lưu cho số trang khác nhau, cần snapshot nhất quán trước khi chốt số sản phẩm |
| Giới thiệu | https://odouceurs.com/about | Có nội dung công khai, bộ đếm và đánh giá |
| Tin tức | https://odouceurs.com/blog | Có danh sách bài và sidebar |
| Bài viết | https://odouceurs.com/blog/1 | Có nội dung công khai |
| Liên hệ | https://odouceurs.com/contact | Có thông tin, form và hai bản đồ |
| Giỏ hàng | https://odouceurs.com/cart | Có bản rỗng, mã giảm giá và tổng tiền; chưa xác minh bản có hàng |
| Chi tiết sản phẩm | `/shop/product/:id` | Có URL từ HTML gốc, chưa đọc được trang chi tiết |
| Đặt hàng | URL thực tế chưa xác định | `/checkout` chỉ là URL đã thử, không coi là route gốc đã xác nhận |
| Ngôn ngữ | `/language` | Có nút `en/vi`, chưa có snapshot tiếng Anh hoặc hành vi phiên để đối chiếu |

Các trang thiếu nguồn vẫn thuộc phạm vi khảo sát; chưa được coi là clone hoàn tất. Tận dụng bản export bổ sung hoặc truy cập nguồn bằng trình duyệt nếu khả dụng. Chỉ hỏi thêm người dùng khi đã xác định rõ phần nào không thể thu thập.

## Các hướng đã xem xét

1. **Đã chọn: Next.js App Router + TypeScript + React, tái sử dụng CSS/font/ảnh gốc.** Giữ selector và cấu trúc DOM cần thiết để giảm sai khác; thay jQuery bằng component và hook React. Cần đối chiếu kỹ hành vi carousel và cuộn.
2. Next.js bọc HTML/jQuery cũ. Port ban đầu nhanh nhưng khó quản lý vòng đời, listener và điều hướng; người dùng không chọn hướng này.
3. Thiết kế lại bằng bộ UI mới. Không phù hợp yêu cầu sao chép toàn bộ giao diện nên loại bỏ.

## Kiến trúc đề xuất

- Dựng ứng dụng tại workspace root; `old_code/` giữ nguyên làm nguồn đối chiếu.
- Next.js App Router, React, TypeScript. Pin phiên bản sau khi kiểm tra tài liệu chính thức và tương thích Node trong môi trường lúc bắt đầu triển khai.
- Server Components cho nội dung/trang; Client Components cho carousel, menu mobile, reveal, bộ đếm, giỏ hàng, form và lựa chọn biến thể.
- `public/legacy/` giữ tài nguyên gốc với đường dẫn thống nhất; `public/brand/` giữ logo mới và favicon. Không thêm framework CSS làm thay đổi reset hoặc specificity gốc.
- Dữ liệu sản phẩm, danh mục, bài viết và nội dung tách khỏi UI; lưu nguồn xuất xứ, route và trạng thái xác minh. ID cũ được giữ để map link.
- CSS chung lấy từ nguồn, tách riêng phần sửa tương thích cần thiết. Tự lưu font để kiểm soát giao diện và tránh phụ thuộc Google lúc render.
- Animation dùng CSS/React; API trình duyệt dùng trong effect và có cleanup khi đổi trang. Không nạp jQuery vào sản phẩm mới.
- Giỏ hàng dùng React Context và localStorage cho bản local; mỗi dòng phân biệt product ID và variant ID. Tính giá bằng số nguyên VND, xác thực dữ liệu lưu và đồng bộ badge sau hydrate.
- Tích hợp gửi đơn, mã giảm giá, góp ý và email qua adapter phía server chỉ khi có nguồn dữ liệu/cấu hình phù hợp. Khi chưa có dịch vụ, bản local phải thông báo đúng trạng thái, không hiển thị gửi thành công hoặc đã đặt đơn thật.
- Không tự tạo chức năng thanh toán online, CMS hoặc quản trị nếu nguồn không có và người dùng chưa yêu cầu.

## Đổi thương hiệu và logo

- Thay tên hiển thị và metadata thành `Vân Anh Cake`, bao gồm alt, title, header, footer và Open Graph.
- ImageGen tạo PNG nền trong suốt, logo tiệm bánh có biểu tượng bánh và chữ chính xác `Vân Anh Cake`; dùng sắc coral `#e26968`, vàng `#fac623` để hòa với trang gốc. Phong cách thanh lịch, dễ đọc ở header khoảng 140×70px; không thêm slogan hoặc năm thành lập.
- Tạo bản header/footer và favicon từ ảnh được chọn, lưu trong workspace, kiểm tra dấu tiếng Việt ở kích thước thật. Không dùng logo vẽ tay bằng SVG thay cho ImageGen.
- Địa chỉ, điện thoại, email và mạng xã hội hiện thuộc thương hiệu nguồn. Chưa có thông tin Vân Anh Cake để thay thế: giữ trong fixture đối chiếu, đưa qua cấu hình riêng và đánh dấu cần xác nhận trước khi công khai. Không tự suy đoán email/domain/social mới.
- Giữ thông báo bản quyền/attribution có sẵn trong nguồn khi chuyển đổi.

## Tiêu chí nghiệm thu

1. Có inventory mọi route phát hiện được và trạng thái từng route; không dừng ở trang chủ. Không đưa nội dung tự viết vào các trang thiếu nguồn rồi đánh dấu đã clone.
2. So ảnh cùng viewport, cùng font, cùng vị trí cuộn và trạng thái carousel tại 390×844, 768×1024, 1440×900; kiểm tra thêm breakpoint 600/1000 và nguồn CSS tại 1024/1280/1440/1920 nếu ảnh hưởng trang.
3. Đối chiếu chữ, giá, ảnh, thứ tự section và khoảng cách; chỉ loại trừ tên/logo mới và sai khác đã được ghi nhận, thống nhất.
4. Kiểm tra autoplay, chấm điều hướng, menu, sticky header, scroll reveal, hover, bộ đếm, loader, nút đầu trang; không trùng timer/listener sau điều hướng.
5. Duyệt route trực tiếp và bằng liên kết; lọc/phân trang đúng; ID lạ trả 404; không còn link điều hướng nội bộ về domain cũ.
6. Thử giỏ rỗng/có hàng, biến thể, thêm nhiều lần, sửa/xóa số lượng, refresh, storage hỏng và mã giảm giá sai. Không đưa request ghi dữ liệu tới website nguồn.
7. Form có validate, trạng thái gửi/lỗi và nhãn rõ ràng; mọi tuyên bố gửi đơn/gửi email thành công phải có bằng chứng từ dịch vụ thật.
8. TypeScript và production build pass; không mất ảnh/font hoặc có lỗi console ở các luồng đã test. Tôn trọng reduced-motion, không để reveal khiến nội dung vĩnh viễn bị ẩn.
9. Chỉ tuyên bố tương đương đầy đủ khi có nguồn và bằng chứng đối chiếu cho tất cả trang/trạng thái. Các giới hạn phải liệt kê rõ khi bàn giao.

## Thứ tự và điểm cần quyết định

Khảo sát/chốt nguồn → dựng Next.js và layout → port trang chủ/hiệu ứng → catalog và các trang còn lại → giỏ hàng/form/đa ngôn ngữ theo nguồn → kiểm thử đối chiếu và bàn giao local. Logo tạo ngay sau khi duyệt thiết kế, trước khi hoàn thiện layout.

Triển khai local là đề xuất của người thực hiện vì yêu cầu hiện tại tập trung code Next.js trong workspace. Chưa có yêu cầu đưa lên hosting/domain. Thông tin liên hệ mới, nguồn chi tiết sản phẩm/đặt hàng, dữ liệu tiếng Anh và cấu hình backend là các phụ thuộc cần giải quyết để nghiệm thu toàn bộ.
