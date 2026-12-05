"use client";
import { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import styles from "./sectionframe.module.scss";

const cx = classNames.bind(styles);

// Góc hoa văn: các nét tự "vẽ" ra khi khung xuất hiện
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

// Khung nghệ thuật bao quanh một mục của thiệp
export default function SectionFrame({ title, eyebrow, children }) {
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

  // Lưu ý: không đặt transform lên khung ngoài, để hộp quà mừng cưới vẫn phủ đúng màn hình
  return (
    <section ref={ref} className={cx("frame", on && "on")} data-rv="frame">
      <i className={cx("line", "top")} />
      <i className={cx("line", "bottom")} />
      <i className={cx("line", "left")} />
      <i className={cx("line", "right")} />
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />

      <div className={cx("head")}>
        <svg className={cx("crest")} viewBox="0 0 200 44" aria-hidden="true">
          <path pathLength="1" d="M100 34 C80 20 84 6 93 8 C98 9 100 15 100 17 C100 15 102 9 107 8 C116 6 120 20 100 34 Z" />
          <path pathLength="1" d="M80 24 C60 40 44 8 24 22 C14 29 4 24 8 18 C12 13 18 18 14 21" />
          <path pathLength="1" d="M120 24 C140 40 156 8 176 22 C186 29 196 24 192 18 C188 13 182 18 186 21" />
        </svg>
        {eyebrow && <span className={cx("eyebrow")}>{eyebrow}</span>}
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
      <div className={cx("seal")} aria-hidden="true">✦ ❦ ✦</div>
    </section>
  );
}
