import styles from "./guestbook.module.scss";
import classNames from "classnames/bind";
import { motion, AnimatePresence, useInView } from "framer-motion";

import { useEffect, useRef, useState } from "react";
import GiftModal from "../giftmodal";
import Sad from "@/app/icons/sad";
import Angry from "@/app/icons/angry";
import Love from "@/app/icons/love";

import Confetti from "react-dom-confetti";
import { useDebounce } from "@/app/helper";
import validation from "@/app/helper/validation";
import { useRouter } from "next/navigation";
import {
  configConfetti,
  guestbookSection,
  WISH_API_LINK,
} from "@/app/configs/ui";
const cx = classNames.bind(styles);

// ===== GỢI Ý LỜI CHÚC: thêm / sửa / xóa tùy ý (mỗi câu từ 20 đến 300 ký tự) =====
const WISH_IDEAS = [
  "Chúc hai bạn trăm năm hạnh phúc, mãi yêu thương nhau như ngày đầu!",
  "Chúc tình yêu của hai bạn mãi ngọt ngào, đong đầy hạnh phúc và bình an.",
  "Mong hai bạn luôn thấu hiểu, sẻ chia và đồng hành cùng nhau suốt cuộc đời.",
  "Chúc hai bạn vạn sự như ý, gia đình hạnh phúc!",
  "Chúc cô dâu chú rể một hành trình mới thật rực rỡ.",
  "Rất vui được chứng kiến ngày trọng đại của hai bạn.!",
  "Gia đình mình xin chúc mừng hạnh phúc của hai cháu. ",
  "Chúc hai bạn trăm năm hạnh phúc, Chúc tình yêu này nở hoa mỗi ngày!",
];

