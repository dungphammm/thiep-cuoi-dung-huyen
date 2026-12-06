"use client";
import { motion } from "framer-motion";
import classNames from "classnames/bind";
import styles from "./gallery.module.scss";
import { photo } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// 4 kiểu xuất hiện, xoay vòng giữa các ảnh
const FX = [
  [{ opacity: 0, x: -80, rotate: -5 }, { opacity: 1, x: 0, rotate: 0 }],
  [{ opacity: 0, x: 80, rotate: 5 }, { opacity: 1, x: 0, rotate: 0 }],
  [{ opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1 }],
  [{ opacity: 0, y: 70, rotateX: 35 }, { opacity: 1, y: 0, rotateX: 0 }],
];

export default function Gallery({ rows = [], title }) {
  return (
    <div className={cx("wrap")}>
      {title && <h3 className={cx("title")}>{title}</h3>}
      {rows.map((row, ri) => (
        <div key={ri} className={cx("row", row.length === 1 && "single")}>
          {row.map((n, ci) => {
            const [from, to] = FX[(ri * 2 + ci) % FX.length];
            return (
              <motion.figure key={n} className={cx("ph")} initial={from} whileInView={to}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.1, ease: [0.17, 0.55, 0.55, 1], delay: ci * 0.2 }}>
                <img loading="lazy" decoding="async" src={photo(n)} alt="" />
              </motion.figure>
            );
          })}
        </div>
      ))}
    </div>
  );
}
