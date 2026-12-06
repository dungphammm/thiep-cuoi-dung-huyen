"use client";
import styles from "./invitation.module.scss";
import classNames from "classnames/bind";
import Days from "./days/days";
import Events from "../events";
import { weddingInfo, invitationSection } from "@/app/configs/ui";
import { useRef } from "react";
import { useInView } from "framer-motion";

const cx = classNames.bind(styles);

function Invitation() {
  const wedInfo = weddingInfo[0];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div className={cx("wrapper")}>
      <h2 className={cx("title")}>Invitation</h2>
      <p className={cx("des")}>Đến dự đám cưới của chúng mình</p>
      <div className={cx("img-list")} ref={ref}>
        <div
          className={cx("img-wrap", "center-img")}
          style={{
            transform: isInView ? "none" : "translateY(40px)",
            opacity: isInView ? 1 : 0,
            transition: "all 1.2s cubic-bezier(0.17, 0.55, 0.55, 1)",
          }}
        >
          <img className={cx("img")} src={invitationSection.imgs[0]} />
        </div>
      </div>
      <Days title="Tháng 12" activeDay={invitationSection.activeDay} />
      <Events />
    </div>
  );
}

export default Invitation;
