"use client";
import { useEffect, useRef } from "react";

// =====================================================================
//  NỀN "BÌA TẠP CHÍ LOVE" — giấy ngà phớt hồng, chữ in nghiêng biên tập
//  • Giấy ngà có vân giấy + khung mảnh + dòng chữ nhỏ ở đầu trang như tạp chí
//  • Chữ khổng lồ mờ (LOVE, tên cô dâu chú rể, ngày cưới) trôi theo lúc cuộn
//  • Nhãn đánh số ở lề (02 / THE INVITATION ...), mã vạch ở cuối
//  • Ảnh cưới của bạn trong khung chữ nhật / vòm có khối màu be lệch phía sau
//  Chỉnh ở: BACKDROP, PHOTOS, SCENES, SPRITES.
// =====================================================================
export const BACKDROP = {
  ink: "#2b1d16",     // màu mực
  tan: "#cdb08c",     // khối màu be sau ảnh
  accent: "#a8845a",  // vàng nâu cho chữ nghiêng
  issue: "THE WEDDING ISSUE",
  edition: "SPECIAL EDITION",
  runner: "ANH DŨNG & NGỌC HUYỀN  —  20.12.2026  —  THE WEDDING ISSUE",
  frame: true,        // khung mảnh quanh trang
  furniture: true,    // dòng chữ đầu trang + chữ dọc ở lề (chỉ máy tính)
};

// Ảnh cưới hiện trong nền. Thay bằng ảnh đẹp nhất của bạn.
export const PHOTOS = [
  "/images/p09.jpg", "/images/p10.jpg", "/images/p11.jpg", "/images/p12.jpg",
  "/images/p13.jpg", "/images/p14.jpg", "/images/p15.jpg",
];

// 3 sắc độ giấy ngà, chuyển mềm từ đầu xuống cuối trang
export const SCENES = [
  { paper: ["#f9ede5", "#f5e6db", "#eedccf"] },
  { paper: ["#faefe7", "#f6e9df", "#f0e0d3"] },
  { paper: ["#f8ece3", "#f3e3d7", "#ebd8c9"] },
];

// at = vị trí trang (0 đầu → 1 cuối), span = độ rộng xuất hiện, s = tốc độ trôi.
// text: f / mf = cỡ chữ so với bề rộng màn hình (máy tính / điện thoại), max = cỡ tối đa (px).
// photo: x,y = tâm (mx = x trên điện thoại), style = block | arch.
export const SPRITES = [
  { t: "text", text: "LOVE", mast: true, f: 0.24, mf: 0.55, max: 520, x: 0.5, y: 0.5, at: 0.1, span: 0.12, s: 0.25, a: 0.07 },
  { t: "photo", n: 0, style: "block", at: 0.2, span: 0.11, x: 0.16, mx: 0.1, y: 0.5, s: 0.55 },
  { t: "label", num: "02", text: "THE INVITATION", at: 0.3, span: 0.1, y: 0.42, s: 0.5 },
  { t: "photo", n: 1, style: "arch", at: 0.31, span: 0.11, x: 0.84, mx: 0.9, y: 0.5, s: 0.5 },
  { t: "text", text: "Anh Dũng & Ngọc Huyền", f: 0.075, mf: 0.15, max: 150, x: 0.5, y: 0.5, at: 0.4, span: 0.12, s: 0.3, a: 0.07 },
  { t: "photo", n: 2, style: "arch", at: 0.43, span: 0.11, x: 0.15, mx: 0.1, y: 0.5, s: 0.5 },
  { t: "label", num: "03", text: "THE CEREMONIES", at: 0.5, span: 0.1, y: 0.42, s: 0.5 },
  { t: "photo", n: 3, style: "block", at: 0.54, span: 0.11, x: 0.85, mx: 0.9, y: 0.5, s: 0.55 },
  { t: "label", num: "04", text: "THE ALBUM", at: 0.64, span: 0.1, y: 0.42, s: 0.5 },
  { t: "photo", n: 4, style: "block", at: 0.66, span: 0.11, x: 0.16, mx: 0.1, y: 0.5, s: 0.55 },
  { t: "text", text: "20.12.2026", f: 0.1, mf: 0.2, max: 190, x: 0.5, y: 0.5, at: 0.72, span: 0.12, s: 0.3, a: 0.07 },
  { t: "photo", n: 5, style: "arch", at: 0.78, span: 0.11, x: 0.84, mx: 0.9, y: 0.5, s: 0.5 },
  { t: "label", num: "05", text: "THE GUESTBOOK", at: 0.8, span: 0.1, y: 0.42, s: 0.5 },
  { t: "photo", n: 6, style: "block", at: 0.9, span: 0.1, x: 0.16, mx: 0.1, y: 0.5, s: 0.55 },
  { t: "text", text: "FOREVER", mast: true, f: 0.15, mf: 0.3, max: 330, x: 0.5, y: 0.5, at: 0.94, span: 0.1, s: 0.25, a: 0.07 },
  { t: "barcode", at: 0.98, span: 0.08 },
];

