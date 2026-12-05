"use client";
import { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import styles from "./wishwall.module.scss";
import { WISH_API_LINK } from "@/app/configs/ui";

const cx = classNames.bind(styles);
const MAX = 40; // số lời chúc mới nhất được hiển thị
const SECONDS_PER_CARD = 6; // tăng số này để chạy chậm hơn

const time = (w) => (typeof w.createdAt === "number" ? w.createdAt : Date.parse(w.createdAt) || 0);

export default function WishWall() {
  const [wishes, setWishes] = useState([]);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!WISH_API_LINK) return;
    fetch(WISH_API_LINK)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const list = data.filter((w) => w?.wish?.trim()).sort((a, b) => time(b) - time(a));
        setWishes((added) => [...added, ...list].slice(0, MAX));
      })
      .catch((e) => console.error("Không tải được lời chúc:", e));

    const add = (e) => setWishes((list) => [e.detail, ...list].slice(0, MAX));
    window.addEventListener("wish-sent", add);
    return () => window.removeEventListener("wish-sent", add);
  }, []);

  // Chỉ chạy khi đang nhìn thấy, đỡ tốn máy
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const loop = wishes.length > 3;
  const card = (w, i, copy) => (
    <article className={cx("card")} key={`${copy}-${i}`} aria-hidden={copy ? true : undefined}>
      <div className={cx("quote")}>“</div>
      <div className={cx("text")}>{w.wish}</div>
      <div className={cx("name")}>{w.name || "Khách mời"}</div>
    </article>
  );

  return (
    <section className={cx("wall")} ref={ref} data-rv-skip>
      <div className={cx("script")}>Lời chúc</div>
      <div className={cx("heading")}>Thương gửi đến hai bạn</div>
      {wishes.length === 0 ? (
        <div className={cx("empty")}>Hãy là người đầu tiên gửi lời chúc đến chúng mình ♥</div>
      ) : (
        <div className={cx("viewport")}>
          <div
            className={cx("track", loop ? "run" : "still", !visible && "paused")}
            style={loop ? { animationDuration: `${wishes.length * SECONDS_PER_CARD}s` } : undefined}
          >
            {wishes.map((w, i) => card(w, i, 0))}
            {loop && wishes.map((w, i) => card(w, i, 1))}
          </div>
        </div>
      )}
    </section>
  );
}