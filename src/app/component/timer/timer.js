import classNames from "classnames/bind";
import styles from "./timer.module.scss";
import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { timerSection } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// Đồng hồ kim chạy theo giờ thật
function Clock({ now }) {
  const s = now.getSeconds() * 6;
  const m = now.getMinutes() * 6 + now.getSeconds() / 10;
  const h = (now.getHours() % 12) * 30 + now.getMinutes() / 2;
  return (
    <svg className={cx("clock")} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="tmGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9803a" />
          <stop offset="0.5" stopColor="#f3dfa2" />
          <stop offset="1" stopColor="#c9a24d" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#fffaf0" stroke="url(#tmGold)" strokeWidth="3" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="url(#tmGold)" strokeWidth="0.8" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="60"
          y1={i % 3 === 0 ? 9 : 12}
          x2="60"
          y2={i % 3 === 0 ? 18 : 16}
          stroke="#a9803a"
          strokeWidth={i % 3 === 0 ? 2 : 1}
          transform={`rotate(${i * 30} 60 60)`}
        />
      ))}
      <text x="60" y="82" textAnchor="middle" fontSize="12" fill="#d98a9b">♥</text>
      <line x1="60" y1="64" x2="60" y2="36" stroke="#5b4334" strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${h} 60 60)`} />
      <line x1="60" y1="66" x2="60" y2="24" stroke="#5b4334" strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${m} 60 60)`} />
      <line x1="60" y1="70" x2="60" y2="20" stroke="#c9788a" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${s} 60 60)`} />
      <circle cx="60" cy="60" r="3.6" fill="#c9a24d" />
    </svg>
  );
}

// Đồng hồ cát: cát rơi rồi tự lật lại
function Hourglass() {
  return (
    <svg className={cx("glass")} viewBox="0 0 80 120" aria-hidden="true">
      <defs>
        <linearGradient id="tmGold2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9803a" />
          <stop offset="0.5" stopColor="#f3dfa2" />
          <stop offset="1" stopColor="#c9a24d" />
        </linearGradient>
        <clipPath id="tmTop">
          <path d="M16 12 H64 C64 40 46 50 46 60 H34 C34 50 16 40 16 12 Z" />
        </clipPath>
        <clipPath id="tmBot">
          <path d="M34 60 H46 C46 70 64 80 64 108 H16 C16 80 34 70 34 60 Z" />
        </clipPath>
      </defs>
      <path d="M16 12 H64 C64 40 46 50 46 60 C46 70 64 80 64 108 H16 C16 80 34 70 34 60 C34 50 16 40 16 12 Z" fill="rgba(255,250,240,.65)" stroke="url(#tmGold2)" strokeWidth="2" />
      <g clipPath="url(#tmTop)">
        <rect className={cx("sandTop")} x="14" y="14" width="52" height="46" fill="#e2b866" />
      </g>
      <g clipPath="url(#tmBot)">
        <rect className={cx("sandBot")} x="14" y="62" width="52" height="46" fill="#e2b866" />
      </g>
      <line className={cx("stream")} x1="40" y1="58" x2="40" y2="104" stroke="#e2b866" strokeWidth="1.6" strokeDasharray="2 3" />
      <rect x="9" y="3" width="62" height="9" rx="3" fill="url(#tmGold2)" />
      <rect x="9" y="108" width="62" height="9" rx="3" fill="url(#tmGold2)" />
    </svg>
  );
}

function Timer() {
  // Mỗi giây tăng 1 nhịp, mọi thứ (đồng hồ kim, đếm ngược) tính từ đây
  const t0 = useRef(Date.now());
  const [tick, setTick] = useState(0);
  useEffect(() => {
    t0.current = Date.now();
    const id = setInterval(() => setTick((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const now = new Date(t0.current + tick * 1000);

  // Mốc đếm ngược: thêm hour, minute vào timerSection.weddingTime trong ui.js nếu muốn đếm tới đúng giờ tiệc
  const w = timerSection.weddingTime;
  const target = new Date(w.year, w.month - 1, w.day, w.hour || 0, w.minute || 0, 0).getTime();
  const diff = Math.max(0, Math.floor((target - now.getTime()) / 1000));
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  const isWeddingDay =
    now.getFullYear() === w.year && now.getMonth() === w.month - 1 && now.getDate() === w.day;

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const style = {
    transform: isInView ? "none" : "scale(0)",
    transition: "all 1.5s cubic-bezier(0.17, 0.55, 0.55, 1)",
  };

  const items = [
    [days, "Days"],
    [hours, "Hours"],
    [minutes, "Minutes"],
    [seconds, "Seconds"],
  ];

  return (
    <div className={cx("wrapper")} ref={ref}>
      <div className={cx("box")} style={style}>
        <div className={cx("floaties")} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ left: `${6 + i * 12}%`, animationDelay: `${i * 0.8}s`, fontSize: `${13 + (i % 3) * 5}px` }}>♥</i>
          ))}
        </div>
        <div className={cx("text-box")}>
          <div className={cx("head")}>
            <Clock now={now} />
            <div className={cx("titles")}>
              <h3 className={cx("title")}>COUNTING DOWN</h3>
              <h3 className={cx("title")}>TO THE BIG DAY</h3>
            </div>
            <Hourglass />
          </div>
        </div>
        <div className={cx("time-box")}>
          {isWeddingDay && <p className={cx("today")}>Hôm nay là ngày vui của chúng tôi ♥</p>}
          <div className={cx("countdown")}>
            {items.map(([n, label]) => (
              <div className={cx("countdown-box")} key={label}>
                <span className={cx("num")} key={n}>{n}</span>
                <span className={cx("legend")}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timer;