// ---------------------------------------------------------------------
const rng = (s) => () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const ok = (im) => im && im.complete && im.naturalWidth > 0;
const env = (p, at, span) => { const u = Math.max(0, 1 - Math.abs(p - at) / span); return u * u * (3 - 2 * u); };
const SERIF = '"Playfair Display","Cormorant Garamond","Times New Roman",serif';
const MAST = '"Bodoni Moda","Playfair Display","Times New Roman",serif';

// Chữ viết hoa cách đều như tạp chí. align: l | c | r
function track(c, str, x, y, gap, align = "l") {
  const ws = [...str].map((ch) => c.measureText(ch).width), total = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  let cx = align === "c" ? x - total / 2 : align === "r" ? x - total : x;
  c.textAlign = "left";
  [...str].forEach((ch, i) => { c.fillText(ch, cx, y); cx += ws[i] + gap; });
}

function paperTexture(c, w, h) {
  const R = rng(11);
  for (let i = 0; i < (w * h) / 6500; i++) {
    const x = R() * w, y = R() * h, l = 5 + R() * 15, a = R() * 6.283;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + R() * 4, y + Math.sin(a) * l * 0.5 + R() * 4, x + Math.cos(a) * l, y + Math.sin(a) * l);
    c.strokeStyle = R() > 0.5 ? "rgba(140,105,80,.07)" : "rgba(255,255,255,.4)"; c.lineWidth = 0.5; c.stroke();
  }
  const t = document.createElement("canvas"); t.width = t.height = 200;
  const tc = t.getContext("2d"), id = tc.createImageData(200, 200);
  for (let i = 0; i < id.data.length; i += 4) { id.data[i] = id.data[i + 1] = id.data[i + 2] = (Math.random() * 255) | 0; id.data[i + 3] = (Math.random() * 20) | 0; }
  tc.putImageData(id, 0, 0); c.fillStyle = c.createPattern(t, "repeat"); c.fillRect(0, 0, w, h);
}

