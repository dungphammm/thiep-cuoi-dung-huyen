
"use client";

import { motion } from "framer-motion";
import classNames from "classnames/bind";
import { FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import styles from "./events.module.scss";
import { weddingInfo, couple } from "@/app/configs/ui";

const cx = classNames.bind(styles);

const mapLink = (e) =>
  /^https?:\/\//i.test((e.position || "").trim())
    ? e.position.trim()
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${e.address || ""} ${e.street || ""}`
      )}`;

const phones = (p) =>
  (p || "")
    .split(/[|\n,;/]+/)
    .map((s) => s.trim())
    .filter(Boolean);

export default function Events() {
  return (
    <div className={cx("wrap")}>
      <p className={cx("lead")}>
        Trân trọng kính mời quý khách
        <br />
        dành thời gian quý giá tham dự lễ cưới của
      </p>

      <h3 className={cx("couple")}>
        {couple.groom} &amp; {couple.bride}
      </h3>

      {weddingInfo.map((e, i) => (
        <motion.div
          key={i}
          className={cx("card", `t${i % 2}`)}
          initial={{ opacity: 0, y: 70, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 1,
            ease: [0.17, 0.55, 0.55, 1],
          }}
        >
          <h4
            style={{
              fontSize: "2.8rem",
            }}
          >
            {e.title || "LỄ CƯỚI"}
          </h4>

          <p className={cx("when")}>
            Được tổ chức vào lúc
            <br />
            <span
              style={{
                fontSize: "1.8em",
                display: "inline-block",
                marginTop: "6px",
              }}
            >
              {e.time.time} - {e.time.full.split(",")[0]}
            </span>
          </p>

          <p
            className={cx("date")}
            style={{
              fontFamily: "'Cinzel', serif",
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            {e.time.date.replace("/", ".")}.{e.time.year}
          </p>

          {e.lunar && <p className={cx("lunar")}>({e.lunar})</p>}

          <FaMapMarkerAlt className={cx("pin")} />

          <p className={cx("place")}>{e.address}</p>

          <p className={cx("addr")}>{e.street}</p>

          <a
            className={cx("btn")}
            target="_blank"
            rel="noreferrer"
            href={mapLink(e)}
          >
            Xem bản đồ
          </a>

          {phones(e.phone).length > 0 && (
            <div style={{ marginTop: 14 }}>
              {phones(e.phone).map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  style={{
                    display: "inline-flex",
                    gap: 8,
                    alignItems: "center",
                    margin: "4px 6px",
                    padding: "8px 18px",
                    borderRadius: 24,
                    background: "#62050e",
                    color: "#fff",
                    fontSize: "1.3rem",
                    letterSpacing: ".08em",
                  }}
                >
                  <FaPhone /> {p}
                </a>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
