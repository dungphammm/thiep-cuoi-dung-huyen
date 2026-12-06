import {
  photo, galleryRows, introSection, profileSection, invitationSection,
  albumSection, guestbookSection, finalSection,
} from "@/app/configs/ui";

// Tải lần lượt từng ảnh của thiệp (2 ảnh một lúc để không nghẽn mạng điện thoại)
export function preloadImages() {
  const wide = window.matchMedia("(min-aspect-ratio: 1/1)").matches;
  const queue = [...new Set([
    wide ? introSection.coverDesktop : introSection.coverPhone,
    ...profileSection.profiles.flatMap((p) => [p.avatar, ...p.images]),
    ...galleryRows.slice(0, 2).flat().map(photo), // chỉ nạp trước phần đầu thiệp; ảnh phía dưới tự tải khi khách cuộn tới
  ])];
  let stopped = false;
  const next = () => {
    const src = queue.shift();
    if (!src || stopped) return;
    const img = new Image();
    img.src = src;
    img.decode().catch(() => {}).finally(next);
  };
  next();
  return () => { stopped = true; };
}
