"use client";
import classNames from "classnames/bind";
import styles from "./home.module.scss";
import Invitation from "@/app/component/invitation";
import { useSearchParams } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import Profile from "@/app/component/profile";
import GuestBook from "@/app/component/guestbook";
import Album from "@/app/component/album";
import Intro from "@/app/component/intro/intro";
import PaperText from "@/app/component/paperText/paperText";
import Footer from "@/app/component/footer";
import Final from "@/app/component/final";
import { MultiContext } from "@/app/context";
import Disk from "@/app/component/disk";
import Timer from "@/app/component/timer";
import Backdrop from "@/app/component/backdrop";
import Doors from "@/app/component/doors";
import Gallery from "@/app/component/gallery";
import ScrollReveal from "@/app/component/scrollreveal/scrollreveal";
import AutoScroll from "@/app/component/autoscroll/autoscroll";
import SectionFrame from "@/app/component/sectionframe/sectionframe";
import MagicSky from "@/app/component/magicsky/magicsky";
import { preloadImages } from "@/app/helper/preload";
import WishWall from "@/app/component/wishwall";
import { galleryRows } from "@/app/configs/ui";

const cx = classNames.bind(styles);
export default function Home() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "You";
  const [stage, setStage] = useState("closed"); // closed -> card (cửa đang mở) -> done
  const { dispatch } = useContext(MultiContext);

  useEffect(() => {
    if (searchParams.get("fbclid")) {
      window.location.href = window.location.origin + "/" + "?name=" + name;
    }
  }, [searchParams]);

  useEffect(() => {
    document.body.style.overflow = stage === "done" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  // Tải và giải mã sẵn ảnh ngay khi khách còn đang ở màn cửa
  useEffect(() => preloadImages(), []);

  const openDoors = () => {
    if (stage !== "closed") return;
    setStage("card");
    setTimeout(() => setStage("done"), 2300); // cửa mở xong thì vào thiệp luôn
    dispatch({ type: "TURN_ON" }); // chạm là bật nhạc
  };

  const opened = stage !== "closed";
  return (
    <div className={cx("wrapper")} data-rv-root>
      {stage !== "done" && <Doors stage={stage} onSeal={openDoors} />}
      <Backdrop />
      <Disk />
      <ScrollReveal active={stage === "done"} />
      <AutoScroll active={stage === "done"} />
      {/* Ảnh bìa có hiệu ứng riêng nên bỏ qua hiệu ứng cuộn */}
      <div style={{ display: "contents" }} data-rv-skip>
        <Intro name={name} show={opened} />
      </div>
      {stage === "done" && <MagicSky />}
      {opened && (
        <>
          <SectionFrame eyebrow="The couple" title="Chuyện đôi mình">
            <Profile />
          </SectionFrame>
          <SectionFrame eyebrow="Love story" title="Lời yêu thương">
            <PaperText>
              “Tình cảm ấy, chẳng cần cứ phải hét to lên cho cả thế giới biết, chỉ
              cần thủ thỉ cho một người là cả thế giới của mình nghe là đủ rồi.
              Điều quan trọng nhất là đến cuối đường vẫn còn ở bên nhau, đi cạnh
              nhau, nắm tay nhau, rung động vì nhau. Cứ thế thôi là đủ rồi!”
            </PaperText>
          </SectionFrame>
          <SectionFrame eyebrow="Gallery" title="Khoảnh khắc ngọt ngào">
            <Gallery title="The Album of Love" rows={galleryRows.slice(0, 3)} />
          </SectionFrame>
          <SectionFrame eyebrow="Save the date" title="Ngày chung đôi">
            <Invitation />
          </SectionFrame>
          <SectionFrame eyebrow="Memories" title="Bên nhau mãi">
            <Gallery rows={galleryRows.slice(3)} />
          </SectionFrame>
          <SectionFrame eyebrow="Our album" title="Trao nhau yêu thương">
            <Album name={name}></Album>
          </SectionFrame>
          <SectionFrame eyebrow="Guest book" title="Gửi đến chúng mình">
            <GuestBook fName={name} />
          </SectionFrame>
          <SectionFrame eyebrow="Countdown" title="Đếm từng giây">
            <Timer />
          </SectionFrame>
          <SectionFrame eyebrow="With love" title="Lời tri ân">
            <Final />
          </SectionFrame>
          <SectionFrame eyebrow="Best wishes">
            <WishWall />
          </SectionFrame>
          <Footer />
        </>
      )}
    </div>
  );
}
