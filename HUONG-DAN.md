# Thiệp cưới Anh Dũng & Ngọc Huyền – Hướng dẫn

## 1. Chạy thử trên máy (xem trước khi đưa lên mạng)
1. Cài Node.js bản 18 trở lên: https://nodejs.org
2. Mở thư mục này trong Terminal / CMD, chạy:
   ```
   npm install
   npm run dev
   ```
3. Mở trình duyệt: http://localhost:3000/?name=Cô Lan  (tên sau `name=` là tên khách hiện trên thiệp)

## 2. Những chỗ BẠN PHẢI sửa (đã đánh dấu TODO)
File: `src/app/configs/ui.js`

| Tìm đoạn | Sửa thành |
|---|---|
| `weddingInfo` → `address`, `street` | Địa chỉ tổ chức tiệc (nút "Đường đi" mở Google Maps theo địa chỉ này) |
| `weddingInfo` → `phone` | Số điện thoại liên hệ |
| `weddingInfo` → `time.time` | Giờ tiệc (đang để 11:00) |
| `giftSection` | Tên chủ tài khoản, ngân hàng, số tài khoản của cô dâu và chú rể |
| `guestbookSection.time` | Hạn chót nhận lời chúc (đang để hết ngày 20/12/2026) |
| `WISH_API_LINK` | Link lưu lời chúc, xem mục 4 |

Đã sửa sẵn: tên (Anh Dũng, Ngọc Huyền), chữ cái đầu H – D, ngày 20/12/2026 (Chủ nhật), lịch tháng 12/2026, đồng hồ đếm ngược, tiêu đề tab và ảnh chia sẻ.

Chữ nằm ở file khác:
- Câu trích sau phần Profile: `src/app/pages/home/home.js` (thẻ `<PaperText>`)
- Lời cảm ơn cuối thiệp: `src/app/component/final/final.js`
- Mô tả dưới chữ PROFILE: `ui.js` → `profileSection.description`
- Chân trang: `src/app/component/footer/footer.js` (dòng "Template by Danh Tuấn" là credit tác giả mẫu gốc)

## 3. Up ảnh album
Tất cả ảnh nằm trong `public/images/`. Tôi đã tạo sẵn ảnh mẫu giữ chỗ (nền hồng ghi số). Bạn chỉ cần **chép đè ảnh của mình, giữ nguyên tên file**, không phải sửa code.

| File | Hiện ở đâu | Gợi ý ảnh |
|---|---|---|
| `p01.jpg` | Ảnh bìa "Save the date" + ảnh to trang Album | Dọc, đẹp nhất của hai bạn |
| `bride.jpg`, `groom.jpg` | Ảnh chân dung phần Profile | Dọc, mặt ở giữa |
| `p02`–`p03` | Ảnh nhỏ của cô dâu | Dọc |
| `p04`–`p05` | Ảnh nhỏ của chú rể | Dọc |
| `p06`–`p08` | 3 ảnh phần Invitation (p07 ở giữa) | Dọc |
| `p09`–`p14` | Slider album (p11, p14 còn nằm ở phần đầu) | Dọc hoặc vuông |
| `p15` | Sổ lưu bút | Dọc hoặc vuông |
| `p16` | Phần Mừng cưới | Bất kỳ |
| `p17`–`p20` | 4 ảnh phần Thank you | Dọc |
| `p21`, `p22` | Ảnh đầu / cuối trang "Xem hết album" | Ngang |
| `p01`–`p16` | Trang "Xem hết album" (mỗi số một ảnh) | Dọc |
| `share.jpg` | Ảnh hiện khi gửi link qua Zalo / Messenger | Ngang 1200×630 |
| `qr-bride.jpg`, `qr-groom.jpg` | Mã QR nhận mừng cưới | Vuông |

Mẹo để ảnh đẹp và tải nhanh:
- Khung ảnh tự cắt theo tâm, nên để khuôn mặt ở giữa ảnh.
- Mỗi ảnh nên rộng 1200–1600 px, dưới khoảng 400 KB, định dạng `.jpg`. Nén miễn phí tại https://squoosh.app hoặc https://tinypng.com
- Tên file phải đúng chữ thường, đuôi `.jpg`. Nếu ảnh là `.png`, đổi đuôi file ảnh sang `.jpg` bằng cách xuất lại ảnh, đừng chỉ đổi tên.
- Có ít ảnh thì cứ chép cùng một ảnh vào nhiều tên file.

