"use client";
import { useEffect, useRef } from "react";

// =====================================================================
//  NỀN "CHAMPAGNE GARDEN" — TOÀN BỘ HOA LÁ CHIM BƯỚM VẼ BẰNG NÉT VECTOR (SIÊU NÉT)
//  • Giấy 4 sắc độ chuyển mềm khi cuộn trang
//  • Bó hoa tulip + mẫu đơn + bạch đàn + baby's breath, cành hoa đào, lau sậy khô, logo DH, chữ Thank you
//  • Ảnh cưới của bạn hiện dạng polaroid + khung vòm vàng, trượt theo lúc cuộn
//  • Chim bồ câu bay, bướm nhiều màu, cánh hoa rơi, sao lấp lánh
//  Chỉnh ở: BACKDROP, PHOTOS, SCENES, SPRITES.
// =====================================================================
export const BACKDROP = {
  gold: ["#a9803a", "#f3dfa2", "#c9a24d"],
  butterflies: 4, doves: 2, petals: 12, stars: 46, speed: 0.5, frame: true,
  assets: "/images/bg/", // chỉ còn dùng hands.webp (đôi bàn tay)
};

// Ảnh cưới hiện trong nền. Thay bằng ảnh đẹp nhất của bạn.
export const PHOTOS = [
  "/images/p09.jpg", "/images/p10.jpg", "/images/p11.jpg", "/images/p12.jpg",
  "/images/p13.jpg", "/images/p14.jpg", "/images/p15.jpg",
];

export const SCENES = [
  { paper: ["#f9eee0", "#f2e1d0", "#e9d5c1"], glow: "rgba(255,249,238,.85)", silk: ["rgba(236,203,178,.6)", "rgba(255,243,228,0)"] },
  { paper: ["#faece5", "#f3dcd1", "#e9cabd"], glow: "rgba(255,244,240,.85)", silk: ["rgba(238,192,186,.6)", "rgba(255,240,236,0)"] },
  { paper: ["#fbf6ee", "#f4eadb", "#eadcc8"], glow: "rgba(255,252,244,.9)", silk: ["rgba(228,210,176,.55)", "rgba(255,248,232,0)"] },
  { paper: ["#f5e8d4", "#ecd8bc", "#dec6a3"], glow: "rgba(255,244,220,.8)", silk: ["rgba(222,184,128,.6)", "rgba(255,238,210,0)"] },
];

// k = tên hình (bouquetL/R, pampasL/R, blossomL/R, mono, thanks = vẽ vector; hands = ảnh).
// at = vị trí trang (0 đầu → 1 cuối), span = độ rộng xuất hiện, s = tốc độ trôi, hf = chiều cao so với màn hình.
// from: bl/br/tl/tr = dính góc, c = giữa (ax, ay). photo: x,y = tâm (mx = x trên điện thoại).
export const SPRITES = [
  { t: "img", k: "bouquetL", from: "bl", hf: 0.7, at: 0.12, span: 0.16, s: 0.2 },
  { t: "img", k: "bouquetR", from: "br", mirror: true, hf: 0.7, at: 0.12, span: 0.16, s: 0.2 },
  { t: "img", k: "mono", from: "c", ax: 0.5, ay: 0.5, hf: 0.5, at: 0.2, span: 0.1, s: 0.1, a: 0.55 },
  { t: "photo", n: 0, style: "polaroid", at: 0.2, span: 0.11, x: 0.17, mx: 0.1, y: 0.5, s: 0.55, rot: -0.1 },
  { t: "img", k: "blossomL", from: "tl", hf: 0.72, at: 0.32, span: 0.14, s: 0.15 },
  { t: "photo", n: 1, style: "arch", at: 0.31, span: 0.11, x: 0.83, mx: 0.9, y: 0.5, s: 0.5, rot: 0.07 },
  { t: "photo", n: 2, style: "arch", at: 0.43, span: 0.11, x: 0.15, mx: 0.1, y: 0.5, s: 0.5, rot: -0.06 },
  { t: "img", k: "blossomR", from: "tr", mirror: true, hf: 0.72, at: 0.46, span: 0.14, s: 0.15 },
  { t: "img", k: "hands", from: "c", ax: 0.5, ay: 0.82, hf: 0.3, mw: 0.6, at: 0.52, span: 0.1, s: 0.12 },
  { t: "photo", n: 3, style: "polaroid", at: 0.54, span: 0.11, x: 0.85, mx: 0.9, y: 0.5, s: 0.55, rot: 0.1 },
  { t: "img", k: "pampasL", from: "bl", hf: 0.72, at: 0.62, span: 0.14, s: 0.25 },
  { t: "photo", n: 4, style: "polaroid", at: 0.66, span: 0.11, x: 0.17, mx: 0.1, y: 0.5, s: 0.55, rot: 0.08 },
  { t: "img", k: "pampasR", from: "br", mirror: true, hf: 0.72, at: 0.74, span: 0.14, s: 0.25 },
  { t: "photo", n: 5, style: "arch", at: 0.78, span: 0.11, x: 0.83, mx: 0.9, y: 0.5, s: 0.5, rot: -0.07 },
  { t: "img", k: "bouquetL", from: "bl", hf: 0.62, at: 0.92, span: 0.12, s: 0.2 },
  { t: "img", k: "bouquetR", from: "br", mirror: true, hf: 0.62, at: 0.92, span: 0.12, s: 0.2 },
  { t: "photo", n: 6, style: "polaroid", at: 0.9, span: 0.1, x: 0.16, mx: 0.1, y: 0.5, s: 0.55, rot: -0.09 },
  { t: "img", k: "thanks", from: "c", ax: 0.5, ay: 0.88, hf: 0.17, mw: 0.5, at: 0.97, span: 0.08, s: 0.1 },
];

// ---------------------------------------------------------------------
//  Tiện ích
// ---------------------------------------------------------------------
const rng = (s) => () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const lin = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
const goldG = (c, x0, y0, x1, y1) => lin(c, x0, y0, x1, y1, BACKDROP.gold.map((col, i, a) => [i / (a.length - 1), col]));
const ok = (im) => im && im.complete && im.naturalWidth > 0;
const env = (p, at, span) => { const u = Math.max(0, 1 - Math.abs(p - at) / span); return u * u * (3 - 2 * u); };
const LEAF = ["#a3b288", "#d5dcbb"];

