import classNames from "classnames/bind";
import styles from "./cover.module.scss";
import { introSection, couple, weddingInfo } from "@/app/configs/ui";

const cx = classNames.bind(styles);

// =====================================================================
//  MÀN HÌNH VỪA MỞ THƯ
//  Khung ảnh lớn + cành hoa lá vẽ bằng SVG + thẻ "Trân trọng kính mời" ở giữa.
//  Ảnh: introSection.coverPhone (dọc) / introSection.coverDesktop (ngang) trong ui.js
//  Tên khách lấy từ ?name=... (không có thì hiện "Quý khách")
// =====================================================================

const LEAF = "M0 0C7-11 24-12 34 0C24 12 7 11 0 0Z";
const GREEN_1 = "#6f8460";
const GREEN_2 = "#8da07b";
const GREEN_3 = "#a9b996";
const PINK_1 = "#f3cfcf";
const PINK_2 = "#e6a4ab";
const GOLD = "#d4a94f";

// Điểm trên cành chính: [x, y, cỡ lá]
const STEM_POINTS = [
  [20, 176, 0.7],
  [36, 155, 0.85],
  [68, 124, 1],
  [100, 96, 1],
  [130, 72, 0.9],
  [159, 46, 0.8],
  [180, 24, 0.6],
];

function Flower({ x, y, r, a = PINK_1, b = PINK_2, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx="0"
          cy={-r * 0.55}
          rx={r * 0.36}
          ry={r * 0.62}
          fill={i % 2 ? a : b}
          stroke="rgba(255,255,255,.55)"
          strokeWidth="0.6"
          transform={`rotate(${i * 72})`}
        />
      ))}
      <circle r={r * 0.2} fill={GOLD} />
      <circle r={r * 0.08} fill="#8b5a1f" />
    </g>
  );
}

// Các hình dùng chung: vẽ một lần, dùng lại nhiều chỗ bằng <use>
function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {/* Cành hoa góc khung */}
        <symbol id="bw-sprig" viewBox="0 0 200 200">
          <path
            d="M8 194C34 152 70 122 100 96S160 52 188 12"
            fill="none"
            stroke={GREEN_1}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {STEM_POINTS.map(([x, y, s], i) => (
            <g key={i}>
              <path
                d={LEAF}
                transform={`translate(${x} ${y}) rotate(${-108 + (i % 3) * 8}) scale(${s})`}
                fill={i % 2 ? GREEN_2 : GREEN_1}
              />
              <path
                d={LEAF}
                transform={`translate(${x} ${y}) rotate(${2 - (i % 2) * 10}) scale(${s * 0.92})`}
                fill={i % 2 ? GREEN_1 : GREEN_3}
              />
            </g>
          ))}
          <path d="M22 140 C20 132 24 128 28 124" fill="none" stroke={GREEN_1} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="28" cy="123" r="4.2" fill={PINK_2} />
          <circle cx="28" cy="123" r="1.6" fill={GOLD} />
          <Flower x={46} y={112} r={14} rot={-12} />
          <Flower x={112} y={52} r={12} a={PINK_2} b={PINK_1} rot={20} />
          <Flower x={150} y={88} r={11} rot={8} />
          <Flower x={190} y={18} r={10} a={PINK_2} b={PINK_1} rot={-25} />
          <circle cx="86" cy="64" r="3.6" fill={PINK_1} />
          <circle cx="86" cy="64" r="1.4" fill={GOLD} />
          <circle cx="170" cy="66" r="3.4" fill={PINK_2} />
        </symbol>

        {/* Chùm hoa trên đỉnh khung */}
        <symbol id="bw-crown" viewBox="0 0 240 80">
          {[
            [96, 50, -172, 1],
            [62, 60, -166, 0.9],
            [32, 64, -172, 0.72],
            [144, 50, -8, 1],
            [178, 60, -14, 0.9],
            [208, 64, -8, 0.72],
            [104, 40, -135, 0.8],
            [136, 40, -45, 0.8],
          ].map(([x, y, a, s], i) => (
            <path
              key={i}
              d={LEAF}
              transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
              fill={i % 2 ? GREEN_2 : GREEN_1}
            />
          ))}
          <Flower x={72} y={52} r={15} a={PINK_2} b={PINK_1} rot={-10} />
          <Flower x={168} y={52} r={15} a={PINK_2} b={PINK_1} rot={14} />
          <Flower x={120} y={38} r={23} rot={4} />
          <circle cx="46" cy="58" r="3.6" fill={PINK_1} />
          <circle cx="194" cy="58" r="3.6" fill={PINK_1} />
        </symbol>
      </defs>
    </svg>
  );
}

function Sprig({ pos }) {
  return (
    <div className={cx("sp", pos)} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <use href="#bw-sprig" width="200" height="200" />
      </svg>
    </div>
  );
}