## 4. Lời chúc (sổ lưu bút) lưu ở đâu
Mẫu gốc cần một nơi lưu lời chúc. Cách đơn giản:
1. Vào https://mockapi.io, đăng ký, tạo project mới.
2. Tạo resource tên `wishes` với các trường: `name` (string), `wish` (string), `isAttend` (string), `createdAt` (số, mockapi thường tự có).
3. Chép đường dẫn API, ví dụ `https://xxxx.mockapi.io/api/v1/wishes`, dán vào `ui.js`:
   ```js
   const WISH_API_LINK = "https://xxxx.mockapi.io/api/v1/wishes";
   ```
Khi chưa điền, gửi lời chúc sẽ báo lỗi server và trang "Xem lời chúc" để trống.

## 5. Đưa lên mạng để có link gửi khách (Vercel, miễn phí)
1. Tạo tài khoản GitHub, tạo repo mới, upload toàn bộ thư mục này (không upload `node_modules`).
2. Vào https://vercel.com, đăng nhập bằng GitHub, bấm Add New → Project, chọn repo, bấm Deploy.
3. Vài phút sau bạn có link dạng `https://ten-du-an.vercel.app`.
4. Mỗi lần sửa code và đẩy lên GitHub, Vercel tự cập nhật.
5. Muốn tên miền riêng (ví dụ dungvahuyen.com): Vercel → Settings → Domains.

## 6. Gửi thiệp theo tên từng khách
- Link: `https://ten-du-an.vercel.app/?name=Chị Lan`
- Hoặc vào `https://ten-du-an.vercel.app/invitation`, gõ tên khách, bấm Sao chép, dán vào tin nhắn.

## 7. Đổi nhạc nền
Chép đè file `src/app/static/sound.mp3` (giữ nguyên tên). File hiện tại nặng khoảng 7 MB; nên dùng bài nhẹ hơn và bài bạn có quyền sử dụng.

## 8. Lỗi của mẫu gốc đã sửa
- Phần Invitation không hiện 3 ảnh (code gọi sai biến) → đã sửa.
- Ô chọn độ khó game ghi "20" nhưng giá trị là 10 → đã sửa.
- Mã QR và số tài khoản của cặp đôi mẫu gốc → đã xóa, thay bằng ô giữ chỗ để bạn điền.


---
## 9. Phần nâng cấp mới (cửa mở, ảnh bìa 2 màn hình, 2 buổi lễ, album, quà cưới)

**Luồng khi khách mở link:** cửa có dấu niêm D&H → chạm → cửa mở ra thẻ "Wedding invitation" → chạm → ảnh bìa toàn màn hình (tối và mờ nhẹ) kèm chữ → cuộn xuống xem thiệp. Nhạc tự bật khi khách chạm dấu niêm.

**Ảnh mới trong `public/images/`** (đang là ảnh mẫu, chép đè giữ nguyên tên):
| File | Dùng cho |
|---|---|
| `door.jpg` | Ảnh cửa của bạn (tự chia đôi thành 2 cánh) |
| `cover-phone.jpg` | Ảnh bìa điện thoại / tablet dựng dọc, nên 1080×1920 |
| `cover-desktop.jpg` | Ảnh bìa máy tính / tablet xoay ngang, nên 1920×1080 |
| `p23.jpg` … `p32.jpg` | Ảnh album xen kẽ, hiện theo từng cặp |

Trình duyệt tự chọn ảnh theo tỉ lệ màn hình: màn hình ngang dùng `cover-desktop`, màn hình dọc dùng `cover-phone`.

**Thêm nhiều ảnh album hơn:** chép ảnh `p33.jpg`, `p34.jpg`... vào `public/images/`, rồi sửa `galleryRows` trong `src/app/configs/ui.js`. `[33, 34]` là một cặp ảnh, `[35]` là một ảnh đơn lớn. Hiệu ứng hiện ảnh (trượt, xoay, nhòe rồi nét, lật lên) tự xoay vòng.

**Hai buổi lễ:** sửa mảng `events` trong `ui.js` (giờ, ngày, tên địa điểm, địa chỉ). Dòng âm lịch `lunar` để trống thì không hiện; nếu muốn, điền kiểu `"Tức ngày .. tháng .. năm Bính Ngọ"` sau khi bạn tra lịch. Nút "Xem bản đồ" mở Google Maps theo địa chỉ.

**Quà cưới:** khách bấm "Gửi quà mừng cưới" → hộp thoại → chọn Cô dâu hoặc Chú rể → mới hiện QR và số tài khoản.

**Font:** Great Vibes, Cormorant Garamond, Playfair Display (nạp từ Google Fonts, hỗ trợ tiếng Việt, trừ Great Vibes chỉ dùng cho chữ không dấu như "Wedding").
