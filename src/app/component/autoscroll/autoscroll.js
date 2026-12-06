"use client";
import { useEffect, useRef, useState } from "react";

// =====================================================================
//  TỰ CUỘN ĐẾN CUỐI TRANG (nhường quyền ngay khi bạn lăn chuột / vuốt)
//  Chỉnh: AUTO_START, START_DELAY, SPEED.
// =====================================================================
const AUTO_START = true; // true: tự cuộn sau khi mở thiệp
const START_DELAY = 2200; // chờ (mili giây) sau khi mở thiệp
const SPEED = 95; // pixel mỗi giây (trước là 60)

export default function AutoScroll({ active }) {
  const [playing, setPlaying] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const raf = useRef(0), pos = useRef(0), last = useRef(0), began = useRef(false), delay = useRef(0), max = useRef(1);

  const stop = () => { cancelAnimationFrame(raf.current); clearTimeout(delay.current); setPlaying(false); };
  const loop = (ts) => {
    if (!last.current) last.current = ts;
    const dt = Math.min(48, ts - last.current); last.current = ts;
    if (Math.abs(window.scrollY - Math.round(pos.current)) > 3) { stop(); return; } // bạn tự cuộn → nhường quyền ngay
    pos.current = Math.min(max.current, pos.current + (SPEED * dt) / 1000);
    window.scrollTo(0, Math.round(pos.current));
    if (pos.current >= max.current - 1) { stop(); return; }
    raf.current = requestAnimationFrame(loop);
  };
  const start = () => { pos.current = window.scrollY; last.current = 0; setPlaying(true); raf.current = requestAnimationFrame(loop); };

  useEffect(() => {
    if (!active) return;
    document.documentElement.style.scrollBehavior = "auto"; // cuộn mượt của trình duyệt xung đột với tự cuộn → tắt
    // Chiều cao trang lấy từ bộ theo dõi kích thước, không đọc mỗi lần cuộn (tránh giật)
    const ro = new ResizeObserver(() => { max.current = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); });
    ro.observe(document.body);
    const user = (e) => { if (e.target && e.target.closest && e.target.closest("[data-autoscroll-btn]")) return; stop(); };
    const onScroll = () => { const end = window.scrollY >= max.current - 40; setAtEnd((v) => (v === end ? v : end)); };
    const evs = ["wheel", "touchstart", "keydown", "pointerdown", "focusin"];
    evs.forEach((n) => window.addEventListener(n, user, { passive: true, capture: true }));
    window.addEventListener("scroll", onScroll, { passive: true });
    if (AUTO_START && !began.current) { began.current = true; delay.current = setTimeout(start, START_DELAY); }
    return () => {
      evs.forEach((n) => window.removeEventListener(n, user, { capture: true }));
      window.removeEventListener("scroll", onScroll); ro.disconnect();
      cancelAnimationFrame(raf.current); clearTimeout(delay.current);
    };
  }, [active]);

  if (!active) return null;
  const onClick = () => (atEnd ? window.scrollTo({ top: 0, behavior: "smooth" }) : playing ? stop() : start());
  return (
    <button
      data-autoscroll-btn
      onClick={onClick}
      style={{ position: "fixed", right: 14, bottom: 16, zIndex: 45, padding: "9px 16px", borderRadius: 22, border: "1px solid #c9a24d", background: "rgba(255,250,242,.96)", color: "#7a5a43", fontSize: "1.3rem", letterSpacing: ".08em", boxShadow: "0 4px 12px rgba(90,60,30,.18)", cursor: "pointer", fontFamily: "inherit" }}
    >
      {atEnd ? "↑ Về đầu trang" : playing ? "❚❚ Dừng cuộn" : "▼ Tự cuộn"}
    </button>
  );
}
