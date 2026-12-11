# Kiểm tra Vân Anh Cake — 11/12/2026

## Phạm vi

Ba trang `/`, `/menu`, `/contact`. Đổi tên/logo, bỏ giỏ hàng và điều hướng ngoài phạm vi. Nguồn: `home/index.html`, `menu/shop.html`, `contact/contact.html`; không sửa nguồn.

## Bằng chứng thực hiện

- ImageGen tạo logo chữ Vân Anh Cake, nền trong suốt; đã xem preview và tích hợp `public/brand/logo.png` vào header/footer/favicon.
- Dữ liệu trích từ nguồn: 4 slide, 4 lợi ích, 4 ô danh mục, 9 sản phẩm Home, 12 sản phẩm Menu, 9 đánh giá và 2 iframe Maps.
- Hash CSS style/styles/nav giống nhau giữa ba export. 56 đường dẫn asset hợp lệ được gộp; sáu font export là thông báo No Content được thay bằng bản nhị phân hoàn chỉnh từ home.
- Bổ sung 31 font thiếu từ đúng fonts.gstatic.com URL trong CSS nguồn. Loại bỏ tham chiếu hai asset không dùng (video Owl và ảnh login).
- Unit test menu/form viết trước implementation: lần đầu thất bại vì module chưa tồn tại; sau implementation 8/8 pass.
- Production build và TypeScript đã pass sau khi dựng ba trang. Bảng kết quả cuối sẽ cập nhật sau review.

## Kiểm tra trình duyệt Chrome local

- Đã mở và xem ba trang; logo mới xuất hiện ở header/footer, không có nút/badge thêm giỏ.
- Đã xem Home ở 390px/1440px và desktop mặc định; Menu ở 390px/768px và desktop; Contact ở 390px/768px/1440px.
- Menu mobile mở/đóng, bấm điều hướng. Menu có 12 card và ảnh đã tải không lỗi. Kiểm tra các link nội bộ không dẫn về odouceurs.com.
- Form rỗng: 5 lỗi trường bắt buộc. Form có dữ liệu hợp lệ: thông báo chưa gửi, nội dung nhập vẫn giữ; không có request POST cũ.
- Maps: nút sau chuyển từ cơ sở 1 sang 2. Iframe Google Maps đầu tiên thực sự tải trong trình duyệt; nội dung bên ngoài phụ thuộc kết nối Google.
- Contact đo viewport 390 → nội dung 375px; 768 → nội dung 753px; 1440 → nội dung 1425px, không tràn ngang sau animation.
- Một vòng kiểm tra tự động đổi viewport ban đầu bám nhầm tab và bị loại bỏ, không dùng làm bằng chứng chín tổ hợp. Các kiểm tra viewport ở trên được xác nhận lại bằng ảnh và `innerWidth`.
- Phát hiện animation navbar chạy từ +200px có thể tạo thanh cuộn ngang tạm thời; đã thêm `overflow-x: clip` cho body, không đổi kích thước layout.
- Console tab Contact không có error/warn khi đọc log ở lượt kiểm tra.

## Đối chiếu HTML nguồn

Chạy máy chủ chỉ đọc `scripts/reference-server.py` và xem bản nguồn Home/Menu/Contact. Tại 1440px, chiều cao các section chính của Home nguồn/bản Next.js bằng nhau:

| Khối | Nguồn | Next.js |
| --- | ---: | ---: |
| Hero | 480px | 480px |
| Lợi ích | 345,5px | 345,5px |
| Danh mục | 638px | 638px |
| Sản phẩm | 1862,953px | 1862,953px |
| Khuyến mại | 532,594px | 532,594px |
| Newsletter | 204px | 204px |

Carousel đánh giá từng thừa 25px do override margin, đã bỏ để bám nguồn. Hero được đối chiếu font, crop ảnh và màu subtitle; sửa subtitle sang heading như nguồn để tránh rule paragraph đổi màu chữ. Carousel đánh giá có 9 dots, center/loop và chuyển ngang 250ms như Owl.

Chưa có phép so pixel tự động cho mọi frame/viewport. Bằng chứng gồm screenshot được xem trong phiên và đo DOM; không tuyên bố trùng 100% từng pixel trên mọi trình duyệt.

## Sai khác đã được cho phép và giới hạn

- Tên/logo mới, ba mục nav, bỏ hành vi giỏ hàng và liên kết chi tiết.
- CTA xem bánh/đặt ngay dùng Xem menu; liên hệ/đăng ký dẫn Contact.
- Chưa có dữ liệu menu page 2/3 và mapping danh mục: hiển thị chưa khả dụng, không bịa dữ liệu.
- Form local chưa gửi thật; chưa có backend trong phạm vi được duyệt.
- Dữ liệu liên hệ/social/Maps của nguồn giữ qua config, chờ thông tin doanh nghiệp mới nếu muốn thay.
- Font/layout source được ưu tiên; thêm điều chỉnh mobile cho iframe, form và tiêu đề dài.

## Review độc lập và kiểm tra cuối

Reviewer đọc toàn bộ implementation, không phát hiện lỗi Critical. Hai lỗi Important được tái hiện bằng test thất bại rồi sửa trong một lượt:

1. HTML form trước hydration có thể submit native: fieldset được disable trên SSR, chỉ bật sau effect cài handler, có fallback noscript. HTTP test xác nhận native inputs/Enter bị khóa trước hydration. Sau hydration, browser Enter submit chạy validation; trường hợp hợp lệ báo chưa gửi, giữ tên đã nhập và URL vẫn `/contact` không có dữ liệu form trong query.
2. Query `categoryId` bị bỏ qua và marker trang sai: hỗ trợ `categoryId`/alias `category`, từ chối xung đột; tab/pagination/ghi chú nhận state thật. HTTP test xác nhận category chưa có dữ liệu không hiện 12 card, không đánh dấu All/page 1 sai.

Reviewer nêu thêm tâm carousel tablet lệch về card bên phải. Được xử lý trong cùng lượt vì yêu cầu clone hiệu ứng: offset dùng `(count - 1) / 2`, card chính ở giữa với hai láng giềng nhìn thấy một phần. Test chứng minh tâm card trùng tâm viewport ở 1/2/3 mục và tablet expose đúng ba mục nhìn thấy.

| Kiểm tra cuối | Kết quả |
| --- | --- |
| `npm.cmd test` | 11/11 pass |
| `npm.cmd run verify:http` | 4/4 nhóm pass, gồm 3 route 200 và 5 route ngoài phạm vi 404 |
| `npm.cmd run audit:assets` | 109 tham chiếu nội bộ hợp lệ |
| `npm.cmd run typecheck` | Exit 0 |
| `npm.cmd run build` | Exit 0; `/`, `/menu`, `/contact` |

Các log lỗi `endDate is not defined` từ máy chủ tham chiếu `127.0.0.1:3100/js/main.js` thuộc bản nguồn, không thuộc app Next.js; không dùng chúng để kết luận lỗi ứng dụng. Không còn finding review nào bị hoãn; kiểm tra pixel mọi frame/viewport và tính sẵn sàng Google Maps bên ngoài vẫn là giới hạn quan sát đã nêu.
