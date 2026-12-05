"use client";
import { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import styles from "./footer.module.scss";
import { couple, finalSection } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// Muốn đổi ảnh: sửa finalSection.cover trong src/app/configs/ui.js
const { photo, position, zoom } = finalSection.cover;

// Nhánh lá trang trí vẽ bằng nét
function Sprig({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 50" aria-hidden="true">
      <path pathLength="1" d="M2 40 Q45 38 94 10" />
      {[[20, 38], [38, 33], [56, 27], [74, 20]].map(([x, y]) => (
        <g key={x}>
          <path pathLength="1" d={`M${x} ${y} q0 -16 15 -20 q1 15 -15 20`} />
          <path pathLength="1" d={`M${x} ${y} q9 12 23 6 q-9 -11 -23 -6`} />
        </g>
      ))}
    </svg>
  );
}

function Footer() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.12 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <footer ref={ref} className={cx("wrapper", on && "on")} data-rv-skip>
      <div className={cx("frame")}>
        <Sprig className={cx("sprig", "topLeft")} />
        <Sprig className={cx("sprig", "topRight")} />
        <div className={cx("photo")}>
          <img
            src={photo}
            alt={`${couple.groom} và ${couple.bride}`}
            style={{ objectPosition: position, transformOrigin: position, scale: String(zoom) }}
          />
          <div className={cx("thanks")}>
            <span>Thank</span>
            <span>you!</span>
          </div>
        </div>
      </div>
      <div className={cx("message")}>
        <Sprig className={cx("sprig", "left")} />
        <p>
          Sự hiện diện của Quý Khách
          <br />
          Là niềm vinh hạnh cho gia đình chúng tôi.
          <br />
          Chân thành cảm ơn!
        </p>
        <Sprig className={cx("sprig", "right")} />
      </div>
      <div className={cx("names")}>
        {couple.groom} &amp; {couple.bride}
      </div>
    </footer>
  );
}

export default Footer;
