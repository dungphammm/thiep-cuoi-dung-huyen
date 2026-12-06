# Hướng dẫn xếp ảnh vào thiệp

Ảnh nằm ở `public/images/`. Muốn đổi ảnh chỉ cần chép đè file cùng tên, không phải sửa code.
Chạy `python tools/make_photos.py chon public/images` để tự cắt đúng tỷ lệ + nén nhẹ (cần Pillow).

| Tên file | Vị trí trong thiệp | Kiểu ảnh nên chọn |
|---|---|---|
| cover-phone.jpg | Bìa thiệp, điện thoại | Dọc 2:3, chủ thể ở nửa trên, có chừa chỗ trống cho thẻ "Trân trọng kính mời" |
| cover-desktop.jpg | Bìa thiệp, máy tính | Ngang 16:9, hai người ở giữa/lệch một bên |
| p01 | Ảnh chủ đạo (bìa, album) | Đẹp nhất bộ ảnh, dọc 3:4 |
| bride.jpg, groom.jpg | Mục Cô dâu / Chú rể (ảnh lớn) | Chân dung dọc 4:5, mỗi người một ảnh |
| p02–p05 | Ảnh nhỏ của cô dâu (p02,p03) và chú rể (p04,p05) | Chân dung / nửa người, dọc |
| p06, p07, p08 | Ba ảnh ở mục "Invitation" (p06 ở giữa) | Dọc, p06 là ảnh đôi đẹp nhất |
| p09–p14 | Album trượt "Share the Love" | Đa dạng: toàn thân, cận mặt, chi tiết |
| p15 | Sổ lưu bút | Ảnh nhẹ nhàng, ít chi tiết |
| p16 | Mục mừng cưới | Ảnh đôi lãng mạn |
| p17–p20 | Dải 4 ảnh vuông ở "Thank you" | Cận cảnh: tay, nhẫn, nụ cười, ánh mắt |
| p21, p22 | Trang album riêng | Dọc |
| p23, p24 · p26, p27 · p28, p29 · p31, p32 | Gallery, xếp theo cặp | Dọc 3:4; mỗi cặp nên có màu sắc/phong cách gần nhau |
| p25, p30 | Gallery, ảnh đơn lớn | Ngang 4:3, ảnh toàn cảnh |
| thanks.jpg | Ảnh lớn cuối thiệp | Ngang 16:10, xúc động nhất |
| share.jpg | Ảnh hiện khi gửi link qua Zalo/Facebook | Ngang 1200x630 |

Quy tắc: không dùng hai ảnh gần giống nhau, xen kẽ ảnh toàn cảnh – cận cảnh, giữ tông màu thống nhất.

---
## Ảnh đã được chọn sẵn (thư mục public/images)
Gồm 38 ảnh, đặt đúng tên ô, đã cắt tỷ lệ và nén (tổng khoảng 6,6MB). Chép cả thư mục vào `public/images` của dự án là xong.
Đã loại các trang album có chữ in sẵn (Focal point, Haute Couture...) và ảnh đeo kính râm.
Thứ tự kể chuyện: vườn trắng (bìa, giới thiệu) → phim trường xám → áo dài đỏ truyền thống → ánh vàng ấm (kết thiệp).
Chưa có trong bộ này: qr-bride.jpg và qr-groom.jpg (mã QR ngân hàng của bạn).

## Cập nhật tối ưu tốc độ
- Toàn bộ ảnh đã chuyển sang định dạng WebP (đuôi .webp), tổng chỉ khoảng 2,2MB (trước là 6,6MB), mỗi ảnh tối đa 280KB.
- Sau khi chép thư mục mới vào public/images, hãy xóa các file p01.jpg ... p32.jpg, bride.jpg, groom.jpg, cover-phone.jpg, cover-desktop.jpg, thanks.jpg cũ. Chỉ giữ lại share.jpg, qr-bride.jpg, qr-groom.jpg và các ảnh cửa (door-*.jpg).
- Muốn đổi ảnh sau này: chép ảnh .webp đè lên file cùng tên.