function star(c, x, y, s, a) {
  c.save(); c.translate(x, y); c.globalAlpha = a; c.fillStyle = "#dcb768"; c.beginPath();
  c.moveTo(0, -s * 2); c.quadraticCurveTo(0, 0, s * 2, 0); c.quadraticCurveTo(0, 0, 0, s * 2);
  c.quadraticCurveTo(0, 0, -s * 2, 0); c.quadraticCurveTo(0, 0, 0, -s * 2); c.fill(); c.restore();
}

// Lá thon có gradient + gân lá
function leaf(c, x, y, L, Wd, a, c1 = LEAF[0], c2 = LEAF[1], vein = true) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.25, -Wd, L * 0.7, -Wd * 0.8, L, 0); c.bezierCurveTo(L * 0.7, Wd * 0.8, L * 0.25, Wd, 0, 0);
  c.fillStyle = lin(c, 0, 0, L, 0, [[0, c1], [1, c2]]); c.fill();
  c.strokeStyle = "rgba(120,130,90,.35)"; c.lineWidth = 0.6; c.stroke();
  if (vein) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -Wd * 0.08, L * 0.92, 0); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 0.8; c.stroke(); }
  c.restore();
}

// ---------------------------------------------------------------------
//  HOA LÁ (vector)
// ---------------------------------------------------------------------
function tulip(c, x, y, s, a, tone) {
  c.save(); c.translate(x, y); c.rotate(a);
  const len = s * 2.6;
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.25, -len * 0.5, 0, -len);
  c.strokeStyle = "#9aa57c"; c.lineWidth = Math.max(2, s * 0.06); c.lineCap = "round"; c.stroke();
  leaf(c, 0, -s * 0.1, s * 1.7, s * 0.2, -1.95); leaf(c, 0, -s * 0.1, s * 1.45, s * 0.18, -1.2);
  c.translate(0, -len);
  c.shadowColor = "rgba(110,80,50,.28)"; c.shadowBlur = s * 0.12; c.shadowOffsetY = s * 0.03;
  c.fillStyle = lin(c, 0, 0, 0, -s * 1.05, [[0, tone[0]], [1, tone[1]]]); c.strokeStyle = "rgba(180,140,110,.45)"; c.lineWidth = 0.8;
  [-1, 1].forEach((d) => {
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(d * s * 0.62, -s * 0.08, d * s * 0.66, -s * 0.78, d * s * 0.32, -s * 1.02);
    c.bezierCurveTo(d * s * 0.26, -s * 0.62, d * s * 0.1, -s * 0.3, 0, 0); c.fill(); c.stroke();
  });
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-s * 0.3, -s * 0.2, -s * 0.32, -s * 0.88, 0, -s * 1.14);
  c.bezierCurveTo(s * 0.32, -s * 0.88, s * 0.3, -s * 0.2, 0, 0); c.fill(); c.stroke();
  c.shadowColor = "transparent"; c.strokeStyle = "rgba(255,255,255,.65)"; c.lineWidth = 0.9;
  c.beginPath(); c.moveTo(0, -s * 0.1); c.quadraticCurveTo(-s * 0.06, -s * 0.6, 0, -s * 1.08); c.stroke();
  c.restore();
}

function peony(c, x, y, r, a, tone, R) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.shadowColor = "rgba(110,70,50,.3)"; c.shadowBlur = r * 0.2; c.shadowOffsetY = r * 0.05;
  for (let ring = 0; ring < 4; ring++) {
    const n = 8 - ring, rr = r * (1 - ring * 0.2);
    for (let i = 0; i < n; i++) {
      c.save(); c.rotate((i * 6.283) / n + ring * 0.45 + (R() - 0.5) * 0.12);
      c.fillStyle = lin(c, 0, 0, 0, rr, [[0, tone[1]], [1, tone[0]]]); c.strokeStyle = "rgba(190,140,125,.4)"; c.lineWidth = 0.7;
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-rr * 0.55, rr * 0.15, -rr * 0.5, rr * 0.95, 0, rr); c.bezierCurveTo(rr * 0.5, rr * 0.95, rr * 0.55, rr * 0.15, 0, 0);
      c.fill(); c.stroke(); c.restore();
    }
    c.shadowColor = "transparent";
  }
  for (let i = 0; i < 22; i++) { const t = i * 2.4, d = r * 0.24 * Math.sqrt(i / 22); c.fillStyle = "rgba(214,170,80,.95)"; c.beginPath(); c.arc(Math.cos(t) * d, Math.sin(t) * d, r * 0.032, 0, 7); c.fill(); }
  c.restore();
}

function blossom(c, x, y, r, a, col) {
  c.save(); c.translate(x, y); c.rotate(a);
  for (let i = 0; i < 5; i++) {
    c.save(); c.rotate(i * 1.2566);
    c.fillStyle = lin(c, 0, 0, 0, r, [[0, "#e9a3ad"], [0.55, col], [1, "#fff7f5"]]); c.strokeStyle = "rgba(200,120,135,.45)"; c.lineWidth = 0.6;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * 0.55, r * 0.2, -r * 0.5, r * 0.95, -r * 0.1, r * 0.98); c.lineTo(0, r * 0.86); c.lineTo(r * 0.1, r * 0.98);
    c.bezierCurveTo(r * 0.5, r * 0.95, r * 0.55, r * 0.2, 0, 0); c.fill(); c.stroke(); c.restore();
  }
  c.strokeStyle = "rgba(214,150,80,.9)"; c.lineWidth = 0.7; c.fillStyle = "#e2b24f";
  for (let i = 0; i < 9; i++) { const t = i * 0.7, l = r * 0.42; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(t) * l, Math.sin(t) * l); c.stroke(); c.beginPath(); c.arc(Math.cos(t) * l, Math.sin(t) * l, r * 0.045, 0, 7); c.fill(); }
  c.restore();
}

