"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import classNames from "classnames/bind";
import CopyToClipboard from "react-copy-to-clipboard";
import Confetti from "react-dom-confetti";

import styles from "./giftmodal.module.scss";
import { Corner, Flourish } from "../guestbook/ornaments";
import { giftSection, couple, introSection } from "@/app/configs/ui";

const cx = classNames.bind(styles);

const confetti = {
  angle: 90,
  spread: 70,
  startVelocity: 28,
  elementCount: 38,
  dragFriction: 0.12,
  duration: 2200,
  stagger: 3,
  width: "8px",
  height: "8px",
  perspective: "500px",
  colors: ["#b69b73", "#dfcfb5", "#79434a", "#e6a4ab", "#f6e4b8"],
};

const step = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.22, 0.61, 0.36, 1] },
};

const PEOPLE = {
  bride: {
    label: "Cô dâu",
    action: "Mừng Cô dâu",
    name: couple.bride,
    letter: introSection.brideFirstLetter || "H",
    bank: giftSection.brideBank,
  },
  groom: {
    label: "Chú rể",
    action: "Mừng Chú rể",
    name: couple.groom,
    letter: introSection.groomFirstLetter || "D",
    bank: giftSection.groomBank,
  },
};

export default function GiftModal({ onClose }) {
  const [who, setWho] = useState(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    setMounted(true);
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    const prev = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  if (!mounted) return null;

  const person = who ? PEOPLE[who] : null;

  return createPortal(
    <div className={cx("overlay")} onClick={onClose}>
      <motion.div
        className={cx("dialog")}
        role="dialog"
        aria-modal="true"
        aria-label="Gửi quà mừng cưới"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <Corner pos="tl" />
        <Corner pos="tr" />
        <Corner pos="bl" />
        <Corner pos="br" />

        <button type="button" className={cx("close")} onClick={onClose} aria-label="Đóng">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" />
          </svg>
        </button>

        <div className={cx("scroll")}>
        <AnimatePresence mode="wait">
          {!person ? (
            <motion.div key="choose" className={cx("step")} {...step}>
              <span className={cx("spark")}>✦</span>
              <h3 className={cx("title")}>Gửi quà mừng cưới</h3>
              <Flourish small />
              <p className={cx("ask")}>Bạn muốn mừng cho ai?</p>

              <div className={cx("choices")}>
                {["bride", "groom"].map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={cx("choice")}
                    onClick={() => setWho(key)}
                  >
                    <span className={cx("monogram")}>
                      <b>{PEOPLE[key].letter}</b>
                    </span>
                    <span className={cx("choiceLabel")}>{PEOPLE[key].action}</span>
                    <span className={cx("choiceName")}>{PEOPLE[key].name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key={who} className={cx("step")} {...step}>
              <button type="button" className={cx("back")} onClick={() => setWho(null)}>
                ← Chọn lại
              </button>

              <span className={cx("eyebrow")}>{person.label.toUpperCase()}</span>
              <h3 className={cx("title", "titleName")}>{person.name}</h3>

              <div className={cx("qrFrame")}>
                <i className={cx("qrCorner", "c1")} />
                <i className={cx("qrCorner", "c2")} />
                <i className={cx("qrCorner", "c3")} />
                <i className={cx("qrCorner", "c4")} />
                <img loading="lazy" decoding="async"
                  className={cx("qr")}
                  src={person.bank.qr}
                  alt={`Mã QR ${person.label}`}
                />
              </div>

              <p className={cx("holder")}>{person.bank.name}</p>
              <p className={cx("bank")}>{person.bank.bankName}</p>

              <div className={cx("numberBand")}>
                <span className={cx("number")}>{person.bank.bankNumber}</span>
                <CopyToClipboard text={person.bank.bankNumber} onCopy={() => setCopied(true)}>
                  <button type="button" className={cx("copy", { done: copied })}>
                    {copied ? "✓ Đã sao chép" : "Sao chép"}
                  </button>
                </CopyToClipboard>
                <span className={cx("confetti")}>
                  <Confetti active={copied} config={confetti} />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}
