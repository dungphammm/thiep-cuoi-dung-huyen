"use client";
import { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import styles from "./sectionframe.module.scss";

const cx = classNames.bind(styles);

// =====================================================================
//  KHUNG CHO TỪNG MỤC CỦA THIỆP — 5 KIỂU, chọn bằng prop `variant`
//    "frame"  : khung vàng hoa văn cổ điển (như cũ)
//    "open"   : không khung. Sợi chỉ vàng + số lớn + chữ mờ khổng lồ phía sau + cành hoa
//    "band"   : dải màu tràn mép màn hình, viền lượn sóng. Chọn màu bằng `tone`:
//               "sage" (xanh lá nhạt) | "blush" (hồng phấn) | "champagne" (vàng sâm panh)
//    "arch"   : khung vòm cửa sổ viền vàng đôi, có tia nắng
//    "stamp"  : tấm bưu thiếp răng cưa như con tem, có dấu bưu điện
//  Prop khác: no="01" (số thứ tự), mark="COUPLE" (chữ mờ phía sau), flip (đảo bên trái/phải)
// =====================================================================

const LEAF = "M0 0C7-11 24-12 34 0C24 12 7 11 0 0Z";
const G1 = "#6f8460";
const G2 = "#8da07b";
const G3 = "#a9b996";
const P1 = "#f3cfcf";
const P2 = "#e6a4ab";
const GOLD = "#d4a94f";

// Góc hoa văn: các nét tự "vẽ" ra khi khung xuất hiện (kiểu frame)
function Corner({ pos }) {
  return (
    <svg className={cx("corner", pos)} viewBox="0 0 100 100" aria-hidden="true">
      <path pathLength="1" d="M4 96 V30 Q4 4 30 4 H96" />
      <path pathLength="1" d="M12 70 C12 34 34 12 70 12" />
      <path pathLength="1" d="M14 40 C34 40 44 30 36 22 C28 15 18 26 28 31" />
      <path pathLength="1" d="M40 14 q14 6 24 -2 q-12 -9 -24 2 M14 40 q6 14 -2 24 q-9 -12 2 -24" />
      <circle cx="22" cy="22" r="2.6" />
    </svg>
  );
}

function Flower({ x, y, r, a = P1, b = P2, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx="0"
          cy={-r * 0.55}
          rx={r * 0.36}
          ry={r * 0.62}
          fill={i % 2 ? a : b}
          stroke="rgba(255,255,255,.55)"
          strokeWidth="0.6"
          transform={`rotate(${i * 72})`}
        />
      ))}
      <circle r={r * 0.2} fill={GOLD} />
      <circle r={r * 0.08} fill="#8b5a1f" />
    </g>
  );
}

// Cành hoa lá mọc từ mép màn hình
const STEM = [
  [20, 176, 0.7],
  [36, 155, 0.85],
  [68, 124, 1],
  [100, 96, 1],
  [130, 72, 0.9],
  [159, 46, 0.8],
  [180, 24, 0.6],
];

function Sprig({ cls }) {
  return (
    <div className={cx("sprig", cls)} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <path d="M8 194C34 152 70 122 100 96S160 52 188 12" fill="none" stroke={G1} strokeWidth="2.4" strokeLinecap="round" />
        {STEM.map(([x, y, s], i) => (
          <g key={i}>
            <path d={LEAF} transform={`translate(${x} ${y}) rotate(${-108 + (i % 3) * 8}) scale(${s})`} fill={i % 2 ? G2 : G1} />
            <path d={LEAF} transform={`translate(${x} ${y}) rotate(${2 - (i % 2) * 10}) scale(${s * 0.92})`} fill={i % 2 ? G1 : G3} />
          </g>
        ))}
        <Flower x={46} y={112} r={14} rot={-12} />
        <Flower x={112} y={52} r={12} a={P2} b={P1} rot={20} />
        <Flower x={150} y={88} r={11} rot={8} />
        <Flower x={190} y={18} r={10} a={P2} b={P1} rot={-25} />
      </svg>
    </div>
  );
}

// Tia nắng toả từ đỉnh
function Rays() {
  const lines = Array.from({ length: 21 }, (_, i) => {
    const a = ((i - 10) * 8 * Math.PI) / 180;
    return [(Math.sin(a) * 220).toFixed(2), (Math.cos(a) * 220).toFixed(2)];
  });
  return (
    <svg className={cx("rays")} viewBox="-100 0 200 120" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {lines.map(([x, y], i) => (
        <line key={i} x1="0" y1="0" x2={x} y2={y} />
      ))}
    </svg>
  );
}