// Mỗi chữ cái là một ô riêng để nhảy lên lần lượt.
// normalize("NFC") giữ dấu tiếng Việt dính liền với chữ, không bị tách rời.
function Hop({ text }) {
  let n = 0;
  return text
    .normalize("NFC")
    .split(" ")
    .map((w, wi) => (
      <span key={wi} className={cx("hw")}>
        {Array.from(w).map((c) => {
          const i = n++;
          return (
            <span key={i} className={cx("ch")} style={{ "--i": i }}>
              {c}
            </span>
          );
        })}
      </span>
    ));
}

function Flourish({ className }) {
  return (
    <svg className={cx("flourish", className)} viewBox="0 0 200 20" aria-hidden="true">
      <path d="M4 10 H70 C82 10 86 2 80 3 C74 4 78 14 90 12 M196 10 H130 C118 10 114 2 120 3 C126 4 122 14 110 12" />
      <path
        className={cx("heart")}
        d="M100 16 C92 11 91 5 95.5 4.5 C98 4.2 99.5 6 100 7.5 C100.5 6 102 4.2 104.5 4.5 C109 5 108 11 100 16Z"
      />
    </svg>
  );
}

// Cánh hoa rơi: [vị trí ngang %, số giây một vòng, trễ, cỡ]
const PETALS = [
  [6, 13, 1, 1],
  [16, 17, 7, 0.7],
  [28, 15, 3, 0.85],
  [42, 19, 10, 0.6],
  [55, 14, 5, 1],
  [68, 18, 9, 0.75],
  [79, 16, 2, 0.9],
  [89, 20, 12, 0.65],
  [96, 15, 6, 0.8],
];

function Intro({ name = "You", show = false }) {
  const t = weddingInfo[0].time;
  const guest = name === "You" ? "Quý khách" : name;
  // Tên dài thì chữ nhỏ lại một chút để không tràn khung
  const fit = Math.min(1, Math.max(0.5, 11 / guest.length));
  const weekday = t.full.split(",")[0];
  const [day, month] = t.date.split("/");
  const hour = parseInt(t.time, 10);
  const period = hour < 12 ? "sáng" : hour < 18 ? "chiều" : "tối";

  return (
    <div className={cx("cover", show && "go")}>
      <Defs />

      <div className={cx("petals")} aria-hidden="true">
        {PETALS.map(([x, dur, delay, size], i) => (
          <i
            key={i}
            style={{
              left: `${x}%`,
              scale: String(size),
              animationDuration: `${dur}s`,
              animationDelay: `-${delay}s`,
            }}
          />
        ))}
      </div>

      <p className={cx("eyebrow", "a1")}>
        <span>Thiệp cưới</span>
        <i />
        <span>Wedding invitation</span>
      </p>

      {/* ===== KHUNG ẢNH LỚN ===== */}
      <div className={cx("frameWrap", "a2")}>
        <div className={cx("frame")}>
          <div className={cx("mat")}>
            <div className={cx("photo")}>
              <picture>
                <source media="(min-aspect-ratio: 1/1)" srcSet={introSection.coverDesktop} />
                <img src={introSection.coverPhone} alt="" draggable="false" />
              </picture>
              <span className={cx("glow")} />
            </div>
          </div>
        </div>

        <Sprig pos="tl" />
        <Sprig pos="tr" />
        <Sprig pos="bl" />
        <Sprig pos="br" />

        <div className={cx("crown")} aria-hidden="true">
          <svg viewBox="0 0 240 80">
            <use href="#bw-crown" width="240" height="80" />
          </svg>
        </div>
      </div>

      {/* ===== THẺ MỜI Ở GIỮA ===== */}
      <section className={cx("plaque", "a3")}>
        <p className={cx("kind")} aria-label="Trân trọng kính mời">
          <Hop text="Trân trọng kính mời" />
        </p>
        <Flourish className="kindFl" />

        <h2 className={cx("guestName")} style={{ "--fit": fit }}>
          {guest}
        </h2>
        <span className={cx("guestRule")} />

        <p className={cx("lead")}>tới dự lễ thành hôn của</p>

        <p className={cx("names")}>
          <span>{couple.groom}</span>
          <b>&amp;</b>
          <span>{couple.bride}</span>
        </p>

        <div className={cx("date")}>
          <div className={cx("dRow")}>
            <span className={cx("dSide", "l")}>{weekday}</span>
            <span className={cx("dDay")}>{day}</span>
            <span className={cx("dSide", "r")}>
              Tháng {month}
              <br />
              {t.year}
            </span>
          </div>
          <p className={cx("dTime")}>
            <span>Lúc</span>
            <b>{t.time}</b>
            <span>{period}</span>
          </p>
        </div>
      </section>

      <div className={cx("scroll", "a4")} aria-hidden="true">
        <span>Cuộn xuống để xem thiệp</span>
        <svg viewBox="0 0 24 24">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </div>
    </div>
  );
}

export default Intro;