function blossomBranch(c, R, x, y, a, len, sc, depth) {
  const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, cx = (x + x2) / 2 + (R() - 0.5) * len * 0.35, cy = (y + y2) / 2 + (R() - 0.5) * len * 0.35;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = "#8a6a52"; c.lineWidth = Math.max(1.2, (depth + 1) * 2 * sc); c.lineCap = "round"; c.stroke();
  for (let i = 1; i <= 3 + depth; i++) {
    const t = i / (4 + depth), u = 1 - t, px = u * u * x + 2 * u * t * cx + t * t * x2, py = u * u * y + 2 * u * t * cy + t * t * y2;
    if (R() < 0.62) blossom(c, px, py, (13 + R() * 8) * sc, R() * 6, ["#f7c6cd", "#fbdde0", "#f2b3bf"][(R() * 3) | 0]);
    else leaf(c, px, py, 28 * sc, 6 * sc, a + (R() > 0.5 ? 1 : -1) * (0.8 + R() * 0.5));
  }
  blossom(c, x2, y2, (15 + R() * 6) * sc, R() * 6, "#f7c6cd");
  if (depth > 0) for (let i = 0; i < 2; i++) blossomBranch(c, R, x2, y2, a + (i ? 0.7 : -0.7) + (R() - 0.5) * 0.4, len * (0.55 + R() * 0.15), sc, depth - 1);
}

function sprig(c, R, x, y, a, len, d, sc, tint) {
  const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo((x + x2) / 2 + (R() - 0.5) * len * 0.3, (y + y2) / 2 + (R() - 0.5) * len * 0.3, x2, y2);
  c.strokeStyle = "rgba(176,150,100,.8)"; c.lineWidth = Math.max(0.6, 1.1 * sc * (d / 3 + 0.4)); c.lineCap = "round"; c.stroke();
  if (d <= 0) {
    for (let i = 0; i < 8; i++) {
      const dx = x2 + (R() - 0.5) * 17 * sc, dy = y2 + (R() - 0.5) * 17 * sc, r = (1.7 + R() * 2.5) * sc;
      c.fillStyle = "rgba(150,115,80,.22)"; c.beginPath(); c.arc(dx + 1, dy + 1, r, 0, 7); c.fill();
      c.fillStyle = R() > 0.8 ? "rgba(240,196,190,.8)" : tint || "rgba(255,254,250,.98)"; c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill();
    }
    return;
  }
  const n = 2 + (R() > 0.5 ? 1 : 0);
  for (let i = 0; i < n; i++) sprig(c, R, x2, y2, a + (i - (n - 1) / 2) * 0.6 + (R() - 0.5) * 0.3, len * (0.62 + R() * 0.15), d - 1, sc, tint);
}

function euca(c, R, x, y, a, len, sc) {
  const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, nx = -Math.sin(a), ny = Math.cos(a), k = (R() - 0.5) * len * 0.35;
  const cx = (x + ex) / 2 + nx * k, cy = (y + ey) / 2 + ny * k;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, ex, ey); c.strokeStyle = "rgba(140,160,120,.85)"; c.lineWidth = 1.8 * sc; c.lineCap = "round"; c.stroke();
  for (let i = 1; i <= 10; i++) {
    const t = i / 10, u = 1 - t, px = u * u * x + 2 * u * t * cx + t * t * ex, py = u * u * y + 2 * u * t * cy + t * t * ey, r = (15 - i * 0.9) * sc;
    [-1, 1].forEach((sd) => {
      c.beginPath(); c.ellipse(px + nx * sd * r * 0.9, py + ny * sd * r * 0.9, r, r * 0.78, a + sd * 0.6, 0, 7);
      c.fillStyle = lin(c, px - r, py - r, px + r, py + r, [[0, "#9fb494"], [1, "#d6e0c8"]]); c.fill(); c.strokeStyle = "rgba(120,150,110,.5)"; c.lineWidth = 0.6; c.stroke();
    });
  }
}

function olive(c, R, x, y, a, len, sc) {
  const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, cx = (x + ex) / 2 + (R() - 0.5) * len * 0.3, cy = (y + ey) / 2;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, ex, ey); c.strokeStyle = "#8f9a78"; c.lineWidth = 2 * sc; c.lineCap = "round"; c.stroke();
  for (let i = 1; i <= 12; i++) {
    const t = i / 13, u = 1 - t, px = u * u * x + 2 * u * t * cx + t * t * ex, py = u * u * y + 2 * u * t * cy + t * t * ey;
    leaf(c, px, py, 34 * sc, 5 * sc, a - 1.1, "#8f9f86", "#c7d0b8", false); leaf(c, px, py, 34 * sc, 5 * sc, a + 1.1, "#8f9f86", "#c7d0b8", false);
    if (i % 4 === 0) { c.fillStyle = "#7d7a52"; c.beginPath(); c.ellipse(px + 6 * sc, py + 8 * sc, 5 * sc, 7 * sc, 0.4, 0, 7); c.fill(); }
  }
}

function plume(c, R, x, y, a, len, sc) {
  const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + (R() - 0.5) * 20, y + Math.sin(a) * len * 0.5, x2, y2);
  c.strokeStyle = "#bda27a"; c.lineWidth = 2 * sc; c.lineCap = "round"; c.stroke();
  for (let i = 0; i < 90; i++) {
    const sp = (R() - 0.5) * 1.1, L = len * (0.28 + R() * 0.3), ang = a + sp;
    const bx = x2 - Math.cos(a) * L * 0.35, by = y2 - Math.sin(a) * L * 0.35, ex = bx + Math.cos(ang) * L, ey = by + Math.sin(ang) * L;
    c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + Math.cos(ang + 0.25 * sp) * L * 0.5, by + Math.sin(ang + 0.25 * sp) * L * 0.5, ex, ey);
    c.strokeStyle = `rgba(${(200 + R() * 40) | 0},${(170 + R() * 40) | 0},${(130 + R() * 40) | 0},${0.18 + R() * 0.3})`; c.lineWidth = (0.6 + R() * 1.3) * sc; c.stroke();
  }
}

function wheat(c, R, x, y, a, len) {
  const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, cx = (x + ex) / 2 + (R() - 0.5) * 40, cy = (y + ey) / 2;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, ex, ey); c.strokeStyle = "#c5ab7c"; c.lineWidth = 2.2; c.lineCap = "round"; c.stroke();
  for (let i = 0; i < 9; i++) {
    const t = 0.62 + i * 0.045, u = 1 - t, px = u * u * x + 2 * u * t * cx + t * t * ex, py = u * u * y + 2 * u * t * cy + t * t * ey;
    [-1, 1].forEach((sd) => { c.save(); c.translate(px, py); c.rotate(a + sd * 0.5 + Math.PI / 2); c.fillStyle = "rgba(212,176,112,.9)"; c.beginPath(); c.ellipse(0, -8, 3.6, 10, 0, 0, 7); c.fill(); c.restore(); });
  }
}

