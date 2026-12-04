import sharp from "sharp";
import fs from "fs";
import path from "path";

sharp.cache(false); // tránh Windows giữ khóa file

const inDir = "public/images";
const outDir = "public/images-small";
fs.mkdirSync(outDir, { recursive: true });

// Chiều rộng tối đa của từng loại ảnh
const maxWidth = (f) =>
  /desktop|share/.test(f) ? 1920 : /phone|^door\.jpg$/.test(f) ? 1080 : 1200;
const kb = (b) => Math.round(b.length / 1024);

for (const f of fs.readdirSync(inDir)) {
  if (!/\.jpe?g$/i.test(f)) continue; // chỉ xử lý file .jpg / .jpeg
  try {
    const input = fs.readFileSync(path.join(inDir, f));
    const output = await sharp(input)
      .rotate()
      .resize({ width: maxWidth(f), withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true })
      .toBuffer();
    const best = output.length < input.length ? output : input;
    fs.writeFileSync(path.join(outDir, f), best);
    console.log(f, kb(input) + "KB ->", kb(best) + "KB");
  } catch (e) {
    console.log("LỖI với", f, "-", e.message);
  }
}
console.log("Xong! Ảnh đã nén nằm ở public/images-small");