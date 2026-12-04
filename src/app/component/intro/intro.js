import classNames from "classnames/bind";
import styles from "./cover.module.scss";
import { introSection, couple, weddingInfo } from "@/app/configs/ui";
const cx = classNames.bind(styles);

// Ảnh ngang (máy tính, tablet xoay ngang) / ảnh dọc (điện thoại, tablet dọc)
function Intro({ name = "You", show = false }) {
  const t = weddingInfo[0].time;
  const guest = name === "You" ? "Quý khách" : name;
  return (
    <div className={cx("cover", show && "go")}>
      <picture className={cx("pic")}>
        <source media="(min-aspect-ratio: 1/1)" srcSet={introSection.coverDesktop} />
        <img className={cx("bg")} src={introSection.coverPhone} alt="" />
      </picture>
      <div className={cx("shade")} />
      <div className={cx("content")}>
        <p className={cx("script", "a1")}>Wedding</p>
        <h1 className={cx("names", "a2")}>
          {couple.groom}<em>&amp;</em>{couple.bride}
        </h1>
        <p className={cx("date", "a3")}>
          {t.time}, {t.full.split(",")[0]}, {t.date.replace("/", ".")}.{t.year}
        </p>
        <span className={cx("orn", "a3")}>♥</span>
        <div className={cx("pill", "a4")}>
          <small>Trân trọng kính mời</small>
          <b>{guest}</b>
        </div>
      </div>
      <span className={cx("scroll", "a4")}>Cuộn xuống</span>
    </div>
  );
}
export default Intro;
