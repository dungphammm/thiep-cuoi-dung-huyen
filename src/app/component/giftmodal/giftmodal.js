"use client";
import { useState } from "react";
import Gift from "../gift";

const btn = { display: "block", width: "100%", margin: "12px 0", padding: "15px", borderRadius: 30, border: "1px solid #62050e", background: "#62050e", color: "#fff", fontSize: 16, letterSpacing: ".12em", textTransform: "uppercase", cursor: "pointer" };

export default function GiftModal({ onClose }) {
  const [who, setWho] = useState(null);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(20,8,6,.72)", backdropFilter: "blur(4px)", display: "grid", placeItems: "center", padding: 16, overflowY: "auto" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "min(92vw,440px)", maxHeight: "92vh", overflowY: "auto", background: "#f7f1e6", borderRadius: 20, padding: "34px 20px 24px", textAlign: "center", color: "#3b1d12" }}>
        <button onClick={onClose} aria-label="Đóng" style={{ position: "absolute", top: 6, right: 14, fontSize: 30, background: "none", border: 0, cursor: "pointer" }}>×</button>
        {who === null ? (
          <>
            <h3 style={{ fontFamily: "'Great Vibes',cursive", fontWeight: 400, fontSize: 38, color: "#8b2a2a" }}>Gửi quà mừng cưới</h3>
            <p style={{ margin: "6px 0 18px" }}>Bạn muốn mừng cho ai?</p>
            <button style={btn} onClick={() => setWho("bride")}>Mừng Cô dâu</button>
            <button style={btn} onClick={() => setWho("groom")}>Mừng Chú rể</button>
          </>
        ) : (
          <>
            <Gift hasNav={false} initial={who} />
            <button style={{ ...btn, background: "transparent", color: "#62050e" }} onClick={() => setWho(null)}>← Chọn lại</button>
          </>
        )}
      </div>
    </div>
  );
}
