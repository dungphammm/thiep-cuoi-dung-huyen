import classNames from "classnames/bind";
import styles from "./cover.module.scss";
import { introSection, couple, weddingInfo } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// Bìa tạp chí LOVE: tên báo khổng lồ, ảnh bìa (máy tính dùng ảnh ngang, điện thoại dùng ảnh dọc), tên in nghiêng
function Intro({ name = "You", show = false }) {
  const t = weddingInfo[0].time;
  const guest = name === "You" ? "Quý khách" : name;
  return (
    <div className={cx("cover", show && "go")}>
      <h1 className={cx("mast", "a1")}>LOVE</h1>
      <div className={cx("rule", "a1")}>
        <span>The Wedding Issue</span>
        <span>Special Edition</span>
      </div>
      <div className={cx("photo", "a2")}>
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet={introSection.coverDesktop} />
          <img src={introSection.coverPhone} alt="" />
        </picture>
      </div>
      <div className={cx("names", "a3")}>
        <h2>
          {couple.groom}
          <em>&amp; {couple.bride}</em>
        </h2>
        <span className={cx("more")}>
          Đọc tiếp
          <i>→</i>
        </span>
      </div>
      <p className={cx("date", "a3")}>
        {t.full.split(",")[0]} · {t.date.replace("/", ".")}.{t.year} · {t.time}
      </p>
      <div className={cx("guest", "a4")}>
        <small>Trân trọng kính mời</small>
        <b>{guest}</b>
      </div>
    </div>
  );
}
export default Intro;