function GuestBook({ fName }) {
  const ref = useRef();
  const viewRef = useRef();
  const isInView = useInView(ref, { once: true });
  const isInViewBox = useInView(viewRef, { once: false });
  const [isOpenGift, setIsOpenGift] = useState(false);
  const router = useRouter();

  const name = fName === "You" ? "Khách mời" : fName; // tên lấy từ link mời
  const [side, setSide] = useState(null);
  const [wish, setWish] = useState("");
  const [willArrive, setWillArrive] = useState(null);
  const [lastPick, setLastPick] = useState("");
  const [sending, setSending] = useState(false);
  const [openIdeas, setOpenIdeas] = useState(false);

  const [active, setActive] = useState(false);

  const handleChangeRadio = (type) => {
    setWillArrive(type);
  };

  // Chọn gợi ý: ô trống hoặc đang là gợi ý trước -> thay; đang tự viết -> nối thêm
  const pick = (s) => {
    setWish((cur) =>
      cur.trim() === "" || cur === lastPick ? s : `${cur.trim()} ${s}`
    );
    setLastPick(s);
    setOpenIdeas(false);
  };

  const handleSendMessage = useDebounce(() => {
    if (!side) {
      alert("Vui lòng chọn bạn là khách nhà trai hay nhà gái");
      return;
    }
    const isValid = validation({ name, wish, isAttend: willArrive });
    if (!isValid) return;

    const now = new Date();
    const last = new Date(guestbookSection.time);
    if (now.getTime() > last.getTime()) {
      alert("Hết thời gian chúc mừng");
      return;
    }
    if (!WISH_API_LINK) {
      alert(
        "Chưa cấu hình nơi lưu lời chúc. Hãy điền WISH_API_LINK trong src/app/configs/ui.js"
      );
      return;
    }

    setSending(true);
    fetch(WISH_API_LINK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, wish, isAttend: willArrive, side }),
    })
      .then(async (response) => {
        if (!response.ok) {
          const body = await response.text();
          throw new Error(`HTTP ${response.status} ${body.slice(0, 120)}`);
        }
        return response.json();
      })
      .then(() => {
        setWish("");
        setLastPick("");
        setWillArrive(null);
        setActive(true);
      })
      .catch((error) => {
        console.error("Lỗi gửi lời chúc:", error);
        alert("Gửi lời chúc chưa được. Chi tiết lỗi: " + error.message);
      })
      .finally(() => setSending(false));
  }, 1300);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (active) {
        setActive(false);
      }
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [active]);

  const renderIcon = (type) => {
    return type !== null && type === "yes" ? (
      <Love className={cx("emoij")} />
    ) : type === "no" ? (
      <Sad className={cx("emoij")} />
    ) : type === "or" ? (
      <Angry className={cx("emoij")} />
    ) : (
      ""
    );
  };

  const gold = "#d9b96c";

  return (
    <div className={cx("wrapper")}>
      <div className={cx("header")} ref={viewRef}>
        <div className={cx("background")}>
          <h2 className={cx("title")}>Sổ lưu bút</h2>
        </div>
        <div className={cx("img-wrap")}>
          <div
            className={cx("img")}
            style={{
              backgroundImage: `url(${guestbookSection.image})`,
              transform: isInViewBox
                ? "translateX(0) rotate(0deg)"
                : " translateX(-200px) rotate(-180deg)",
              opacity: isInViewBox ? 1 : 0,
              transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1)",
            }}
          />
          <div className={cx("frame")} />
        </div>
      </div>
      <div className={cx("container")}>
        <p style={{ textAlign: "center", marginBottom: 12 }}>
          Gửi lời chúc từ <b>{name}</b>
        </p>
        <div className={cx("radio-box")}>
          <input
            className={cx("radio")}
            type="radio"
            id="s1"
            name="side"
            onChange={() => setSide("groom")}
          />
          <label htmlFor="s1">Khách nhà trai</label>
          <input
            className={cx("radio")}
            type="radio"
            id="s2"
            name="side"
            onChange={() => setSide("bride")}
          />
          <label htmlFor="s2">Khách nhà gái</label>
        </div>

        {/* ===== Gợi ý lời chúc: nút nhỏ, bấm mới xổ ra ===== */}
        <div style={{ position: "relative", margin: "14px 0 10px" }}>
          <button
            type="button"
            onClick={() => setOpenIdeas((v) => !v)}
            aria-expanded={openIdeas}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              fontSize: "1.2rem",
              letterSpacing: ".18em",
              textTransform: "uppercase",
              color: "#8b6a2a",
              background: "rgba(255,250,240,.85)",
              border: `1px solid ${gold}`,
              borderRadius: 20,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            <span style={{ color: gold }}>✦</span> Wish ideas
            <span
              style={{
                display: "inline-block",
                fontSize: "1rem",
                transition: "transform .3s",
                transform: openIdeas ? "rotate(180deg)" : "none",
              }}
            >
              ▾
            </span>
          </button>

          <AnimatePresence>
            {openIdeas && (
              <>
                <div
                  onClick={() => setOpenIdeas(false)}
                  style={{ position: "fixed", inset: 0, zIndex: 5 }}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.17, 0.55, 0.55, 1] }}
                  style={{
                    position: "absolute",
                    zIndex: 6,
                    top: "calc(100% + 12px)",
                    left: 0,
                    right: 0,
                    padding: "10px 16px 6px",
                    background: "linear-gradient(160deg,#fffaf0,#f6ead6)",
                    border: `1px solid ${gold}`,
                    outline: "1px solid rgba(217,185,108,.5)",
                    outlineOffset: -5,
                    borderRadius: 14,
                    boxShadow: "0 16px 36px rgba(98,5,14,.2)",
                    textAlign: "left",
                  }}
                >
                  <i
                    style={{
                      position: "absolute",
                      top: -7,
                      left: 46,
                      width: 12,
                      height: 12,
                      background: "#fffaf0",
                      borderLeft: `1px solid ${gold}`,
                      borderTop: `1px solid ${gold}`,
                      transform: "rotate(45deg)",
                    }}
                  />
                  <div style={{ maxHeight: 260, overflowY: "auto" }}>
                    {WISH_IDEAS.map((s, i, arr) => (
                      <motion.button
                        key={s}
                        type="button"
                        onClick={() => pick(s)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          display: "flex",
                          gap: 10,
                          width: "100%",
                          padding: "10px 4px",
                          textAlign: "left",
                          cursor: "pointer",
                          background: "none",
                          border: 0,
                          borderBottom:
                            i < arr.length - 1
                              ? "1px dashed rgba(217,185,108,.6)"
                              : 0,
                          fontFamily: "'Cormorant Garamond', serif",
                          fontStyle: "italic",
                          fontSize: "1.55rem",
                          lineHeight: 1.35,
                          color: "#4a2218",
                        }}
                      >
                        <span style={{ color: gold, fontStyle: "normal" }}>
                          ✦
                        </span>
                        <span>{s}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <textarea
          className={cx("iwish")}
          placeholder="Hoặc tự viết lời chúc của riêng bạn ở đây ..."
          value={wish}
          onChange={(e) => setWish(e.target.value)}
        />
        <p
          style={{
            textAlign: "right",
            fontSize: "1.2rem",
            opacity: 0.6,
            color: wish.length > 300 ? "#b00020" : "inherit",
          }}
        >
          {wish.length}/300
        </p>

        <div className={cx("radio-box")}>
          <input
            className={cx("radio")}
            type="radio"
            id="yes"
            name="will_arrive"
            onChange={(e) => handleChangeRadio("yes")}
            value="Sẽ đến dự tiệc"
          />
          <label htmlFor="yes">Sẽ đến dự tiệc</label>
          <input
            className={cx("radio")}
            type="radio"
            id="no"
            name="will_arrive"
            value="Không thể đến dự"
            onChange={(e) => handleChangeRadio("no")}
          />
          <label htmlFor="no">Không thể đến dự</label>
          <input
            className={cx("radio")}
            type="radio"
            name="will_arrive"
            id="or"
            value="Không biết"
            onChange={(e) => handleChangeRadio("or")}
          />
          <label htmlFor="or">Không biết</label>
        </div>
        <p className={cx("help-text")}>
          Nếu không thể gửi lời nhắn bằng trình duyệt trong{" "}
          <strong>Messenger</strong>, hãy thử mở bằng trình duyệt bên ngoài (
          <strong>Chrome, Safari,...</strong>){" "}
        </p>

        <button
          ref={ref}
          className={cx("btn")}
          disabled={sending}
          style={{
            transform: isInView ? "translateY(0)" : "translateY(80px)",
            opacity: isInView ? 1 : 0,
            transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) ",
          }}
          onClick={handleSendMessage}
        >
          {renderIcon(willArrive)}
          {sending ? "Đang gửi..." : "Gửi lời nhắn"}
          {renderIcon(willArrive)}
        </button>
        <button className={cx("btn")} onClick={() => setIsOpenGift(true)}>
          Gửi quà mừng cưới
        </button>
        <button
          className={cx("btn")}
          style={{
            transform: isInView ? "translateY(0)" : "translateY(80px)",
            opacity: isInView ? 1 : 0,
            transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s",
          }}
          onClick={() => {
            router.push(`/wish?name=${fName}`);
          }}
        >
          Xem lời chúc
        </button>
      </div>
      <Confetti active={active} config={configConfetti} />

      {isOpenGift && <GiftModal onClose={() => setIsOpenGift(false)} />}
    </div>
  );
}

export default GuestBook;