// Nền giấy ngà + khung + dòng chữ đầu trang + chữ dọc ở lề
function buildBase(w, h, dpr, si) {
  const b = document.createElement("canvas"); b.width = w * dpr; b.height = h * dpr;
  const c = b.getContext("2d"); c.scale(dpr, dpr);
  const g = c.createLinearGradient(0, 0, w * 0.25, h);
  SCENES[si].paper.forEach((col, i, a) => g.addColorStop(i / (a.length - 1), col)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const m = c.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.4, Math.max(w, h) * 0.7);
  m.addColorStop(0, "rgba(255,250,244,.7)"); m.addColorStop(1, "rgba(255,250,244,0)"); c.fillStyle = m; c.fillRect(0, 0, w, h);
  paperTexture(c, w, h);
  const wide = w >= 900;
  if (BACKDROP.frame) { c.strokeStyle = "rgba(43,29,22,.38)"; c.lineWidth = 1; c.strokeRect(wide ? 18 : 10, wide ? 18 : 10, w - (wide ? 36 : 20), h - (wide ? 36 : 20)); }
  if (BACKDROP.furniture && wide) {
    c.fillStyle = BACKDROP.ink; c.font = `500 10.5px ${SERIF}`; c.textBaseline = "alphabetic"; c.globalAlpha = 0.7;
    track(c, BACKDROP.issue, 42, 46, 3.2, "l"); track(c, BACKDROP.edition, w - 42, 46, 3.2, "r");
    c.fillRect(42, 54, w - 84, 0.8);
    [[34, -Math.PI / 2], [w - 34, Math.PI / 2]].forEach(([x, rot]) => { c.save(); c.translate(x, h / 2); c.rotate(rot); c.globalAlpha = 0.5; c.font = `italic 400 11px ${SERIF}`; track(c, BACKDROP.runner, 0, 0, 3, "c"); c.restore(); });
    c.globalAlpha = 1;
  }
  const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.5, w / 2, h / 2, Math.max(w, h) * 0.85);
  v.addColorStop(0, "rgba(140,100,70,0)"); v.addColorStop(1, "rgba(140,100,70,.12)"); c.fillStyle = v; c.fillRect(0, 0, w, h);
  return b;
}

// Thẻ ảnh dựng sẵn: khối be lệch phía sau + ảnh (chữ nhật hoặc vòm)
function makeCard(im, style, W, dpr) {
  const ch = style === "arch" ? W * 1.5 : W * 1.3, off = W * 0.09, pad = 34;
  const cv = document.createElement("canvas"); cv.width = (W + off + pad * 2) * dpr; cv.height = (ch + off + pad * 2) * dpr;
  const c = cv.getContext("2d"); c.scale(dpr, dpr); c.translate(pad, pad);
  const cover = (x, y, w, h) => { const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / s, sh = h / s; c.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, x, y, w, h); };
  const arch = (x, y, w, h) => { const r = w / 2; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); };
  c.fillStyle = BACKDROP.tan;
  if (style === "arch") arch(off, off, W, ch); else { c.beginPath(); c.rect(off, off, W, ch); }
  c.fill();
  c.shadowColor = "rgba(60,40,25,.3)"; c.shadowBlur = 22; c.shadowOffsetY = 10; c.fillStyle = "#fff";
  if (style === "arch") arch(0, 0, W, ch); else { c.beginPath(); c.rect(0, 0, W, ch); }
  c.fill(); c.shadowColor = "transparent";
  c.save(); if (style === "arch") arch(0, 0, W, ch); else { c.beginPath(); c.rect(0, 0, W, ch); } c.clip(); cover(0, 0, W, ch); c.restore();
  return cv;
}

