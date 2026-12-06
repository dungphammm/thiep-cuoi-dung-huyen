#!/usr/bin/env python3
"""
Chuẩn bị ảnh cho thiệp: cắt đúng tỷ lệ từng ô + nén nhẹ + đặt đúng tên.

Cách dùng:
  1. Tạo thư mục  chon/  chứa ảnh đã chọn, đặt tên theo ô, ví dụ:
        chon/p01.jpg  chon/p23.jpg  chon/cover-phone.jpg ...   (xem PHOTO_GUIDE.md)
  2. Chạy:   python tools/make_photos.py chon public/images
  3. Ảnh đã cắt đúng tỷ lệ sẽ nằm trong public/images

Tham số thứ 3 (tuỳ chọn): face=0.35 để canh chủ thể cao hơn (0=sát đỉnh, 0.5=giữa, mặc định 0.4).
"""
import os, sys
from PIL import Image, ImageOps

# tên file -> (rộng:cao, cạnh dài tối đa px)
RATIO = {}
def slot(names, ratio, size): 
    for n in names: RATIO[n] = (ratio, size)

slot(["cover-phone"], (2, 3), 1600)
slot(["cover-desktop"], (16, 9), 2200)
slot(["share"], (1200, 630), 1200)
slot(["thanks"], (16, 10), 2000)
slot(["bride", "groom"], (4, 5), 1200)
slot([f"p{n:02d}" for n in (1, 6, 7, 8)], (3, 4), 1400)
slot([f"p{n:02d}" for n in (2, 3, 4, 5)], (3, 4), 1000)
slot([f"p{n:02d}" for n in range(9, 17)], (3, 4), 1400)
slot([f"p{n:02d}" for n in range(17, 21)], (1, 1), 800)
slot([f"p{n:02d}" for n in (21, 22)], (3, 4), 1400)
slot([f"p{n:02d}" for n in (23, 24, 26, 27, 28, 29, 31, 32)], (3, 4), 1400)
slot([f"p{n:02d}" for n in (25, 30)], (4, 3), 1800)

def fit(im, ratio, long_edge, bias):
    w, h = im.size
    rw, rh = ratio
    target = rw / rh
    cur = w / h
    if cur > target:                       # ảnh rộng hơn ô -> cắt 2 bên (giữ giữa)
        nw = int(h * target); x = (w - nw) // 2
        im = im.crop((x, 0, x + nw, h))
    else:                                  # ảnh cao hơn ô -> cắt trên/dưới theo bias
        nh = int(w / target); y = int((h - nh) * bias)
        im = im.crop((0, y, w, y + nh))
    w, h = im.size
    k = long_edge / max(w, h)
    if k < 1:
        im = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
    return im

def main():
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    src, dst = sys.argv[1], sys.argv[2]
    bias = 0.4
    for a in sys.argv[3:]:
        if a.startswith("face="): bias = float(a[5:])
    os.makedirs(dst, exist_ok=True)
    done = 0
    for f in sorted(os.listdir(src)):
        stem, ext = os.path.splitext(f)
        if ext.lower() not in (".jpg", ".jpeg", ".png", ".webp", ".heic") or stem not in RATIO:
            if ext.lower() in (".jpg", ".jpeg", ".png", ".webp"):
                print("  bỏ qua (tên không khớp ô nào):", f)
            continue
        ratio, size = RATIO[stem]
        im = ImageOps.exif_transpose(Image.open(os.path.join(src, f))).convert("RGB")
        out = fit(im, ratio, size, bias)
        out.save(os.path.join(dst, stem + ".jpg"), "JPEG", quality=82, optimize=True, progressive=True)
        print(f"  {f:22s} -> {stem}.jpg  {out.size[0]}x{out.size[1]}")
        done += 1
    print(f"Xong {done} ảnh.")

main()
