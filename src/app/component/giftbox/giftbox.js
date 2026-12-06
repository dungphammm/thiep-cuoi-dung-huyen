"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import classNames from "classnames/bind";

import styles from "./giftbox.module.scss";
import { Corner, Flourish } from "../guestbook/ornaments";

const cx = classNames.bind(styles);

const HEART = "M0 7 C-9 0 -8 -8 -3 -8 C-1 -8 0 -6 0 -5 C0 -6 1 -8 3 -8 C8 -8 9 0 0 7Z";
const STAR =
  "M0 -9 C1 -3 3 -1 9 0 C3 1 1 3 0 9 C-1 3 -3 1 -9 0 C-3 -1 -1 -3 0 -9Z";

// [x, y, cỡ, trễ giây]
const SPARKS = [
  [34, 78, 1.1, 0],
  [226, 62, 0.9, 0.9],
  [212, 150, 0.7, 1.7],
  [46, 168, 0.65, 2.3],
  [188, 28, 0.6, 1.3],
  [74, 34, 0.55, 2.8],
];

// [lệch ngang, trễ giây, cỡ]
const RISING = [
  [-34, 0, 1],
  [-14, 0.25, 0.8],
  [8, 0.1, 1.15],
  [26, 0.4, 0.85],
  [42, 0.18, 0.7],
];

function GiftSvg() {
  return (
    <svg className={cx("svg")} viewBox="0 0 260 250" aria-hidden="true">
      <defs>
        <linearGradient id="gbWine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#92595f" />
          <stop offset="1" stopColor="#5c3239" />
        </linearGradient>
        <linearGradient id="gbWineLid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a96c73" />
          <stop offset="1" stopColor="#75434b" />
        </linearGradient>
        <linearGradient id="gbGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e4b8" />
          <stop offset="0.5" stopColor="#cfab6a" />
          <stop offset="1" stopColor="#a8823f" />
        </linearGradient>
        <radialGradient id="gbGlow" cx="50%" cy="52%" r="50%">
          <stop offset="0" stopColor="#f3e2bd" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#ecd9b5" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ecd9b5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gbBeam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff1cc" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff1cc" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle className={cx("glow")} cx="130" cy="136" r="118" fill="url(#gbGlow)" />
      <ellipse cx="130" cy="230" rx="76" ry="9" fill="rgba(73,56,47,.17)" />

      {SPARKS.map(([x, y, s, d], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path className={cx("spark")} d={STAR} fill="#cfab6a" style={{ "--d": `${d}s` }} />
        </g>
      ))}

      <g className={cx("float")}>
        {/* thân hộp */}
        <rect x="58" y="124" width="144" height="104" rx="5" fill="url(#gbWine)" />
        <path d="M130 124 H197 a5 5 0 0 1 5 5 V223 a5 5 0 0 1 -5 5 H130Z" fill="rgba(0,0,0,.09)" />
        <rect x="65" y="131" width="130" height="90" rx="3" fill="none" stroke="#dfcfb5" strokeOpacity=".32" strokeWidth=".8" />
        <g fill="url(#gbGold)" opacity=".9">
          <path transform="translate(92 178) scale(.9)" d={HEART} />
          <path transform="translate(168 178) scale(.9)" d={HEART} />
          <circle cx="92" cy="198" r="1.6" />
          <circle cx="168" cy="198" r="1.6" />
          <circle cx="92" cy="158" r="1.6" />
          <circle cx="168" cy="158" r="1.6" />
        </g>
        <rect x="119" y="124" width="22" height="104" fill="url(#gbGold)" />
        <path d="M119 124 V228 M141 124 V228" stroke="rgba(120,86,40,.35)" strokeWidth=".7" />

        {/* ánh sáng khi mở */}
        <polygon className={cx("beam")} points="64,126 196,126 232,6 28,6" fill="url(#gbBeam)" />
        {RISING.map(([x, d, s], i) => (
          <g key={i} transform={`translate(${130 + x} 118) scale(${s})`}>
            <path className={cx("rise")} d={HEART} fill="#e6a4ab" style={{ "--d": `${d}s` }} />
          </g>
        ))}

        {/* nắp hộp + nơ */}
        <g className={cx("lid")}>
          <rect x="48" y="92" width="164" height="38" rx="5" fill="url(#gbWineLid)" />
          <path d="M130 92 H207 a5 5 0 0 1 5 5 V125 a5 5 0 0 1 -5 5 H130Z" fill="rgba(0,0,0,.09)" />
          <path d="M54 96.5 H206" stroke="rgba(255,255,255,.25)" strokeWidth="1" />
          <rect x="49" y="126" width="162" height="3" fill="rgba(0,0,0,.2)" />
          <rect x="119" y="92" width="22" height="38" fill="url(#gbGold)" />
          <path d="M119 92 V130 M141 92 V130" stroke="rgba(120,86,40,.35)" strokeWidth=".7" />

          <g className={cx("bow")}>
            <path d="M126 98 L113 133 L122 127.5 L127 136 L134 100Z" fill="#b38b42" />
            <path d="M134 98 L147 133 L138 127.5 L133 136 L126 100Z" fill="#c9a45c" />
            <path d="M130 93 C110 60 74 54 72 76 C70 96 106 99 130 93Z" fill="url(#gbGold)" />
            <path d="M130 93 C150 60 186 54 188 76 C190 96 154 99 130 93Z" fill="url(#gbGold)" />
            <path d="M124 91 C110 72 88 67 85 77 C83 86 106 90 124 91" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.1" />
            <path d="M136 91 C150 72 172 67 175 77 C177 86 154 90 136 91" fill="none" stroke="rgba(120,86,40,.4)" strokeWidth="1.1" />
            <path d="M130 93 C112 70 88 66 84 77" fill="none" stroke="rgba(120,86,40,.35)" strokeWidth=".8" />
            <ellipse cx="130" cy="94" rx="12" ry="10" fill="url(#gbGold)" stroke="rgba(120,86,40,.45)" strokeWidth=".8" />
            <ellipse cx="127" cy="91" rx="4" ry="3" fill="rgba(255,255,255,.55)" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function GiftBox({ onOpen }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    timer.current = setTimeout(() => {
      onOpen();
      setOpen(false);
    }, 950);
  };

  return (
    <motion.section
      className={cx("giftCard")}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />

      <button
        type="button"
        className={cx("boxBtn", { open })}
        onClick={handleOpen}
        aria-label="Gửi quà mừng cưới"
      >
        <GiftSvg />
      </button>

      <h2 className={cx("giftTitle")}>Quà mừng cưới</h2>

      <Flourish small />

      <p className={cx("giftDescription")}>
        Sự hiện diện của bạn đã là món quà quý giá.
      </p>

      <button type="button" className={cx("giftButton")} onClick={handleOpen}>
        GỬI QUÀ MỪNG CƯỚI
      </button>
    </motion.section>
  );
}
