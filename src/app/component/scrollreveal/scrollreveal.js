"use client";
import { useEffect } from "react";

// =====================================================================
//  HIỆU ỨNG XUẤT HIỆN KHI CUỘN — bản NHẸ
//  • Chữ, ảnh, nút: mờ dần + trượt nhẹ. Tiêu đề thì thêm rõ nét dần. Chỉ chạy MỘT lần.
//  • Không còn áp hiệu ứng lên cả khối lớn (nguyên nhân gây giật), chỉ từng món nhỏ.
//  • Phần tử có hiệu ứng riêng được bỏ qua. Muốn bỏ qua một khu vực: thêm data-rv-skip.
// =====================================================================
const CSS = `
body .sr-hide{opacity:0;translate:0 26px;will-change:opacity,translate;
  transition:opacity .9s cubic-bezier(.22,.61,.36,1) var(--sr-d,0ms),translate .9s cubic-bezier(.22,.61,.36,1) var(--sr-d,0ms),scale .9s cubic-bezier(.22,.61,.36,1) var(--sr-d,0ms),filter .8s ease var(--sr-d,0ms)}
body .sr-img{scale:.97}
body .sr-head{filter:blur(6px)}
body .sr-off{transition:none !important}
body .sr-hide.sr-in{opacity:1;translate:0 0;scale:1;filter:none}
@media (prefers-reduced-motion:reduce){body .sr-hide{opacity:1;translate:none;scale:1;filter:none;transition:none}}
`;

const ITEMS = "h1,h2,h3,h4,h5,p,img,picture,figure,blockquote,button";

const animated = (el, root) => {
  for (let n = el; n && n !== root; n = n.parentElement) {
    const s = n.style;
    if (s && (s.transform || s.opacity || s.filter || s.position === "fixed")) return true;
    if (n.hasAttribute && n.hasAttribute("data-rv-skip")) return true;
  }
  return false;
};

export function setupReveal(root) {
  const timers = new Set(), batch = [];
  const done = (el) => { el.classList.remove("sr-hide", "sr-off", "sr-in", "sr-img", "sr-head", "sr-item"); el.style.removeProperty("--sr-d"); };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target; io.unobserve(el); el.classList.add("sr-in");
        const d = parseFloat(el.style.getPropertyValue("--sr-d")) || 0;
        const id = setTimeout(() => { done(el); timers.delete(id); }, 1300 + d); timers.add(id);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  const scan = () => {
    const counts = new Map();
    root.querySelectorAll(ITEMS).forEach((el) => {
      if (el.hasAttribute("data-rv") || animated(el, root)) return;
      const r = el.getBoundingClientRect(); if (r.width < 10 || r.height < 6) return;
      const par = el.parentElement, i = counts.get(par) || 0; counts.set(par, i + 1);
      const kind = /^H[1-5]$/.test(el.tagName) ? "sr-head" : /^(IMG|PICTURE|FIGURE)$/.test(el.tagName) ? "sr-img" : "sr-item";
      el.setAttribute("data-rv", "1"); el.classList.add("sr-hide", "sr-off", kind); batch.push(el);
      el.style.setProperty("--sr-d", Math.min(i, 4) * 90 + "ms"); io.observe(el);
    });
  };
  const flush = () => { if (!batch.length) return; void root.offsetWidth; batch.splice(0).forEach((el) => el.classList.remove("sr-off")); };
  // Chỉ quét lại khi thật sự có thẻ chữ/ảnh mới được thêm vào (đồng hồ đếm ngược đổi số mỗi giây không làm quét lại)
  const wanted = (m) => Array.from(m.addedNodes).some((n) => n.nodeType === 1 && (n.matches(ITEMS) || n.querySelector(ITEMS)));
  let t; const mo = new MutationObserver((ms) => { if (!ms.some(wanted)) return; clearTimeout(t); t = setTimeout(() => { scan(); flush(); }, 300); });
  scan(); flush(); mo.observe(root, { childList: true, subtree: true });
  return () => { clearTimeout(t); mo.disconnect(); io.disconnect(); timers.forEach(clearTimeout); };
}

export default function ScrollReveal({ active }) {
  useEffect(() => {
    if (!active) return;
    const root = document.querySelector("[data-rv-root]");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let off; const id = setTimeout(() => { off = setupReveal(root); }, 60);
    return () => { clearTimeout(id); off && off(); };
  }, [active]);
  return <style>{CSS}</style>;
}
