"use client";
import classNames from "classnames/bind";
import styles from "./doors.module.scss";
const cx = classNames.bind(styles);

// stage: closed -> card (cửa đang mở) -> done (home.js gỡ component)
export default function Doors({ stage, onSeal }) {
  return (
    <div className={cx("root", `s-${stage}`)}>
      <div className={cx("leaf", "l")} onClick={onSeal} />
      <div className={cx("leaf", "r")} onClick={onSeal} />
      <p className={cx("hint")} onClick={onSeal}>Chạm vào dấu niêm để mở</p>
    </div>
  );
}
