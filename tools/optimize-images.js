#!/usr/bin/env node
/**
 * NÉN ẢNH TRƯỚC KHI ĐƯA THIỆP LÊN WEB
 *
 * Cách dùng (chạy ở thư mục gốc dự án, nơi có package.json):
 *     node tools/optimize-images.js            -> nén ảnh trong public/images
 *     node tools/optimize-images.js duong/dan  -> nén ảnh trong thư mục khác
 *
 * Việc script làm:
 *  - Thu nhỏ ảnh quá lớn về đúng kích thước cần hiển thị (xem LIMITS bên dưới)
 *  - Nén JPG chất lượng 74 (mắt thường không thấy khác, dung lượng giảm 5-10 lần)
 *  - Tự xoay đúng chiều ảnh chụp từ điện thoại, xóa thông tin GPS/máy ảnh
 *  - Ảnh đã nhẹ rồi thì bỏ qua, chạy lại nhiều lần không bị giảm chất lượng thêm
 *  - Không đụng tới file .png (hoa văn, icon) và mã QR
 *
 * Nếu báo thiếu "sharp":  npm install --save-dev sharp
 * Nên thêm vào package.json, mục "scripts":
 *     "optimize-images": "node tools/optimize-images.js",
 *     "prebuild": "node tools/optimize-images.js"
 * để mỗi lần build/đưa lên web ảnh đều tự được nén.
 */
const fs = require("fs");
const path = require("path");

let sharp;
try {
  sharp = require("sharp");
} catch (e) {
  console.error('Chưa cài "sharp". Chạy lệnh:  npm install --save-dev sharp   rồi thử lại.');
  process.exit(1);
}

const DIR = path.resolve(process.argv[2] || "public/images");
const QUALITY = 74;
const SKIP_UNDER_KB = 450; // ảnh nhỏ hơn mức này và đủ nhỏ về kích thước thì giữ nguyên

// Cạnh dài tối đa (px) cho từng loại ảnh. Khớp trước thì dùng trước.
const LIMITS = [
  [/^qr-/i, null], // mã QR: không đụng tới, để quét được
  [/^cover-desktop/i, 1800],
  [/^door-desktop/i, 1800],
  [/^cover-phone/i, 1500],
  [/^door/i, 1500],
  [/^thanks/i, 1500],
  [/^share/i, 1200],
  [/.*/, 1000], // ảnh còn lại (p01...p32, bride, groom...)
];
const limitFor = (name) => LIMITS.find(([re]) => re.test(name))[1];

async function main() {
  if (!fs.existsSync(DIR)) {
    console.error("Không thấy thư mục:", DIR);
    process.exit(1);
  }
  sharp.cache(false); // tránh Windows giữ file khiến không ghi đè được
  const files = fs.readdirSync(DIR).filter((f) => /\.jpe?g$/i.test(f)).sort();
  let before = 0, after = 0, changed = 0;
  console.log(`Thư mục: ${DIR}\n`);

  for (const f of files) {
    const p = path.join(DIR, f);
    const size = fs.statSync(p).size;
    before += size;
    const max = limitFor(f);
    if (max === null) { after += size; console.log(`  giữ nguyên  ${f}  (mã QR)`); continue; }

    const meta = await sharp(p).metadata();
    // sharp trả về kích thước chưa xoay; ảnh xoay 90° thì đổi chỗ rộng/cao
    const swap = meta.orientation && meta.orientation >= 5;
    const w = swap ? meta.height : meta.width, h = swap ? meta.width : meta.height;
    const long = Math.max(w, h);
    if (long <= max && size <= SKIP_UNDER_KB * 1024 && !meta.exif) {
      after += size;
      console.log(`  đã nhẹ      ${f}  ${Math.round(size / 1024)}KB`);
      continue;
    }

    const buf = await sharp(p)
      .rotate()
      .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
      .toBuffer();

    if (buf.length < size) {
      fs.writeFileSync(p, buf);
      after += buf.length; changed++;
      console.log(`  đã nén      ${f}  ${Math.round(size / 1024)}KB -> ${Math.round(buf.length / 1024)}KB`);
    } else {
      after += size;
      console.log(`  giữ nguyên  ${f}  (nén không nhẹ hơn)`);
    }
  }
  console.log(`\nXong: nén ${changed}/${files.length} ảnh. Tổng ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`);
}
main().catch((e) => { console.error(e); process.exit(1); });
