"use client";
import classNames from "classnames/bind";
import styles from "./magicsky.module.scss";

const cx = classNames.bind(styles);

// Số lượng vật thể bay. Giảm bớt nếu máy yếu.
const PETALS = 9, HEARTS = 5, SPARKS = 8, BUTTERFLIES = 2;

// Vị trí giả ngẫu nhiên cố định (giống nhau mỗi lần mở, không lệch khi dựng trên máy chủ)
const at = (i, k) => ((i * 61 + k * 37) % 100) / 100;
const list = (n) => Array.from({ length: n }, (_, i) => i);

export default function MagicSky() {
  return (
    <div className={cx("sky")} aria-hidden="true">
      {list(PETALS).map((i) => (
        <i key={`p${i}`} className={cx("petal")}
          style={{ left: `${(i / PETALS) * 100 + at(i, 1) * 8}%`, scale: `${0.6 + at(i, 2) * 0.7}`,
            animationDuration: `${11 + at(i, 3) * 9}s`, animationDelay: `-${at(i, 4) * 18}s` }} />
      ))}
      {list(HEARTS).map((i) => (
        <i key={`h${i}`} className={cx("heart")}
          style={{ left: `${8 + i * 21}%`, fontSize: `${12 + at(i, 5) * 12}px`,
            animationDuration: `${13 + at(i, 6) * 8}s`, animationDelay: `-${at(i, 7) * 18}s` }}>♥</i>
      ))}
      {list(SPARKS).map((i) => (
        <i key={`s${i}`} className={cx("spark")}
          style={{ left: `${at(i, 8) * 96}%`, top: `${at(i, 9) * 94}%`, animationDelay: `-${i * 0.6}s` }}>✦</i>
      ))}
      {list(BUTTERFLIES).map((i) => (
        <div key={`b${i}`} className={cx("butterfly", `b${i}`)}>
          <svg viewBox="-30 -22 60 44">
            <g className={cx("wings")}>
              <path d="M0 0 C6 -24 30 -22 27 -4 C25 3 10 3 0 0 C14 4 22 16 12 20 C5 22 1 10 0 0Z" />
              <path d="M0 0 C-6 -24 -30 -22 -27 -4 C-25 3 -10 3 0 0 C-14 4 -22 16 -12 20 C-5 22 -1 10 0 0Z" />
            </g>
            <line x1="0" y1="-9" x2="0" y2="13" />
          </svg>
        </div>
      ))}
    </div>
  );
}
