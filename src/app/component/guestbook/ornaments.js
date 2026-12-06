"use client";

import { motion } from "framer-motion";
import classNames from "classnames/bind";
import styles from "./ornaments.module.scss";
import { introSection } from "@/app/configs/ui";

const cx = classNames.bind(styles);

// Nét vẽ tự "viết" ra khi cuộn tới
export function Draw({ d, delay = 0, duration = 1.3, ...rest }) {
  return (
    <motion.path
      d={d}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration, delay, ease: "easeInOut" }}
      {...rest}
    />
  );
}

// Đường hoa văn ngăn cách, giữa có trái tim
export function Flourish({ small = false }) {
  const half = "M6 14 H72 C84 14 88 5 98 5 C106 5 108 12 102 13 C97 14 96 9 100 8";
  const half2 = "M40 14 C48 21 58 22 66 18";
  return (
    <svg
      className={cx("flourish", small && "small")}
      viewBox="0 0 260 28"
      aria-hidden="true"
    >
      <g>
        <Draw d={half} />
        <Draw d={half2} delay={0.3} />
      </g>
      <g transform="translate(260 0) scale(-1 1)">
        <Draw d={half} />
        <Draw d={half2} delay={0.3} />
      </g>
      <motion.path
        className={cx("heart")}
        d="M130 21 C120 14 121 6 126.5 6 C128.7 6 130 8 130 9.5 C130 8 131.3 6 133.5 6 C139 6 140 14 130 21Z"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.9, type: "spring", stiffness: 180 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </svg>
  );
}

// Góc khung hoa văn (đặt trong khối position: relative)
export function Corner({ pos }) {
  return (
    <svg className={cx("corner", pos)} viewBox="0 0 80 80" aria-hidden="true">
      <Draw d="M4 76 V28 C4 14 14 4 28 4 H76" duration={1.2} />
      <Draw d="M13 62 V34 C13 22 22 13 34 13 H62" delay={0.2} duration={1.2} />
      <Draw d="M22 22 C31 22 37 29 31 34 C27 37 22 33 25 29" delay={0.5} duration={1} />
      <Draw d="M40 8 q8 6 14 -1 q-8 -6 -14 1 M8 40 q6 8 -1 14 q-6 -8 1 -14" delay={0.8} duration={0.9} />
    </svg>
  );
}

// Dấu sáp niêm thư có chữ cái đầu của cô dâu chú rể
export function WaxSeal() {
  const N = 38;
  const pts = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    const r = 50 + Math.sin(i * 2.3) * 1.6 + (i % 2 ? -2.2 : 2.2);
    return [60 + Math.cos(a) * r, 60 + Math.sin(a) * r];
  });
  const d =
    "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L") + "Z";
  const g = introSection.groomFirstLetter || "D";
  const b = introSection.brideFirstLetter || "H";
  const font = "'Great Vibes', 'Cormorant Garamond', cursive";

  return (
    <svg className={cx("seal")} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="waxBody" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#a8606a" />
          <stop offset="55%" stopColor="#7a3a44" />
          <stop offset="100%" stopColor="#4e222b" />
        </radialGradient>
      </defs>
      <path d={d} fill="url(#waxBody)" strokeLinejoin="round" stroke="#5a2830" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="37" fill="none" stroke="rgba(246,226,196,.5)" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="1" strokeDasharray="1.5 3" />
      <ellipse cx="42" cy="30" rx="20" ry="9" fill="rgba(255,255,255,.16)" transform="rotate(-25 42 30)" />
      <g fontFamily={font} fontSize="36" textAnchor="middle">
        <text x="43" y="73.5" fill="rgba(35,8,14,.55)">{g}</text>
        <text x="77" y="73.5" fill="rgba(35,8,14,.55)">{b}</text>
        <text x="42" y="72" fill="#f6e2c4">{g}</text>
        <text x="76" y="72" fill="#f6e2c4">{b}</text>
      </g>
      <path
        d="M60 66 C54 62 54.6 57 58 57 C59.3 57 60 58.2 60 59 C60 58.2 60.7 57 62 57 C65.4 57 66 62 60 66Z"
        fill="#e8c98f"
      />
    </svg>
  );
}
