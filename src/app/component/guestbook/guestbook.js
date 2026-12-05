
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import classNames from "classnames/bind";
import { FaGift } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Confetti from "react-dom-confetti";

import styles from "./guestbook.module.scss";
import GiftModal from "../giftmodal";
import Sad from "@/app/icons/sad";
import Angry from "@/app/icons/angry";
import Love from "@/app/icons/love";
import {
  configConfetti,
  guestbookSection,
  WISH_API_LINK,
} from "@/app/configs/ui";

const cx = classNames.bind(styles);

const WISH_IDEAS = [
  "Chúc hai bạn trăm năm hạnh phúc, mãi yêu thương nhau như ngày đầu!",
  "Chúc tình yêu của hai bạn mãi ngọt ngào, đong đầy hạnh phúc và bình an.",
  "Mong hai bạn luôn thấu hiểu, sẻ chia và đồng hành cùng nhau suốt cuộc đời.",
  "Chúc hai bạn vạn sự như ý, gia đình hạnh phúc!",
  "Chúc cô dâu chú rể một hành trình mới thật rực rỡ.",
  "Rất vui được chứng kiến ngày trọng đại của hai bạn!",
  "Gia đình mình xin chúc mừng hạnh phúc của hai cháu.",
  "Chúc hai bạn trăm năm hạnh phúc, tình yêu luôn nở hoa mỗi ngày!",
];

const RSVP_API_LINK = WISH_API_LINK
  ? WISH_API_LINK.replace(/\/wishes\/?$/, "/rsvps")
  : "";