function ribbonBow(c, x, y, s) {
  c.fillStyle = lin(c, x - s, y - s, x + s, y + s, [[0, "#f6dccd"], [1, "#e8bfa8"]]); c.strokeStyle = "rgba(190,140,110,.45)"; c.lineWidth = 0.8;
  [-1, 1].forEach((d) => { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + d * s * 1.4, y - s * 1.1, x + d * s * 1.9, y + s * 0.5, x + d * s * 0.6, y + s * 0.4); c.bezierCurveTo(x + d * s * 0.5, y + s * 0.2, x + d * s * 0.2, y + s * 0.1, x, y); c.fill(); c.stroke(); });
  [-1, 1].forEach((d) => { c.beginPath(); c.moveTo(x, y + s * 0.1); c.bezierCurveTo(x + d * s * 0.3, y + s * 1.2, x + d * s * 0.9, y + s * 1.6, x + d * s * 0.7, y + s * 2.3); c.lineTo(x + d * s * 0.3, y + s * 1.9); c.bezierCurveTo(x + d * s * 0.1, y + s * 1.3, x, y + s * 0.7, x, y + s * 0.1); c.fill(); c.stroke(); });
  c.fillStyle = "#e3b9a2"; c.beginPath(); c.arc(x, y + s * 0.15, s * 0.28, 0, 7); c.fill(); c.stroke();
}

function flourish(c, s) {
  c.save(); c.shadowColor = "rgba(201,162,77,.55)"; c.shadowBlur = 5;
  c.strokeStyle = goldG(c, 0, 0, s, s); c.lineWidth = 2.2; c.lineCap = "round";
  const B = (t) => { const u = 1 - t; return [u * u * u * 14 + 3 * u * u * t * 14 + 3 * u * t * t * s * 0.3 + t * t * t * s, u * u * u * s + 3 * u * u * t * s * 0.45 + 3 * u * t * t * s * 0.22 + t * t * t * 14]; };
  c.beginPath(); c.moveTo(14, s); c.bezierCurveTo(14, s * 0.45, s * 0.3, s * 0.22, s, 14); c.stroke();
  c.beginPath(); c.moveTo(14, s * 0.62); c.bezierCurveTo(s * 0.1, s * 0.4, s * 0.18, s * 0.28, s * 0.4, s * 0.26); c.stroke();
  c.beginPath();
  for (let t = 0; t < 11; t += 0.3) { const r = 2 + (t * 2.2 * s) / 300, X = s * 0.2 + Math.cos(t) * r, Y = s * 0.2 + Math.sin(t) * r; t ? c.lineTo(X, Y) : c.moveTo(X, Y); }
  c.lineWidth = 1.5; c.stroke();
  for (let i = 1; i < 7; i++) {
    const t = i / 7, [X, Y] = B(t), [X2, Y2] = B(t + 0.01), ang = Math.atan2(Y2 - Y, X2 - X);
    leaf(c, X, Y, s * 0.075, s * 0.02, ang - 0.9, "#c9a24d", "#f3dfa2", false); leaf(c, X, Y, s * 0.06, s * 0.016, ang + 0.9, "#c9a24d", "#f3dfa2", false);
  }
  c.fillStyle = goldG(c, 0, 0, 30, 30);
  [[s * 0.2, s * 0.2, 3.2], [s, 14, 3], [14, s, 3]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); });
  c.restore();
}

