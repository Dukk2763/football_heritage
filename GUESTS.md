# FootballHeritage · Hồ sơ khách và hiệu năng

## Chạy trên máy cá nhân

Dùng Node.js 24 và lệnh `node server.js`. Trên máy Windows đã chuyển dữ liệu, khi có dấu kích hoạt `~/.footballheritage/runtime/enabled`, web tự khởi động PostgreSQL cổng 55432 và Redis cổng 56379 trên loopback. Thông tin kết nối ở thư mục runtime là riêng tư, không đưa vào mã nguồn hoặc gửi cho người khác. SQLite cũ chỉ là bản lưu trước chuyển đổi. Trên máy khác, nếu chưa cấu hình, bản mặc định dùng SQLite trong `~/.footballheritage/guests.sqlite` và bộ nhớ đệm của Node. Trong Admin, mục Hồ sơ khách hiển thị mã rút gọn, ngày tạo, lần cuối truy cập, điểm và số pack. Mục Đang truy cập dùng cùng mã này và chỉ giữ IP trong danh sách tạm thời. IP là địa chỉ kết nối trực tiếp, có thể là IP của proxy.

Cookie HttpOnly `fhGuest` nhận diện một hồ sơ trình duyệt trong một năm. Mã hiển thị trong album chỉ để tra cứu. Người khác cùng IP có thể có hồ sơ riêng. Các tab cùng hồ sơ cùng dùng một ví. Xóa cookie, chuyển sang tên miền khác hoặc dùng thiết bị mới sẽ tạo một hồ sơ mới. Dùng nút Mã khôi phục tại Điểm danh hoặc Mở pack. Hãy tạo và cất mã trước khi mất cookie. Mã dùng một lần trong 90 ngày trên cùng máy chủ. Tạo mã mới hủy mã cũ chưa sử dụng. Thiết bị cũ vẫn có quyền truy cập và không có bước hợp nhất hai hồ sơ. Mã khách công khai không thay thế được mã khôi phục.

Khi lần đầu chạy trực tiếp trên localhost ở chế độ phát triển, máy chủ có thể nhận ví cũ do trình duyệt gửi. Đây là ngoại lệ dành cho dữ liệu thử nghiệm tin cậy. Khi triển khai phải đặt `NODE_ENV=production` trước khi khởi động. Việc chuyển từ localhost sang tên miền thật cần kế hoạch chuyển dữ liệu riêng. Không dùng dữ liệu thử nghiệm làm điểm thưởng có giá trị thực.

Điểm danh, mở pack, thưởng sưu tập, đoán áo, chấm bài hằng ngày và dự đoán đều do máy chủ xử lý. Khi có hai thao tác cùng phiên bản ví, một thao tác có thể bị từ chối để tránh trừ điểm hai lần. Web kiểm tra kết quả dự đoán khi người chơi mở trang hoặc quay lại và định kỳ khi tab hiển thị. Sơ đồ, tiến trình mô phỏng và tủ áo là bản lưu cá nhân có thể chỉnh sửa. Các bản lưu này không được dùng để cấp điểm. Một số dữ liệu hiển thị, thống kê và bản lưu vẫn có bản sao trên trình duyệt.

## Triển khai trên VPS

1. Chạy `npm ci --include=optional` và kiểm tra có các gói `pg`, `redis`, `sharp`.
2. Đặt biến môi trường riêng cho tiến trình Node. Đặt `NODE_ENV=production`. Đặt `FH_DATABASE_URL` là chuỗi kết nối PostgreSQL của cơ sở dữ liệu riêng cho ứng dụng. Tài khoản cần quyền tạo bảng và chỉ mục khi khởi tạo. Nếu bỏ trống, ứng dụng dùng SQLite. Hai cơ sở dữ liệu độc lập. Đổi cấu hình không tự chuyển dữ liệu.
3. Có thể đặt `FH_REDIS_URL` cho bộ nhớ đệm của lịch đấu, tỉ số trực tiếp, BXH FIFA và thống kê. Khi Redis mất kết nối, ứng dụng dùng bộ nhớ trong tiến trình. Không lưu ví, tủ áo hoặc hồ sơ trong Redis.
4. Chạy một tiến trình Node cho cả web và tác vụ nền. Bảng xếp hạng cộng đồng, góp ý, bộ đếm và lịch cập nhật vẫn dùng tệp. Cần chuyển các phần này và danh sách online sang kho dùng chung trước khi chạy nhiều máy chủ.
5. Chỉ công khai web qua HTTPS. Admin vẫn chỉ lắng nghe trên loopback. Cấu hình proxy và giới hạn truy cập theo IP thực tại lớp biên trước khi chạy tải lớn. Không dùng chung cache cho API riêng tư. Sao lưu cơ sở dữ liệu và thư mục dữ liệu trước khi chuyển môi trường. Với SQLite dùng cơ chế backup hỗ trợ WAL hoặc dừng tiến trình trước khi sao chép.

## Kiểm tra

- Trên máy đã chuyển dữ liệu, chạy web như cũ bằng `chay-web.bat`. Không chạy lại `migrate-local.cjs` hay xóa dấu kích hoạt. Mật khẩu và dữ liệu máy chủ nằm ngoài thư mục web. Sao lưu PostgreSQL riêng bằng pg_dump hoặc công cụ tương đương. Redis chỉ lưu cache tạm.
- `npm test` kiểm tra hồ sơ khách bằng dữ liệu tạm, mô phỏng kết quả trận để kiểm tra dự đoán, sau đó chạy bộ kiểm tra giải và sự nghiệp.
- `npm run bench` tạo 100, 500, 1.000, 2.000 phiên khách trong tiến trình thử nghiệm SQLite và mô phỏng cùng số yêu cầu đọc một lần cập nhật tỷ số, không gửi tải ra mạng. Đây là phép đo nội bộ. Cần kiểm thử HTTP hỗn hợp trên máy triển khai để kết luận công suất phục vụ.
- `npm run webp` tạo thêm WebP cho ảnh JPG và PNG mới khi chưa có bản tương ứng và bản nén nhỏ hơn ảnh gốc.