// Ngôi sao lấp lánh 4 cánh: [trái %, trên %, cỡ px, trễ giây]
const SPARKS = [
  [12, 12, 16, 0],
  [86, 22, 12, 1.1],
  [30, 70, 10, 2.2],
  [92, 76, 18, 0.6],
  [6, 46, 11, 1.7],
];

function Sparks() {
  return SPARKS.map(([l, t, s, d], i) => (
    <svg
      key={i}
      className={cx("spark")}
      viewBox="0 0 24 24"
      style={{ left: `${l}%`, top: `${t}%`, "--s": `${s}px`, "--d": `${d}s` }}
      aria-hidden="true"
    >
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  ));
}

// Sóng viền của dải màu
function Wave({ pos }) {
  return (
    <svg className={cx("wave", pos)} viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 48V26C160 2 320 50 520 26S900 2 1100 26S1340 46 1440 22V48Z" />
    </svg>
  );
}

function Postmark() {
  return (
    <svg className={cx("postmark")} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="52" />
      <circle cx="60" cy="60" r="42" />
      <text x="60" y="55" textAnchor="middle">WITH LOVE</text>
      <text x="60" y="72" textAnchor="middle">20 · 12 · 2026</text>
      <path d="M26 88C40 80 50 96 62 88S84 80 94 88" fill="none" />
    </svg>
  );
}

export default function SectionFrame({
  title,
  eyebrow,
  no,
  variant = "frame",
  tone = "sage",
  mark,
  flip = false,
  children,
}) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true); // chỉ chạy một lần, cuộn lên không phải chờ lại
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const isFrame = variant === "frame";
  const wide = variant === "open" || variant === "band";

  // Lưu ý: không đặt transform lên khung ngoài, để hộp quà mừng cưới vẫn phủ đúng màn hình
  return (
    <section
      ref={ref}
      className={cx("sec", variant, variant === "band" && tone, flip && "flip", on && "on")}
      data-rv="frame"
    >
      {isFrame && (
        <>
          <i className={cx("line", "top")} />
          <i className={cx("line", "bottom")} />
          <i className={cx("line", "left")} />
          <i className={cx("line", "right")} />
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />
        </>
      )}

      {variant === "band" && <Wave pos="t" />}
      {variant === "band" && <Wave pos="b" />}
      {variant === "stamp" && <i className={cx("dash")} />}
      {variant === "stamp" && <Postmark />}

      {!isFrame && (
        <div className={cx("deco")} aria-hidden="true">
          {mark && <span className={cx("mark")}>{mark}</span>}
          {(variant === "arch" || (variant === "band" && tone === "champagne")) && <Rays />}
          {wide && <Sprig cls="sA" />}
          {wide && <Sprig cls="sB" />}
          <Sparks />
        </div>
      )}

      <div className={cx("head")}>
        {isFrame ? (
          <svg className={cx("crest")} viewBox="0 0 200 44" aria-hidden="true">
            <path pathLength="1" d="M100 34 C80 20 84 6 93 8 C98 9 100 15 100 17 C100 15 102 9 107 8 C116 6 120 20 100 34 Z" />
            <path pathLength="1" d="M80 24 C60 40 44 8 24 22 C14 29 4 24 8 18 C12 13 18 18 14 21" />
            <path pathLength="1" d="M120 24 C140 40 156 8 176 22 C186 29 196 24 192 18 C188 13 182 18 186 21" />
          </svg>
        ) : (
          <>
            <i className={cx("thread")}>
              <b />
            </i>
            {no && <span className={cx("no")}>{no}</span>}
          </>
        )}
        {eyebrow && (
          <span className={cx("eyebrow")}>
            {!isFrame && <em />}
            {eyebrow}
            {!isFrame && <em />}
          </span>
        )}
        {title && (
          <span className={cx("title")}>
            {title.split(" ").map((word, i) => (
              <span key={i} className={cx("word")} style={{ animationDelay: `${0.35 + i * 0.16}s` }}>
                {word}
              </span>
            ))}
          </span>
        )}
      </div>

      <div className={cx("body")}>{children}</div>

      {isFrame ? (
        <div className={cx("seal")} aria-hidden="true">✦ ❦ ✦</div>
      ) : (
        <div className={cx("end")} aria-hidden="true">
          <i />
          <b />
          <i />
        </div>
      )}
    </section>
  );
}