// ---------------------------------------------------------------------
//  CÁC HÌNH LỚN (logic size w×h, gốc toạ độ góc trên trái)
// ---------------------------------------------------------------------
const TONES = [["#f6dfd6", "#fffaf6"], ["#f3d0c8", "#fff4ef"]];
function bouquet(c, R, v) {
  for (let i = 0; i < 3; i++) euca(c, R, 30 + i * 60, 905, -1.57 + (R() - 0.1) + (i - 1) * 0.15, 560 + R() * 180, 1.5);
  for (let i = 0; i < 7; i++) sprig(c, R, 20 + i * 32, 905, -1.57 + (R() - 0.35) * 1.2, 260 + R() * 220, 3, 1.4);
  if (v) for (let i = 0; i < 2; i++) olive(c, R, 60 + i * 90, 905, -1.57 + (i ? 0.55 : -0.1), 600 + R() * 100, 1.3);
  const onStem = (bx, by, tx, ty, s, tone) => {
    c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo((bx + tx) / 2 + (R() - 0.5) * 60, (by + ty) / 2, tx, ty); c.strokeStyle = "#9aa57c"; c.lineWidth = 5; c.lineCap = "round"; c.stroke();
    leaf(c, (bx + tx) / 2, (by + ty) / 2 + 30, s * 1.3, s * 0.2, -2.1); leaf(c, (bx + tx) / 2, (by + ty) / 2 + 60, s * 1.2, s * 0.18, -1.0);
    peony(c, tx, ty, s, R() * 6, tone, R);
  };
  if (!v) { tulip(c, 70, 910, 100, 0.06, TONES[0]); tulip(c, 150, 915, 120, 0.2, TONES[1]); tulip(c, 225, 915, 88, 0.42, TONES[0]); onStem(120, 910, 150, 640, 68, TONES[0]); onStem(60, 910, 70, 760, 52, TONES[1]); }
  else { onStem(100, 910, 120, 560, 78, TONES[1]); onStem(170, 910, 230, 700, 64, TONES[0]); onStem(50, 910, 60, 780, 54, TONES[0]); tulip(c, 215, 915, 92, 0.4, TONES[0]); }
  onStem(120, 910, v ? 290 : 250, 430, 46, TONES[v ? 0 : 1]); tulip(c, 330, 915, 70, 0.55, TONES[1]);
  onStem(80, 910, v ? 70 : 110, 330, 38, TONES[0]);
  ribbonBow(c, 110, 862, 26);
}
function pampas(c, R, v) {
  for (let i = 0; i < 3; i++) plume(c, R, 50 + i * 60, 835, -1.57 + (i - 1) * 0.28 + (R() - 0.5) * 0.15, 520 + R() * 130, 1.3);
  for (let i = 0; i < 4; i++) wheat(c, R, 30 + i * 70, 835, -1.57 + (R() - 0.3) * 0.9, 420 + R() * 200);
  for (let i = 0; i < 6; i++) sprig(c, R, 20 + i * 45, 835, -1.57 + (R() - 0.35) * 1.2, 240 + R() * 200, 3, 1.3, "rgba(250,238,214,.98)");
  euca(c, R, 80, 835, -1.2, 430, 1.2);
  ribbonBow(c, 100, 790, 22);
}
function blossomCorner(c, R) {
  blossomBranch(c, R, -10, -10, 0.88, 470, 1.1, 2); blossomBranch(c, R, -10, -10, 0.32, 400, 1.0, 2); blossomBranch(c, R, -10, -10, 1.32, 430, 1.0, 2);
  for (let j = 0; j < 4; j++) sprig(c, R, 8 + j * 22, 8, 0.5 + R() * 0.9, 130 + R() * 120, 3, 1.1);
  flourish(c, 200);
}
function monogram(c) {
  c.strokeStyle = goldG(c, 0, 0, 520, 520); c.lineWidth = 3; c.beginPath(); c.arc(260, 260, 218, 0, 7); c.stroke(); c.lineWidth = 1; c.beginPath(); c.arc(260, 260, 208, 0, 7); c.stroke();
  for (let i = 0; i < 36; i++) { const t = (i / 36) * 6.283; leaf(c, 260 + Math.cos(t) * 224, 260 + Math.sin(t) * 224, 36, 8, t + 1.45 + (i % 2 ? 0.45 : -0.45), "#c8b27c", "#efe0b8", false); }
  c.font = '500 290px "Playfair Display", "Times New Roman", serif'; c.textAlign = "center"; c.textBaseline = "middle";
  [["D", 200], ["H", 330]].forEach(([ch, x]) => {
    c.fillStyle = "rgba(110,75,40,.38)"; c.fillText(ch, x + 4, 276); c.fillStyle = "rgba(255,255,255,.95)"; c.fillText(ch, x - 2.5, 270);
    c.fillStyle = lin(c, x - 90, 130, x + 90, 400, [[0, "#f3e2c0"], [0.5, "#dcbf8c"], [1, "#b98f55"]]); c.fillText(ch, x, 273);
  });
  star(c, 260, 44, 9, 1); star(c, 260, 476, 7, 1);
}
function thanks(c) {
  c.font = '150px "Great Vibes", cursive'; c.textAlign = "center"; c.textBaseline = "middle";
  c.shadowColor = "rgba(150,110,40,.35)"; c.shadowBlur = 6; c.shadowOffsetY = 3;
  c.fillStyle = lin(c, 100, 40, 460, 170, [[0, "#b8924a"], [0.45, "#f6e6b0"], [0.7, "#d3a951"], [1, "#a9803a"]]); c.fillText("Thank you", 280, 100);
  c.shadowColor = "transparent"; c.strokeStyle = goldG(c, 120, 0, 440, 0); c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(150, 178); c.quadraticCurveTo(280, 150, 410, 178); c.stroke();
  star(c, 90, 60, 6, 1); star(c, 480, 120, 5, 1); star(c, 460, 26, 4, 1);
}
const ARTS = {
  bouquetL: { fade: "tr", w: 420, h: 900, seed: 3, draw: (c, R) => bouquet(c, R, 0) },
  bouquetR: { fade: "tr", w: 420, h: 900, seed: 9, draw: (c, R) => bouquet(c, R, 1) },
  pampasL: { fade: "tr", w: 380, h: 820, seed: 4, draw: (c, R) => pampas(c, R, 0) },
  pampasR: { fade: "tr", w: 380, h: 820, seed: 12, draw: (c, R) => pampas(c, R, 1) },
  blossomL: { fade: "br", w: 450, h: 760, seed: 5, draw: blossomCorner },
  blossomR: { fade: "br", w: 450, h: 760, seed: 14, draw: blossomCorner },
  mono: { w: 520, h: 520, seed: 1, draw: monogram },
  thanks: { w: 560, h: 210, seed: 1, draw: thanks },
};

// Dựng một hình thành canvas đúng kích thước màn hình (nét tuyệt đối), mờ dần ở mép bị cắt
function renderArt(k, dw, dh, dpr) {
  const A = ARTS[k], c = document.createElement("canvas"); c.width = Math.ceil(dw * dpr); c.height = Math.ceil(dh * dpr);
  const g = c.getContext("2d"); g.scale((dw * dpr) / A.w, (dh * dpr) / A.h); A.draw(g, rng(A.seed));
  if (A.fade) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "destination-in"; const W = c.width, H = c.height;
    const fill = (x1, y1, a, b) => { const m = g.createLinearGradient(0, 0, x1, y1); m.addColorStop(a, "rgba(0,0,0,1)"); m.addColorStop(b, "rgba(0,0,0,0)"); g.fillStyle = m; g.fillRect(0, 0, W, H); };
    if (A.fade === "tr") { const m = g.createLinearGradient(0, 0, 0, H); m.addColorStop(0, "rgba(0,0,0,0)"); m.addColorStop(0.2, "rgba(0,0,0,1)"); g.fillStyle = m; g.fillRect(0, 0, W, H); fill(W, 0, 0.78, 1); }
    else { fill(0, H, 0.74, 1); fill(W, 0, 0.74, 1); }
  }
  return c;
}