function GuestBook({ fName }) {
  const router = useRouter();
  const viewRef = useRef(null);

  // Cho phép hiệu ứng ảnh chạy lại khi cuộn lên/xuống
  const isInViewBox = useInView(viewRef, {
    once: false,
    amount: 0.15,
  });

  const name = !fName || fName === "You" ? "Khách mời" : fName;

  const [isOpenGift, setIsOpenGift] = useState(false);

  // RSVP
  const [side, setSide] = useState("");
  const [willArrive, setWillArrive] = useState("");
  const [rsvpSending, setRsvpSending] = useState(false);
  const [rsvpSaved, setRsvpSaved] = useState(false);

  // Lời chúc
  const [wish, setWish] = useState("");
  const [lastPick, setLastPick] = useState("");
  const [openIdeas, setOpenIdeas] = useState(false);
  const [wishSending, setWishSending] = useState(false);
  const [wishSent, setWishSent] = useState(false);

  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timer = setTimeout(() => setActive(false), 3000);

    return () => clearTimeout(timer);
  }, [active]);

  const pick = (sentence) => {
    setWish((current) =>
      current.trim() === "" || current === lastPick
        ? sentence
        : `${current.trim()} ${sentence}`
    );

    setLastPick(sentence);
    setWishSent(false);
    setOpenIdeas(false);
  };

  // Xác nhận tham dự
  const handleConfirmAttendance = async () => {
    if (!side) {
      alert("Vui lòng chọn Khách nhà trai hoặc Khách nhà gái.");
      return;
    }

    if (!willArrive) {
      alert("Vui lòng chọn trạng thái tham dự.");
      return;
    }

    if (!RSVP_API_LINK || RSVP_API_LINK === WISH_API_LINK) {
      alert(
        "Chưa cấu hình API xác nhận tham dự. Hãy tạo resource rsvps trên MockAPI và kiểm tra WISH_API_LINK."
      );
      return;
    }

    setRsvpSending(true);

    try {
      const response = await fetch(RSVP_API_LINK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          side,
          isAttend: willArrive,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(
          `HTTP ${response.status}: ${message.slice(0, 150)}`
        );
      }

      setRsvpSaved(true);
      setActive(true);
    } catch (error) {
      console.error("Lỗi lưu xác nhận tham dự:", error);
      alert("Xác nhận chưa thành công: " + error.message);
    } finally {
      setRsvpSending(false);
    }
  };

  // Gửi lời chúc
  const handleSendWish = async () => {
    const content = wish.trim();

    if (!content) {
      alert("Bạn hãy viết lời chúc trước khi gửi nhé!");
      return;
    }

    if (content.length > 300) {
      alert("Lời chúc không được vượt quá 300 ký tự.");
      return;
    }

    if (!WISH_API_LINK) {
      alert(
        "Chưa cấu hình nơi lưu lời chúc. Hãy kiểm tra WISH_API_LINK trong src/app/configs/ui.js"
      );
      return;
    }

    const deadline = new Date(guestbookSection.time);

    if (
      guestbookSection.time &&
      !Number.isNaN(deadline.getTime()) &&
      Date.now() > deadline.getTime()
    ) {
      alert("Đã hết thời gian gửi lời chúc.");
      return;
    }

    setWishSending(true);

    try {
      const response = await fetch(WISH_API_LINK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          wish: content,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(
          `HTTP ${response.status}: ${message.slice(0, 150)}`
        );
      }

      setWish("");
      setLastPick("");
      setWishSent(true);
      setActive(true);
    } catch (error) {
      console.error("Lỗi gửi lời chúc:", error);
      alert("Gửi lời chúc chưa thành công: " + error.message);
    } finally {
      setWishSending(false);
    }
  };

  const renderIcon = (type) => {
    if (type === "yes") return <Love className={cx("statusIcon")} />;
    if (type === "no") return <Sad className={cx("statusIcon")} />;
    if (type === "or") return <Angry className={cx("statusIcon")} />;

    return null;
  };

  // Cấu hình chung cho hiệu ứng cuộn
  const revealViewport = {
    once: false,
    amount: 0.15,
  };

  const revealTransition = {
    duration: 0.65,
    ease: [0.22, 0.61, 0.36, 1],
  };

  return (
    <div className={cx("wrapper")} data-rv-root>
      {/* ẢNH VÀ TIÊU ĐỀ */}
      <header className={cx("header")} ref={viewRef}>
        <div className={cx("headerHeading")}>
          <span className={cx("eyebrow")}>OUR WEDDING</span>
          <h2 className={cx("headerTitle")}>Sổ lưu bút</h2>
          <span className={cx("ornament")}>✦ ❧ ✦</span>
        </div>

        <div className={cx("imageWrap")}>
          <div
            className={cx("headerImage")}
            style={{
              backgroundImage: `url(${guestbookSection.image})`,
              transform: isInViewBox
                ? "translateX(0) rotate(0deg)"
                : "translateX(-80px) rotate(-5deg)",
              opacity: isInViewBox ? 1 : 0,
              transition:
                "transform 850ms cubic-bezier(.22,.61,.36,1), opacity 850ms ease",
            }}
          />

          <div className={cx("imageFrame")} />
        </div>
      </header>

      <main className={cx("container")}>
        {/* ================= RSVP ================= */}
        <motion.section
          className={cx("sectionCard", "rsvpCard")}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={revealTransition}
        >
          <div className={cx("cardTopOrnament")}>✦</div>

          <span className={cx("sectionEyebrow")}>
            WEDDING INVITATION
          </span>

          <p className={cx("invitationText")}>Trân trọng kính mời</p>

          <h2 className={cx("guestName")}>{name}</h2>

          <p className={cx("invitationDescription")}>
            Rất mong bạn dành thời gian đến chung vui cùng chúng mình.
          </p>

          <div className={cx("ornamentDivider")}>
            <span />
            <i>❧</i>
            <span />
          </div>

          <h3 className={cx("fieldTitle")}>BẠN LÀ KHÁCH MỜI</h3>

          <div className={cx("sideOptions")}>
            <label
              className={cx("selectTile", {
                selected: side === "groom",
                locked: rsvpSaved,
              })}
            >
              <input
                type="radio"
                name="guest-side"
                value="groom"
                checked={side === "groom"}
                disabled={rsvpSaved}
                onChange={() => setSide("groom")}
              />

              <span className={cx("radioMark")} />
              <span>Khách nhà trai</span>
            </label>

            <label
              className={cx("selectTile", {
                selected: side === "bride",
                locked: rsvpSaved,
              })}
            >
              <input
                type="radio"
                name="guest-side"
                value="bride"
                checked={side === "bride"}
                disabled={rsvpSaved}
                onChange={() => setSide("bride")}
              />

              <span className={cx("radioMark")} />
              <span>Khách nhà gái</span>
            </label>
          </div>

          <h3 className={cx("fieldTitle", "attendanceHeading")}>
            BẠN SẼ THAM DỰ CHỨ?
          </h3>

          <div className={cx("attendanceOptions")}>
            <label
              className={cx("attendanceTile", {
                selected: willArrive === "yes",
                locked: rsvpSaved,
              })}
            >
              <input
                type="radio"
                name="attendance"
                value="yes"
                checked={willArrive === "yes"}
                disabled={rsvpSaved}
                onChange={() => setWillArrive("yes")}
              />

              <span className={cx("radioMark")} />
              <span className={cx("attendanceText")}>
                Sẽ đến dự tiệc
              </span>
              <span className={cx("attendanceSymbol")}>♥</span>
            </label>

            <label
              className={cx("attendanceTile", {
                selected: willArrive === "no",
                locked: rsvpSaved,
              })}
            >
              <input
                type="radio"
                name="attendance"
                value="no"
                checked={willArrive === "no"}
                disabled={rsvpSaved}
                onChange={() => setWillArrive("no")}
              />

              <span className={cx("radioMark")} />
              <span className={cx("attendanceText")}>
                Không thể đến dự
              </span>
              <span className={cx("attendanceSymbol")}>♡</span>
            </label>

            <label
              className={cx("attendanceTile", {
                selected: willArrive === "or",
                locked: rsvpSaved,
              })}
            >
              <input
                type="radio"
                name="attendance"
                value="or"
                checked={willArrive === "or"}
                disabled={rsvpSaved}
                onChange={() => setWillArrive("or")}
              />

              <span className={cx("radioMark")} />
              <span className={cx("attendanceText")}>
                Không biết
              </span>
              <span className={cx("attendanceSymbol")}>✧</span>
            </label>
          </div>

          <button
            type="button"
            className={cx("primaryButton", "confirmButton")}
            disabled={rsvpSending || rsvpSaved}
            onClick={handleConfirmAttendance}
          >
            {rsvpSending
              ? "ĐANG GỬI XÁC NHẬN..."
              : rsvpSaved
                ? "ĐÃ XÁC NHẬN THAM DỰ"
                : "XÁC NHẬN THAM DỰ"}

            {renderIcon(willArrive)}
          </button>

          {rsvpSaved && (
            <p className={cx("successMessage")}>
              Cảm ơn bạn đã phản hồi. Hẹn gặp bạn trong ngày vui!
            </p>
          )}
        </motion.section>

        {/* ================= LỜI CHÚC ================= */}
        <motion.section
          className={cx("sectionCard", "wishCard")}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={revealTransition}
        >
          <div className={cx("cardTopOrnament")}>✦</div>

          <span className={cx("sectionEyebrow")}>
            A MESSAGE FROM YOU
          </span>

          <h2 className={cx("sectionTitle")}>Gửi lời chúc</h2>

          <p className={cx("sectionDescription")}>
            Những lời chúc yêu thương sẽ là món quà ý nghĩa dành cho chúng mình.
          </p>

          <div className={cx("ornamentDivider")}>
            <span />
            <i>❧</i>
            <span />
          </div>

          <div className={cx("wishEditor")}>
            <div className={cx("ideasArea")}>
              <button
                type="button"
                className={cx("ideasButton")}
                onClick={() => setOpenIdeas((value) => !value)}
                aria-expanded={openIdeas}
              >
                <span>✦</span>
                Wish ideas
                <span
                  className={cx("ideasArrow", {
                    open: openIdeas,
                  })}
                >
                  ⌄
                </span>
              </button>

              <AnimatePresence>
                {openIdeas && (
                  <>
                    <div
                      className={cx("ideasBackdrop")}
                      onClick={() => setOpenIdeas(false)}
                    />

                    <motion.div
                      className={cx("ideasPanel")}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {WISH_IDEAS.map((sentence, index) => (
                        <button
                          type="button"
                          key={`${index}-${sentence}`}
                          className={cx("ideaItem")}
                          onClick={() => pick(sentence)}
                        >
                          <span>✦</span>
                          {sentence}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <textarea
              className={cx("wishTextarea")}
              placeholder="Viết lời chúc của bạn tại đây..."
              value={wish}
              maxLength={300}
              onChange={(event) => {
                setWish(event.target.value);
                setWishSent(false);
              }}
            />

            <div className={cx("textareaFooter")}>
              <span>Thank you!</span>

              <span
                className={cx("characterCount", {
                  overLimit: wish.length >= 300,
                })}
              >
                {wish.length}/300
              </span>
            </div>

            <button
              type="button"
              className={cx("primaryButton", "wishButton")}
              disabled={wishSending}
              onClick={handleSendWish}
            >
              {wishSending
                ? "ĐANG GỬI LỜI CHÚC..."
                : "GỬI LỜI CHÚC"}

              <span>♡</span>
            </button>

            {wishSent && (
              <p className={cx("successMessage")}>
                Cảm ơn bạn đã gửi lời chúc yêu thương!
              </p>
            )}
          </div>
        </motion.section>

        {/* ================= XEM LỜI CHÚC ================= */}
        <motion.div
          className={cx("viewWishesWrap")}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: false,
            amount: 0.1,
          }}
          transition={revealTransition}
        >
          <button
            type="button"
            className={cx("viewWishesButton")}
            onClick={() =>
              router.push(`/wish?name=${encodeURIComponent(name)}`)
            }
          >
            <span className={cx("bookIcon")}>❧</span>
            <span>XEM LỜI CHÚC</span>
            <span className={cx("bookIcon")}>❧</span>
          </button>
        </motion.div>

        {/* ================= QUÀ MỪNG CƯỚI ================= */}
        <motion.section
          className={cx("giftCard")}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: false,
            amount: 0.2,
          }}
          transition={revealTransition}
        >
          <div className={cx("giftIconWrap")}>
            <FaGift className={cx("giftIcon")} />
          </div>

          <span className={cx("sectionEyebrow")}>
            A WEDDING GIFT
          </span>

          <h2 className={cx("giftTitle")}>Quà mừng cưới</h2>

          <p className={cx("giftDescription")}>
            Sự hiện diện và những lời chúc của bạn đã là món quà quý giá
            đối với chúng mình.
          </p>

          <button
            type="button"
            className={cx("giftButton")}
            onClick={() => setIsOpenGift(true)}
          >
            <FaGift />
            <span>GỬI QUÀ MỪNG CƯỚI</span>
          </button>
        </motion.section>
      </main>

      <Confetti active={active} config={configConfetti} />

      {isOpenGift && (
        <GiftModal onClose={() => setIsOpenGift(false)} />
      )}
    </div>
  );
}

export default GuestBook;
