"use client";
import { useEffect, useRef, useState } from "react";

// =====================================================================
//  TỰ CUỘN ĐẾN CUỐI TRANG (có thể tự lăn chuột bất cứ lúc nào)
//  • Sau khi mở thiệp, trang tự cuộn nhẹ xuống cuối.
//  • Bạn lăn chuột / vuốt / bấm phím / bấm vào ô nhập → tự cuộn dừng ngay, nhường cho bạn.
//  • Nút nhỏ góc phải dưới để bật / tắt tự cuộn, và "Về đầu trang" khi đã tới cuối.
// =====================================================================
const AUTO_START = true; // true: tự cuộn ngay sau khi mở thiệp. false: chỉ cuộn khi bấm nút
const START_DELAY = 2200; // chờ bao nhiêu mili giây sau khi mở thiệp rồi mới bắt đầu
const SPEED = 60; // tốc độ cuộn, đơn vị pixel mỗi giây (tăng số này để cuộn nhanh hơn)

export default function AutoScroll({ active }) {
  const [playing, setPlaying] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const raf = useRef(0), pos = useRef(0), set = useRef(0), last = useRef(0), max = useRef(0), began = useRef(false), delay = useRef(0), running = useRef(false);

  const stop = () => {
    clearTimeout(delay.current);
    cancelAnimationFrame(raf.current);
    if (!running.current) return; // đã dừng thì không làm gì thêm, tránh khựng khi lăn chuột
    running.current = false;
    setPlaying(false);
  };
  // Chỉ đo chiều cao trang khi nó thay đổi, không đo ở mỗi khung hình
  const measure = () => (max.current = document.documentElement.scrollHeight - window.innerHeight);
  const loop = (ts) => {
    if (!running.current) return;
    if (!last.current) last.current = ts;
    const dt = Math.min(64, ts - last.current); last.current = ts;
    if (Math.abs(window.scrollY - set.current) > 6) { stop(); return; } // bạn tự cuộn → nhường quyền
    pos.current = Math.min(max.current, pos.current + (SPEED * dt) / 1000);
    const y = Math.round(pos.current);
    if (y !== set.current) { set.current = y; window.scrollTo({ top: y, behavior: "instant" }); }
    if (pos.current >= max.current - 1) { stop(); return; }
    raf.current = requestAnimationFrame(loop);
  };
  const start = () => {
    cancelAnimationFrame(raf.current);
    measure();
    pos.current = window.scrollY; set.current = window.scrollY; last.current = 0;
    running.current = true; setPlaying(true);
    raf.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    if (!active) return;
    const user = (e) => { if (e.target && e.target.closest && e.target.closest("[data-autoscroll-btn]")) return; stop(); };
    const onScroll = () => setAtEnd(window.scrollY >= max.current - 40);
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    window.addEventListener("resize", measure);
    ["wheel", "touchstart", "keydown", "pointerdown", "focusin"].forEach((n) => window.addEventListener(n, user, { passive: true }));
    window.addEventListener("scroll", onScroll, { passive: true });
    if (AUTO_START && !began.current) { began.current = true; delay.current = setTimeout(start, START_DELAY); }
    return () => {
      ["wheel", "touchstart", "keydown", "pointerdown", "focusin"].forEach((n) => window.removeEventListener(n, user));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      sizes.disconnect();
      running.current = false;
      cancelAnimationFrame(raf.current); clearTimeout(delay.current);
    };
  }, [active]);

  if (!active) return null;
  const onClick = () => (atEnd ? window.scrollTo({ top: 0, behavior: "smooth" }) : playing ? stop() : start());
  return (
    <button
      data-autoscroll-btn
      onClick={onClick}
      style={{ position: "fixed", right: 14, bottom: 16, zIndex: 45, padding: "9px 16px", borderRadius: 22, border: "1px solid #d9b96c", background: "rgba(255,250,240,.92)", color: "#7a5a43", fontSize: "1.3rem", letterSpacing: ".08em", boxShadow: "0 6px 16px rgba(90,60,30,.2)", cursor: "pointer", fontFamily: "inherit" }}
    >
      {atEnd ? "↑ Về đầu trang" : playing ? "❚❚ Dừng cuộn" : "▼ Tự cuộn"}
    </button>
  );
}