// ---------------------------------------------------------------------
//  Chim, bướm
// ---------------------------------------------------------------------
function dove(c, x, y, s, fl) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const body = lin(c, -60, -20, 40, 20, [[0, "#efe6dc"], [1, "#ffffff"]]);
  c.shadowColor = "rgba(90,60,40,.25)"; c.shadowBlur = 8; c.lineJoin = "round";
  const wing = (k, al) => {
    c.globalAlpha = al; c.beginPath(); c.moveTo(2, -4); c.bezierCurveTo(-8, -34 * fl * k, -40, -50 * fl * k, -70, -40 * fl * k); c.bezierCurveTo(-50, -24 * fl * k, -30, -10, -12, 4); c.closePath();
    c.fillStyle = body; c.fill(); c.strokeStyle = "rgba(190,160,120,.7)"; c.lineWidth = 1; c.stroke(); c.globalAlpha = 1;
  };
  wing(0.8, 0.75);
  c.beginPath(); c.moveTo(38, -7); c.quadraticCurveTo(30, -16, 18, -13); c.quadraticCurveTo(8, -10, 2, -3); c.quadraticCurveTo(-20, -6, -44, 6); c.lineTo(-66, 10); c.lineTo(-50, 15); c.lineTo(-68, 22); c.lineTo(-38, 20); c.quadraticCurveTo(-8, 24, 10, 13); c.quadraticCurveTo(24, 5, 38, -7); c.closePath();
  c.fillStyle = body; c.fill(); c.shadowColor = "transparent"; c.stroke();
  wing(1, 1);
  c.fillStyle = "#d9b25a"; c.beginPath(); c.moveTo(38, -7); c.lineTo(49, -4); c.lineTo(37, -3); c.fill();
  c.fillStyle = "#6b5640"; c.beginPath(); c.arc(24, -9, 1.8, 0, 7); c.fill();
  c.restore();
}
const PAL = [["#fff3d0", "#e0b25a"], ["#ffeef0", "#eba7b4"], ["#ffffff", "#bcd0e6"], ["#fff6e4", "#d9a35a"]];
function butterfly(c, x, y, s, flap, ang, pal) {
  c.save(); c.translate(x, y); c.rotate(ang);
  const wing = (side) => {
    c.save(); c.scale(side * flap, 1);
    c.fillStyle = lin(c, 0, -s, s * 1.3, s * 0.7, [[0, pal[0]], [1, pal[1]]]); c.strokeStyle = "rgba(120,90,50,.55)"; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(0, -s * 0.1); c.bezierCurveTo(s * 0.3, -s * 1.25, s * 1.35, -s * 1.15, s * 1.15, -s * 0.1); c.bezierCurveTo(s * 1.0, s * 0.2, s * 0.4, s * 0.2, 0, 0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * 0.5, s * 0.1, s * 1.0, s * 0.4, s * 0.8, s * 1.0); c.bezierCurveTo(s * 0.4, s * 1.2, s * 0.1, s * 0.7, 0, s * 0.1); c.fill(); c.stroke();
    c.strokeStyle = "rgba(120,90,50,.35)"; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, -s * 0.02); c.lineTo(s * (0.5 + i * 0.2), -s * (0.2 + i * 0.22)); c.stroke(); }
    c.fillStyle = "rgba(255,255,255,.8)"; [[0.8, -0.6, 0.07], [1.0, -0.35, 0.05], [0.55, 0.55, 0.06]].forEach(([a, b, r]) => { c.beginPath(); c.arc(s * a, s * b, s * r, 0, 7); c.fill(); });
    c.restore();
  };
  wing(1); wing(-1);
  c.strokeStyle = "#6e5336"; c.lineWidth = Math.max(1.4, s * 0.1); c.lineCap = "round"; c.beginPath(); c.moveTo(0, -s * 0.45); c.lineTo(0, s * 0.75); c.stroke();
  c.lineWidth = 0.8; c.beginPath(); c.moveTo(0, -s * 0.45); c.quadraticCurveTo(-s * 0.2, -s * 0.9, -s * 0.4, -s * 0.95); c.moveTo(0, -s * 0.45); c.quadraticCurveTo(s * 0.2, -s * 0.9, s * 0.4, -s * 0.95); c.stroke();
  c.restore();
}

// ---------------------------------------------------------------------
//  Nền giấy + thẻ ảnh
// ---------------------------------------------------------------------
function paperTexture(c, w, h) {
  const R = rng(11);
  for (let i = 0; i < (w * h) / 7000; i++) {
    const x = R() * w, y = R() * h, l = 5 + R() * 16, a = R() * 6.283;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + R() * 4, y + Math.sin(a) * l * 0.5 + R() * 4, x + Math.cos(a) * l, y + Math.sin(a) * l);
    c.strokeStyle = R() > 0.5 ? "rgba(150,115,80,.07)" : "rgba(255,255,255,.35)"; c.lineWidth = 0.5; c.stroke();
  }
  const t = document.createElement("canvas"); t.width = t.height = 200;
  const tc = t.getContext("2d"), id = tc.createImageData(200, 200);
  for (let i = 0; i < id.data.length; i += 4) { id.data[i] = id.data[i + 1] = id.data[i + 2] = (Math.random() * 255) | 0; id.data[i + 3] = (Math.random() * 22) | 0; }
  tc.putImageData(id, 0, 0); c.fillStyle = c.createPattern(t, "repeat"); c.fillRect(0, 0, w, h);
}

function buildBase(w, h, dpr, si) {
  const S = SCENES[si], b = document.createElement("canvas");
  b.width = w * dpr; b.height = h * dpr;
  const c = b.getContext("2d"); c.scale(dpr, dpr);
  const R = rng(5 + si * 17);
  c.fillStyle = lin(c, 0, 0, w * 0.3, h, S.paper.map((col, i, a) => [i / (a.length - 1), col])); c.fillRect(0, 0, w, h);
  const m = c.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, Math.max(w, h) * 0.65);
  m.addColorStop(0, S.glow); m.addColorStop(1, "rgba(255,249,238,0)"); c.fillStyle = m; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) {
    const x = R() * w, y = h * (0.66 + R() * 0.34), r = 18 + R() * 60;
    const bg = c.createRadialGradient(x, y, 0, x, y, r), col = R() > 0.5 ? "255,250,240" : R() > 0.5 ? "226,222,186" : "240,210,170";
    bg.addColorStop(0, `rgba(${col},.32)`); bg.addColorStop(1, `rgba(${col},0)`); c.fillStyle = bg; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  const ribbon = (p, wd) => {
    c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
    c.strokeStyle = lin(c, p[0], p[1], p[6], p[7], [[0, S.silk[0]], [1, S.silk[1]]]); c.lineWidth = wd; c.lineCap = "round"; c.stroke();
    c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = wd * 0.1; c.stroke();
  };
  const f = (si % 2) * 0.12;
  ribbon([-20, h * (0.8 - f), w * 0.25, h * 0.62, w * 0.35, h * 0.97, w * 0.7, h * (0.9 - f)], h * 0.07);
  ribbon([w + 20, h * (0.22 + f), w * 0.8, h * 0.3, w * 0.7, h * 0.06, w * 0.4, h * 0.1], h * 0.05);
  for (let i = 0; i < BACKDROP.stars; i++) star(c, R() * w, R() * h, 1.5 + R() * 2.5, 0.25 + R() * 0.4);
  paperTexture(c, w, h);
  if (BACKDROP.frame) { c.strokeStyle = goldG(c, 0, 0, w, h); c.lineWidth = 1.5; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 0.6; c.strokeRect(21, 21, w - 42, h - 42); }
  const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.45, w / 2, h / 2, Math.max(w, h) * 0.8);
  v.addColorStop(0, "rgba(150,110,80,0)"); v.addColorStop(1, "rgba(150,110,80,.14)"); c.fillStyle = v; c.fillRect(0, 0, w, h);
  return b;
}

