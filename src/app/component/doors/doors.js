"use client";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import classNames from "classnames/bind";
import styles from "./doors.module.scss";
import { couple, introSection } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// =====================================================================
//  MÀN MỞ THIỆP "LOVE POST"
//  Nền: public/images/door-clean.jpg (điện thoại), door-desktop-clean.jpg (máy tính)
//  = ảnh mẫu đã bỏ lá thư, để lá thư thật bên dưới kéo ra được.
//  Tên khách lấy từ link ?name=... (không có thì hiện "Quý khách")
// =====================================================================
// Chữ trên màn mở thiệp, muốn đổi chỉ sửa ở đây
const DATE = { weekday: "Chủ Nhật", day: "20", month: "Tháng 12 · 2026" };
const BOX_TITLE = "LOVE POST";
const INTRO = "Một lá thư dành riêng cho";
const HINT = "Kéo để nhận thư";
// Chữ cái đầu của tên (Dũng, Huyền) in trên con dấu sáp
const initial = (name) => name.trim().split(" ").pop().charAt(0);

function Flourish() {
  return (
    <svg className={cx("flourish")} viewBox="0 0 200 20" aria-hidden="true">
      <path d="M4 10 H70 C82 10 86 2 80 3 C74 4 78 14 90 12 M196 10 H130 C118 10 114 2 120 3 C126 4 122 14 110 12" />
      <path className={cx("heart")} d="M100 16 C92 11 91 5 95.500 4.500 C98 4.200 99.500 6 100 7.500 C100.500 6 102 4.200 104.500 4.500 C109 5 108 11 100 16Z" />
    </svg>
  );
}

// Lá cây rơi: [vị trí ngang %, cỡ, số giây một vòng, trễ]
const LEAVES = [[4, 1, 11, 2], [18, 0.7, 14, 7], [37, 0.55, 17, 12], [66, 0.65, 15, 4], [82, 0.9, 12, 9], [93, 0.6, 16, 1]];

export default function Doors({ stage, onSeal }) {
  const root = useRef(null), letter = useRef(null);
  const st = useRef({ y0: 0, p: 0, drag: false, moved: 0, range: 300, onOpen: false });
  const q = useSearchParams().get("name");
  const guest = q && q !== "You" ? q : "Quý khách";
  // Tên dài thì chữ nhỏ lại cho vừa mảng tường
  const fit = Math.min(1, Math.max(0.55, 13 / guest.length));

  const setP = (p) => { st.current.p = p; root.current?.style.setProperty("--p", String(p)); };
  const stopDrag = () => { st.current.drag = false; root.current?.classList.remove(cx("dragging")); };

  useEffect(() => {
    if (stage === "card") { stopDrag(); setP(1); }
  }, [stage]);

  const down = (e) => {
    if (stage !== "closed") return;
    const s = st.current;
    s.drag = true; s.y0 = e.clientY; s.moved = 0;
    s.onOpen = !!e.target.closest("[data-open]"); // phải ghi lại lúc chạm xuống
    s.range = Math.max(90, (letter.current?.offsetHeight || 300) * 0.55);
    root.current.classList.add(cx("dragging"));
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    const s = st.current; if (!s.drag) return;
    const dy = e.clientY - s.y0; s.moved = Math.max(s.moved, Math.abs(dy));
    setP(Math.max(0, Math.min(1, dy / s.range)));
  };
  const up = () => {
    const s = st.current; if (!s.drag) return;
    stopDrag();
    if (s.p > 0.42 || (s.moved < 8 && s.onOpen)) onSeal(); else setP(0);
  };
  const cancel = () => { stopDrag(); if (stage === "closed") setP(0); };
  const onKey = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSeal(); } };

  return (
    <div ref={root} className={cx("root", `s-${stage}`)}>
      <div className={cx("scene")} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
        <div className={cx("stage")}>
          <picture>
            <source media="(min-aspect-ratio: 1/1)" srcSet="/images/door-desktop-clean.jpg" />
            <img className={cx("bg")} src="/images/door-clean.jpg" alt="" draggable="false" fetchPriority="high" />
          </picture>

          <div className={cx("boxTitle")}>{BOX_TITLE}</div>

          <div className={cx("clip")}>
            <div ref={letter} className={cx("letter")} data-open>
              <div className={cx("paper")}>
                <div className={cx("head")}>
                  <p className={cx("kicker")}>Thiệp Cưới</p>
                  <Flourish />
                </div>
                <div className={cx("pic")}>
                  <img src={introSection.coverPhone} alt="" draggable="false" />
                </div>
                <div className={cx("date")}>
                  <span>{DATE.weekday}</span>
                  <strong>{DATE.day}</strong>
                  <span>{DATE.month}</span>
                </div>

                {/* Phần này ló ra khỏi hộp thư lúc chờ */}
                <div className={cx("couple")}>
                  <span className={cx("groom")}>{couple.groom}</span>
                  <span className={cx("bride")}>
                    <b>&amp;</b>
                    <em>{couple.bride}</em>
                  </span>
                  <span className={cx("seal")}>
                    {initial(couple.groom)}
                    <small>♥</small>
                    {initial(couple.bride)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className={cx("intro")}>{INTRO}</p>

          <div className={cx("guest")} style={{ "--fit": fit }}>
            <span>{guest}</span>
            <i />
          </div>

          <button type="button" className={cx("hint")} data-open onKeyDown={onKey}>
            <span>{HINT}</span>
            <i /><i />
          </button>
        </div>

        <div className={cx("light")} />
        <div className={cx("leaves")} aria-hidden="true">
          {LEAVES.map(([x, size, time, delay], i) => (
            <i key={i} style={{ left: `${x}%`, scale: String(size), animationDuration: `${time}s`, animationDelay: `-${delay}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
