"use client";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import classNames from "classnames/bind";
import styles from "./doors.module.scss";
import { couple, introSection } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// =====================================================================
//  HỘP THƯ "LOVE POST" — kéo lá thư để mở thiệp (thay cho cánh cửa)
//  Dùng y như component Doors cũ: <Doors stage={stage} onSeal={openDoors} />
//  stage: closed (chờ kéo) → card (thư ra, cảnh trượt lên) → done (home.js gỡ component)
//  Tên khách lấy từ link (?name=...). Không có thì hiện "Quý khách".
//  Ảnh trên lá thư = ảnh bìa (introSection.coverPhone trong ui.js).
// =====================================================================

// Khu vườn mờ phía sau: tạo sẵn cố định, không dùng ảnh
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const PAL = ["#4f6a3a", "#5d7a43", "#6b8a4a", "#86a05a", "#9db26a", "#c9d27f", "#d8dc95", "#eef0d8"];
const BLOBS = (() => {
  const r = rnd(7);
  return Array.from({ length: 54 }, () => ({ x: r() * 600, y: r() * 700, r: 24 + r() * 62, c: PAL[(r() * PAL.length) | 0], o: 0.5 + r() * 0.45 }));
})();
const LEAVES = [[18, 22, 1.5, 20], [70, 6, 1.7, 55], [120, 40, 1.4, 35], [8, 90, 1.5, 80], [60, 70, 1.3, 50], [150, 8, 1.2, 15], [30, 140, 1.2, 95], [100, 100, 1.1, 40]];

function Garden() {
  return (
    <svg className={cx("garden")} viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id="mbBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11" /></filter>
        <filter id="mbSoft"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>
      <rect width="600" height="700" fill="#7f9862" />
      <g filter="url(#mbBlur)">
        {BLOBS.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={b.o} />)}
        <ellipse cx="300" cy="660" rx="380" ry="100" fill="#bdb6a2" opacity=".9" />
      </g>
      <g filter="url(#mbSoft)">
        {LEAVES.map(([x, y, s, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
            <path d="M0 0 C14 -20 46 -22 66 0 C46 20 14 20 0 0Z" fill={i % 2 ? "#3c5527" : "#4a6a30"} />
            <path d="M2 0 L60 0" stroke="rgba(190,210,150,.5)" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Mailbox() {
  return (
    <svg className={cx("box")} viewBox="0 0 300 190" aria-hidden="true">
      <defs>
        <linearGradient id="mbBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#62754a" /><stop offset="1" stopColor="#47562f" /></linearGradient>
        <linearGradient id="mbFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b8d55" /><stop offset="1" stopColor="#5f7142" /></linearGradient>
        <filter id="mbShadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#2a3320" floodOpacity="0.4" /></filter>
      </defs>
      <path d="M6 190 V84 C6 30 62 2 150 2 C238 2 294 30 294 84 V190 Z" fill="url(#mbBody)" stroke="#3b4828" strokeWidth="1.5" filter="url(#mbShadow)" />
      <path d="M14 186 V86 C14 38 66 10 150 10 C234 10 286 38 286 86" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.2" />
      <text x="150" y="62" textAnchor="middle" fontSize="13" letterSpacing="6" fill="#dfe3c6" opacity=".8" fontFamily="'Playfair Display', Georgia, serif">LOVE POST</text>
      <rect x="264" y="30" width="4" height="64" fill="#3f4b2d" />
      <path d="M262 20 H292 V52 H262 Z" fill="#7a2e32" />
      <rect x="16" y="118" width="268" height="14" fill="#232d1a" />
      <rect x="9" y="90" width="282" height="30" rx="2" fill="url(#mbFlap)" stroke="#3b4828" strokeWidth="1" />
      <rect x="9" y="90" width="282" height="3" fill="rgba(255,255,255,.22)" />
    </svg>
  );
}

export default function Doors({ stage, onSeal }) {
  const root = useRef(null), letter = useRef(null);
  const st = useRef({ y0: 0, p: 0, drag: false, moved: 0, range: 300 });
  const q = useSearchParams().get("name");
  const guest = q && q !== "You" ? q : "Quý khách";

  const setP = (p) => { st.current.p = p; root.current && root.current.style.setProperty("--p", String(p)); };

  // Khi đã mở (từ kéo hoặc chạm): thư ra hết, cảnh trượt lên nhờ CSS
  useEffect(() => {
    if (stage === "card" && root.current) { root.current.classList.remove(cx("dragging")); setP(1); }
  }, [stage]);

  const down = (e) => {
    if (stage !== "closed") return;
    const s = st.current;
    s.drag = true; s.y0 = e.clientY; s.moved = 0;
    s.range = ((letter.current ? letter.current.offsetHeight / 1.45 : 300) * 1.13) * 0.8; // kéo ~80% quãng đường là đủ
    root.current.classList.add(cx("dragging"));
    e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const s = st.current; if (!s.drag) return;
    const dy = e.clientY - s.y0; s.moved = Math.max(s.moved, Math.abs(dy));
    setP(Math.max(0, Math.min(1, dy / s.range)));
  };
  const up = (e) => {
    const s = st.current; if (!s.drag) return;
    s.drag = false; root.current.classList.remove(cx("dragging"));
    const onLetter = e.target.closest && e.target.closest("[data-open]");
    if (s.p > 0.42 || (s.moved < 6 && onLetter)) onSeal(); else setP(0);
  };
  const cancel = () => { const s = st.current; s.drag = false; root.current.classList.remove(cx("dragging")); if (stage === "closed") setP(0); };

  return (
    <div ref={root} className={cx("root", `s-${stage}`)}>
      <div className={cx("scene")} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
        <Garden />
        <div className={cx("gate")}><i className={cx("plate")} /><i className={cx("knob")} /></div>
        <div className={cx("panel")}>
          <div className={cx("stack")}>
            <Mailbox />
            <div className={cx("clip")}>
              <div ref={letter} className={cx("letter")} data-open role="button" tabIndex={0} aria-label="Kéo để nhận thư"
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSeal(); } }}>
                <div className={cx("inner")}>
                  <div className={cx("mast")}>LOVE</div>
                  <div className={cx("rule")}><span>The Wedding Issue</span><span>Special Edition</span></div>
                  <img className={cx("pic")} src={introSection.coverPhone} alt="" draggable="false" />
                  <div className={cx("names")}>
                    <span>{couple.groom}</span>
                    <span><b>&amp;</b> {couple.bride}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={cx("copy")}>
              <p className={cx("l1")}>Một lá thư dành riêng cho</p>
              <p className={cx("l2")}>{guest}</p>
              <p className={cx("hint")} data-open>Kéo để nhận thư</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