function makeCard(im, style, W, dpr) {
  const pad = 36, cw = W, ch = style === "arch" ? W * 1.5 : W * 1.24;
  const cv = document.createElement("canvas"); cv.width = (cw + pad * 2) * dpr; cv.height = (ch + pad * 2) * dpr;
  const c = cv.getContext("2d"); c.scale(dpr, dpr); c.translate(pad, pad);
  const cover = (x, y, w, h) => { const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / s, sh = h / s; c.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, x, y, w, h); };
  c.shadowColor = "rgba(80,55,35,.38)"; c.shadowBlur = 26; c.shadowOffsetY = 10;
  if (style === "polaroid") {
    c.fillStyle = "#fffdf9"; c.beginPath(); c.rect(0, 0, cw, ch); c.fill(); c.shadowColor = "transparent";
    const m = cw * 0.06; cover(m, m, cw - 2 * m, cw - 2 * m); c.strokeStyle = "rgba(0,0,0,.08)"; c.strokeRect(m, m, cw - 2 * m, cw - 2 * m);
    c.save(); c.translate(cw / 2, 0); c.rotate(-0.07); c.fillStyle = "rgba(228,208,172,.82)"; c.fillRect(-cw * 0.2, -cw * 0.045, cw * 0.4, cw * 0.09);
    c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = 1; for (let i = -cw * 0.2; i < cw * 0.2; i += 7) { c.beginPath(); c.moveTo(i, -cw * 0.045); c.lineTo(i + 5, cw * 0.045); c.stroke(); }
    c.restore();
  } else {
    const path = (i) => { const r = (cw - 2 * i) / 2; c.beginPath(); c.moveTo(i, ch - i); c.lineTo(i, i + r); c.arc(i + r, i + r, r, Math.PI, 0); c.lineTo(cw - i, ch - i); c.closePath(); };
    path(0); c.fillStyle = "#fffaf1"; c.fill(); c.shadowColor = "transparent";
    c.save(); path(10); c.clip(); cover(10, 10, cw - 20, ch - 20); c.restore();
    c.strokeStyle = goldG(c, 0, 0, cw, ch); c.lineWidth = 3; path(1.5); c.stroke(); c.lineWidth = 1; path(6); c.stroke();
  }
  return cv;
}

