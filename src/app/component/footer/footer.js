import classNames from "classnames/bind";
import styles from "./footer.module.scss";
const cx = classNames.bind(styles);

function Footer() {
  return (
    <div className={cx("wrapper")}>
      <p className={cx("text2")}>Anh Dũng &amp; Ngọc Huyền · 20.12.2026 · Cảm ơn bạn đã ghé thăm</p>
    </div>
  );
}

export default Footer;