// Vẽ một phần tử theo vị trí cuộn (dùng chung cho component và kiểm thử)
export function drawSprite(ctx, sp, S) {
  const { w, h, p, pageH, mob, dpr } = S, e = env(p, sp.at, sp.span); if (e < 0.01) return;
  const dy = -(p - sp.at) * pageH * (sp.s || 0);
  if (sp.t === "text") {
    const fs = Math.min(sp.max, (mob ? sp.mf : sp.f) * w);
    ctx.save(); ctx.globalAlpha = e * sp.a; ctx.fillStyle = BACKDROP.ink; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = sp.mast ? `500 ${fs}px ${MAST}` : `italic 400 ${fs}px ${SERIF}`;
    ctx.fillText(sp.text, sp.x * w, sp.y * h + dy); ctx.restore();
  } else if (sp.t === "label") {
    const margin = (w - 560) / 2; if (mob || margin < 200) return;
    const x = margin - 34, y = sp.y * h + dy;
    ctx.save(); ctx.globalAlpha = e * 0.85; ctx.textBaseline = "alphabetic";
    ctx.fillStyle = BACKDROP.accent; ctx.font = `italic 500 30px ${SERIF}`; ctx.textAlign = "right"; ctx.fillText(sp.num, x, y);
    ctx.fillStyle = BACKDROP.ink; ctx.font = `500 11px ${SERIF}`; track(ctx, "/ " + sp.text, x, y + 24, 3, "r");
    ctx.fillRect(x - 60, y + 36, 60, 0.9); ctx.restore();
  } else if (sp.t === "barcode") {
    if (mob) return;
    const R = rng(7), x = 130, y = h - 96; let cx = x;
    ctx.save(); ctx.globalAlpha = e * 0.8; ctx.fillStyle = BACKDROP.ink;
    for (let i = 0; i < 46; i++) { const wd = R() > 0.6 ? 3 : 1.5; if (i % 2 === 0) ctx.fillRect(cx, y, wd, 44); cx += wd + 1.2; }
    ctx.font = `italic 11px ${SERIF}`; ctx.textAlign = "left"; ctx.fillText("Nº 20.12.2026 — The Wedding Issue", x, y + 62); ctx.restore();
  } else if (sp.t === "photo") {
    const im = S.photos[sp.n % S.photos.length]; if (!ok(im)) return;
    const W = mob ? Math.min(140, w * 0.34) : Math.min(290, Math.max(180, w * 0.15));
    const key = sp.n + sp.style + Math.round(W) + "_" + dpr, card = S.cards[key] || (S.cards[key] = makeCard(im, sp.style, W, dpr));
    const cw = card.width / dpr, ch = card.height / dpr;
    ctx.save(); ctx.globalAlpha = e; ctx.drawImage(card, (mob ? sp.mx : sp.x) * w - cw / 2, sp.y * h + dy - ch / 2, cw, ch); ctx.restore();
  }
}

export default function Backdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d"), N = SCENES.length;
    let w = 0, h = 0, dpr = 1, raf, dirty = true, bufs = [], timer;
    const S = { cards: {}, photos: [] };
    S.photos = PHOTOS.map((s) => { const im = new Image(); im.onload = () => (dirty = true); im.src = s; return im; });
    const get = (i) => bufs[i] || (bufs[i] = buildBase(w, h, dpr, i));
    const prebuild = (i) => { if (i < N) timer = setTimeout(() => { get(i); prebuild(i + 1); }, 400); };
    const resize = () => {
      if (w && Math.abs(innerWidth - w) < 2 && Math.abs(innerHeight - h) < 140) return;
      w = innerWidth; h = innerHeight; dpr = Math.max(1, Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2e6 / (w * h))));
      cv.width = w * dpr; cv.height = h * dpr; bufs = []; S.cards = {}; get(0); clearTimeout(timer); prebuild(1); dirty = true;
    };
    // Tải xong font thì dựng lại để chữ đúng kiểu
    if (document.fonts) Promise.all([document.fonts.load('500 40px "Bodoni Moda"'), document.fonts.load('italic 400 40px "Playfair Display"'), document.fonts.load('500 12px "Playfair Display"')]).then(() => { bufs = []; dirty = true; }).catch(() => {});
    // Chỉ đo chiều cao trang khi nó đổi, tránh ép trình duyệt tính lại bố cục mỗi khung hình
    let max = 1;
    const sizes = new ResizeObserver(() => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); dirty = true; });
    sizes.observe(document.body);
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!dirty) return; dirty = false;
      const p = Math.min(1, Math.max(0, scrollY / max));
      const f = p * (N - 1), i0 = Math.min(N - 1, Math.floor(f)), i1 = Math.min(N - 1, i0 + 1), u = f - i0, e = u * u * (3 - 2 * u);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(get(i0), 0, 0);
      if (e > 0.01 && i1 !== i0) { ctx.globalAlpha = e; ctx.drawImage(get(i1), 0, 0); ctx.globalAlpha = 1; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      Object.assign(S, { w, h, p, pageH: max + h, mob: w < 768, dpr });
      SPRITES.forEach((sp) => drawSprite(ctx, sp, S));
    };
    const onScroll = () => (dirty = true), onResize = () => resize();
    resize(); raf = requestAnimationFrame(draw);
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onResize);
    return () => { sizes.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }} />;
}
