# HueLocal Pass – Hướng dẫn vận hành các gói (Free / Plus / Premium)

## 1. Các file cần tải lên GitHub (cùng thư mục với index.html)
index.html, translations.js, huelocal-config.js, huelocal-plans.js, huelocal-pages.js, huelocal-fx.js, huelocal-fx.css

## 2. Thiết lập trước khi bán gói (sửa file `huelocal-config.js`)
- `prices`: giá thật của Plus và Premium (USD hoặc VND, đổi `currency`).
- `payment`: tên ngân hàng, số tài khoản, chủ tài khoản, ảnh QR chuyển khoản (đặt ảnh cạnh index.html rồi ghi tên file).
  Để trống thì khách sẽ thấy "hướng dẫn thanh toán sẽ gửi qua thông tin liên hệ".
- `activationSecret`: ĐỔI sang một chuỗi bí mật của riêng bạn. Nếu không đổi, trang quản trị sẽ hiện cảnh báo đỏ.
- `free`, `bonusPct`, `trialDays`, `packBonus`: giới hạn và quyền lợi từng gói.

## 3. Quyền hạn từng gói (đang được áp dụng thật trong web)
| | Free | Plus | Premium |
|---|---|---|---|
| AI Đồng hành | 5 câu/ngày, trả lời ngắn | Không giới hạn | Không giới hạn + lịch trình chuyên sâu |
| Dấu mốc QR | tối đa 5 | không giới hạn | không giới hạn |
| Đổi ưu đãi đối tác | khóa (không thấy mã) | có | có |
| HuePoints thưởng | – | +10% | +25% |
| Bộ nhiệm vụ đặc biệt (4 bộ) | khóa | khóa | có, thưởng + huy hiệu |
| Ưu tiên giữ chỗ | – | – | có (gắn thẻ PRIORITY vào yêu cầu đặt chỗ) |
| Hộ chiếu khung vàng | – | khung bạc | khung vàng + huy hiệu Premium |

## 4. Quy trình bán gói
1. Khách chọn gói → điền họ tên + liên hệ → bấm "Gửi yêu cầu mua gói".
2. Yêu cầu được ghi vào Google Sheets (dòng có `[UPGRADE PLUS month] ...`) và hiện ở trang quản trị.
3. Khách chuyển khoản theo thông tin bạn cấu hình.
4. Bạn đăng nhập quản trị → mục "Gói & mã kích hoạt" → chọn gói + thời hạn → "Tạo mã" → gửi mã cho khách (Zalo/email).
5. Khách nhập mã trong cửa sổ đăng ký hoặc ở trang Gói → gói được kích hoạt, tự hết hạn đúng ngày, hết hạn thì về Free (điểm và dấu mốc vẫn giữ).
- Dùng thử: mỗi hộ chiếu 1 lần, 7 ngày, không cần thanh toán.
- Mỗi mã chỉ dùng được 1 lần trên mỗi thiết bị; mã bị sửa 1 ký tự sẽ không hợp lệ.

## 5. Giới hạn cần biết (rất quan trọng)
Toàn bộ website chạy trên trình duyệt của khách, nên quyền hạn gói được lưu trên máy khách. Người rành kỹ thuật có thể:
- sửa dữ liệu trong trình duyệt để tự nâng gói, hoặc dùng lại một mã trên thiết bị khác;
- đọc chuỗi `activationSecret` trong mã nguồn.
Đây là mức đủ cho giai đoạn chạy thử và bán số lượng nhỏ. Để bán chính thức cần kiểm tra ở máy chủ
(Google Apps Script, Firebase hoặc Supabase): lưu gói theo hộ chiếu, kiểm tra mã một lần duy nhất, giới hạn AI tại máy chủ.

## 6. Bảo mật tài khoản quản trị (cần sửa ngay)
Email và mật khẩu quản trị hiện nằm trong mã nguồn `index.html` và còn được in trong thông báo khi đăng nhập sai,
nên ai mở trang cũng thấy. Hãy đổi mật khẩu và chuyển bước đăng nhập quản trị sang máy chủ trước khi công khai rộng rãi.