// ---------------------------------------------------------------------
//  Component
// ---------------------------------------------------------------------
export default function Backdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    let w = 0, h = 0, raf, dpr = 1, last = 0, bufs = [], cards = {}, arts = {}, timer, mob = false;
    const R = Math.random, N = SCENES.length;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hands = new Image(); hands.src = BACKDROP.assets + "hands.webp";
    const photos = PHOTOS.map((s) => { const im = new Image(); im.src = s; return im; });
    const petals = Array.from({ length: innerWidth < 768 ? 6 : BACKDROP.petals }, () => ({ x: R(), y: R(), s: 6 + R() * 7, v: 0.3 + R() * 0.6, sw: 0.5 + R(), p: R() * 6, col: ["#f7ddd6", "#fff4ec", "#f0d9c4", "#fff"][(R() * 4) | 0] }));
    const sparks = Array.from({ length: innerWidth < 768 ? 10 : 22 }, () => ({ x: R(), y: R(), s: 2 + R() * 3, p: R() * 6 }));
    const bfs = Array.from({ length: innerWidth < 768 ? 2 : BACKDROP.butterflies }, (_, i) => ({ x: R(), y: 0.2 + R() * 0.55, ph: R() * 6, sp: 0.6 + R() * 0.5, s: 12 + R() * 9, pal: PAL[i % PAL.length] }));
    const doves = Array.from({ length: BACKDROP.doves }, (_, i) => ({ y: 0.14 + i * 0.2, ph: i * 0.55, sp: 1 / (46000 + i * 14000), sc: 0.42 - i * 0.07 }));
    const get = (i) => bufs[i] || (bufs[i] = buildBase(w, h, dpr, i));
    const natural = (k) => (ARTS[k] ? [ARTS[k].w, ARTS[k].h] : ok(hands) ? [hands.naturalWidth, hands.naturalHeight] : null);
    const place = (sp) => {
      const n = natural(sp.k); if (!n) return null;
      let sc = Math.min((sp.hf * h) / n[1], ((sp.mw || (mob ? 0.62 : 0.4)) * w) / n[0]); if (!ARTS[sp.k]) sc = Math.min(sc, 1); // ảnh thường không phóng quá cỡ gốc
      const dw = n[0] * sc, dh = n[1] * sc; let x, y;
      if (sp.from === "bl") { x = 0; y = h - dh; } else if (sp.from === "br") { x = w - dw; y = h - dh; }
      else if (sp.from === "tl") { x = 0; y = 0; } else if (sp.from === "tr") { x = w - dw; y = 0; }
      else { x = sp.ax * w - dw / 2; y = sp.ay * h - dh / 2; }
      return { dw, dh, x, y };
    };
    const art = (k, dw, dh) => {
      if (!ARTS[k]) return hands;
      const key = k + Math.round(dw) + "x" + Math.round(dh) + "_" + dpr; if (arts[key]) return arts[key];
      return (arts[key] = renderArt(k, dw, dh, dpr));
    };
    // Dựng sẵn từng hình ở nền sau để lúc cuộn tới không bị khựng
    const warm = (list, i = 0) => {
      if (i >= list.length) return;
      timer = setTimeout(() => { const sp = list[i], pl = place(sp); if (pl) art(sp.k, pl.dw, pl.dh); warm(list, i + 1); }, 180);
    };
    const prebuild = (i) => { if (i >= N) { warm(SPRITES.filter((s) => s.t === "img")); return; } timer = setTimeout(() => { get(i); prebuild(i + 1); }, 500); };

    const resize = () => {
      if (w && Math.abs(innerWidth - w) < 2 && Math.abs(innerHeight - h) < 140) return;
      w = innerWidth; h = innerHeight; mob = w < 768;
      dpr = Math.max(1, Math.min(devicePixelRatio || 1, 2, Math.sqrt(4e6 / (w * h))));
      cv.width = w * dpr; cv.height = h * dpr; bufs = []; cards = {}; arts = {}; get(0); clearTimeout(timer); prebuild(1);
    };
    // Khi font đã tải xong thì dựng lại logo DH và chữ Thank you cho đúng kiểu chữ
    if (document.fonts) Promise.all([document.fonts.load('500 40px "Playfair Display"'), document.fonts.load('40px "Great Vibes"')]).then(() => { arts = {}; }).catch(() => {});

    const drawImg = (sp, p, pageH, t) => {
      const e = env(p, sp.at, sp.span), pl = e > 0.01 && place(sp); if (!pl) return;
      const im = art(sp.k, pl.dw, pl.dh); if (im === hands && !ok(hands)) return;
      let dy = -(p - sp.at) * pageH * sp.s;
      const bottom = sp.from === "bl" || sp.from === "br", top = sp.from === "tl" || sp.from === "tr";
      if (bottom) dy = Math.max(0, dy); if (top) dy = Math.min(0, dy);
      ctx.save(); ctx.globalAlpha = e * (sp.a || 1);
      const px = pl.x + pl.dw / 2, py = bottom ? pl.y + pl.dh : top ? pl.y : pl.y + pl.dh / 2;
      ctx.translate(px, py + dy); ctx.rotate(Math.sin(t / 3200 + sp.at * 9) * 0.012); // lắc nhẹ như có gió
      if (sp.mirror) ctx.scale(-1, 1);
      ctx.drawImage(im, -pl.dw / 2, bottom ? -pl.dh : top ? 0 : -pl.dh / 2, pl.dw, pl.dh); ctx.restore();
    };
    const drawPhoto = (sp, p, pageH, t) => {
      const im = photos[sp.n % photos.length], e = env(p, sp.at, sp.span); if (!ok(im) || e < 0.01) return;
      const W = mob ? Math.min(150, w * 0.38) : Math.min(300, Math.max(190, w * 0.16));
      const key = sp.n + sp.style + Math.round(W) + "_" + dpr, card = cards[key] || (cards[key] = makeCard(im, sp.style, W, dpr));
      const cw = card.width / dpr, ch = card.height / dpr, dy = -(p - sp.at) * pageH * sp.s;
      ctx.save(); ctx.globalAlpha = e; ctx.translate((mob ? sp.mx : sp.x) * w, sp.y * h + dy);
      ctx.rotate(sp.rot + Math.sin(t / 2400 + sp.at * 7) * 0.03); ctx.drawImage(card, -cw / 2, -ch / 2, cw, ch); ctx.restore();
    };

    const draw = (t) => {
      if (!still && t - last < 33) { raf = requestAnimationFrame(draw); return; }
      last = t;
      const sy = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, Math.max(0, sy / max)), pageH = max + h;
      const f = p * (N - 1), i0 = Math.min(N - 1, Math.floor(f)), i1 = Math.min(N - 1, i0 + 1), u = f - i0, e = u * u * (3 - 2 * u);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(get(i0), 0, 0);
      if (e > 0.01 && i1 !== i0) { ctx.globalAlpha = e; ctx.drawImage(get(i1), 0, 0); ctx.globalAlpha = 1; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      SPRITES.forEach((sp) => (sp.t === "img" ? drawImg(sp, p, pageH, t) : drawPhoto(sp, p, pageH, t)));
      sparks.forEach((s) => star(ctx, s.x * w, (((s.y * h - sy * 0.1 * s.s) % h) + h) % h, s.s, ((Math.sin(t / 900 + s.p) + 1) / 2) * 0.85));
      petals.forEach((q) => {
        if (!still) q.y += (q.v * BACKDROP.speed) / h;
        if (q.y > 1.03) q.y = -0.03;
        const py = ((((q.y * h - sy * 0.25 * q.v) % (h * 1.06)) + h * 1.06) % (h * 1.06)) - h * 0.03;
        ctx.save(); ctx.translate(q.x * w + Math.sin((t / 1300) * q.sw + q.p) * 36, py); ctx.rotate(Math.sin(t / 1000 + q.p) * 1.1);
        ctx.globalAlpha = 0.8; ctx.fillStyle = q.col; ctx.beginPath();
        ctx.moveTo(0, -q.s); ctx.bezierCurveTo(q.s, -q.s * 0.6, q.s * 0.8, q.s * 0.8, 0, q.s); ctx.bezierCurveTo(-q.s * 0.8, q.s * 0.8, -q.s, -q.s * 0.6, 0, -q.s); ctx.fill(); ctx.restore();
      });
      doves.forEach((d) => { // chim bồ câu bay ngang màn hình
        const x = (((t * d.sp + d.ph) % 1.3) - 0.15) * w, y = d.y * h + Math.sin(t / 900 + d.ph * 9) * 14 - sy * 0.04;
        dove(ctx, x, y, d.sc * (mob ? 0.75 : 1), 0.25 + 0.75 * Math.sin(t / 190 + d.ph * 5));
      });
      bfs.forEach((b) => {
        const v = (t / 2600) * b.sp + b.ph;
        butterfly(ctx, b.x * w + Math.sin(v) * w * 0.18, b.y * h + Math.sin(v * 1.7) * h * 0.07, b.s, 0.35 + 0.65 * Math.abs(Math.sin(t / 130 + b.ph)), Math.cos(v) * 0.45, b.pal);
      });
      if (!still) raf = requestAnimationFrame(draw);
    };
    resize(); raf = requestAnimationFrame(draw);
    const onResize = () => { resize(); if (still) draw(0); };
    const onScroll = () => { if (still) draw(0); };
    addEventListener("resize", onResize); addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); removeEventListener("resize", onResize); removeEventListener("scroll", onScroll); };
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }} />;
}
