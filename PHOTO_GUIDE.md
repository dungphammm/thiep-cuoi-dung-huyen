# Hướng dẫn ảnh thiệp cưới

## 1. Cập nhật
1. Chép toàn bộ thư mục `src/app` trong gói này đè vào `src/app` của dự án.
2. Mở `public/images` của dự án, XÓA các file cũ rồi chép 26 file trong `public/images` của gói này vào. Giữ lại `qr-bride.jpg`, `qr-groom.jpg`, `door-notext.jpg`, `door-desktop-notext.jpg` và các file .png của bạn.
   Các ảnh không còn dùng (xóa được): p02, p03, p04, p05, p07, p08, p19, p20, p26, p27, p28, p29.
3. Chạy lại `npm run dev`, nhấn Ctrl+Shift+R.

## 2. Nén ảnh mỗi khi bạn thay ảnh mới (quan trọng)
Chép ảnh mới vào `public/images`, rồi chạy ở thư mục gốc dự án:

    node tools/optimize-images.js

Script tự thu nhỏ đúng kích thước cần hiển thị, nén chất lượng 74, bỏ qua ảnh đã nhẹ và mã QR.
Nếu báo thiếu sharp: `npm install --save-dev sharp`.
Để tự nén mỗi lần đưa lên web, thêm vào `package.json`, mục "scripts":

    "optimize-images": "node tools/optimize-images.js",
    "prebuild": "node tools/optimize-images.js"

## 3. Bảng ảnh còn lại (20 ảnh nội dung)
| File | Vị trí |
|---|---|
| cover-phone, cover-desktop | Bìa thiệp (điện thoại / máy tính) |
| share | Ảnh hiện khi gửi link qua Zalo, Facebook |
| bride, groom | Mục Cô dâu / Chú rể (mỗi người 1 ảnh chính) |
| p06 | Mục Invitation (1 ảnh lớn có khung) |
| p23, p24, p25 | Gallery "The Album of Love" |
| p30, p31, p32 | Gallery "Memories" |
| p01, p09–p14 | Album trượt + nền tạp chí khi cuộn |
| p15 | Sổ lưu bút |
| p16 | Mục mừng cưới |
| p17, p18 | Dải 2 ảnh cận cảnh ở "Thank you" |
| thanks | Ảnh lớn cuối thiệp |
| p21, p22 | Đầu và cuối trang "Xem hết album" |
