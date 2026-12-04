"use client";
import { useEffect, useMemo, useState } from "react";
import { WISH_API_LINK } from "@/app/configs/ui";

// TODO: đổi mật khẩu (hoặc đặt biến môi trường NEXT_PUBLIC_ADMIN_PASS trên Vercel)
const PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || "dunghuyen";
const norm = (s) => (s || "").trim().toLowerCase();
const card = { background: "#fff", borderRadius: 14, padding: 18, margin: "14px 0", boxShadow: "0 4px 20px rgba(0,0,0,.08)" };
const btn = { padding: "8px 16px", borderRadius: 20, border: "1px solid #62050e", background: "#62050e", color: "#fff", cursor: "pointer" };

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState("");
  const [text, setText] = useState("");
  const [guests, setGuests] = useState([]);
  const [wishes, setWishes] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { setGuests(JSON.parse(localStorage.getItem("guests") || "[]")); } catch (e) {}
  }, []);
  const load = () => fetch(WISH_API_LINK).then((r) => r.json()).then(setWishes).catch(() => setMsg("Chưa đọc được dữ liệu lời chúc (kiểm tra WISH_API_LINK)"));
  useEffect(() => { if (ok) load(); }, [ok]);

  const base = typeof window !== "undefined" ? window.location.origin : "";
  const link = (n) => `${base}/?name=${encodeURIComponent(n)}`;
  const generate = () => {
    const names = [...new Set(text.split("\n").map((s) => s.trim()).filter(Boolean))];
    const all = [...new Set([...guests, ...names])];
    setGuests(all); localStorage.setItem("guests", JSON.stringify(all)); setText("");
  };
  const copy = (s) => navigator.clipboard.writeText(s).then(() => setMsg("Đã sao chép"));
  const clearAll = () => { if (confirm("Xóa toàn bộ danh sách khách đã tạo?")) { setGuests([]); localStorage.removeItem("guests"); } };

  const stats = useMemo(() => {
    const by = {}; wishes.forEach((w) => { by[norm(w.name)] = w; });
    const rs = Object.values(by);
    return {
      yes: rs.filter((w) => w.isAttend === "yes"), no: rs.filter((w) => w.isAttend === "no"), or: rs.filter((w) => w.isAttend === "or"),
      groom: rs.filter((w) => w.side === "groom").length, bride: rs.filter((w) => w.side === "bride").length,
      pending: guests.filter((g) => !by[norm(g)]),
    };
  }, [wishes, guests]);

  if (!ok) return (
    <div style={{ padding: 40, maxWidth: 360, margin: "0 auto", fontSize: 16 }}>
      <h2>Admin</h2>
      <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Mật khẩu" style={{ width: "100%", padding: 10, margin: "12px 0" }} />
      <button style={btn} onClick={() => (pw === PASS ? setOk(true) : alert("Sai mật khẩu"))}>Vào</button>
    </div>
  );
  const label = { yes: "Sẽ đến", no: "Không đến", or: "Chưa chắc" };
  return (
    <div style={{ padding: 20, maxWidth: 820, margin: "0 auto", fontSize: 15, background: "#f7f1e6", minHeight: "100vh" }}>
      <h2>Admin thiệp cưới Dũng & Huyền</h2>
      {msg && <p style={{ color: "#62050e" }}>{msg}</p>}

      <div style={card}>
        <h3>Thống kê</h3>
        <p>Đã mời: <b>{guests.length}</b> · Đã phản hồi: <b>{stats.yes.length + stats.no.length + stats.or.length}</b> · Chưa phản hồi: <b>{stats.pending.length}</b></p>
        <p>Sẽ đến: <b style={{ color: "green" }}>{stats.yes.length}</b> · Không đến: <b style={{ color: "#b00" }}>{stats.no.length}</b> · Chưa chắc: <b>{stats.or.length}</b></p>
        <p>Nhà trai: <b>{stats.groom}</b> · Nhà gái: <b>{stats.bride}</b> <button style={{ ...btn, marginLeft: 12 }} onClick={load}>Tải lại</button></p>
        {stats.pending.length > 0 && <p><b>Chưa phản hồi:</b> {stats.pending.join(", ")}</p>}
      </div>

      <div style={card}>
        <h3>Tạo link mời hàng loạt (mỗi dòng một tên)</h3>
        <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder={"Cô Lan\nAnh Minh\nChị Hoa"} style={{ width: "100%", padding: 10 }} />
        <button style={btn} onClick={generate}>Tạo link</button>{" "}
        {guests.length > 0 && <button style={{ ...btn, background: "#fff", color: "#62050e" }} onClick={() => copy(guests.map((g) => `${g}: ${link(g)}`).join("\n"))}>Sao chép tất cả</button>}{" "}
        {guests.length > 0 && <button style={{ ...btn, background: "#fff", color: "#62050e" }} onClick={clearAll}>Xóa danh sách</button>}
        {guests.map((g) => (
          <div key={g} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #eee" }}>
            <b style={{ minWidth: 110 }}>{g}</b>
            <span style={{ flex: 1, wordBreak: "break-all", fontSize: 13 }}>{link(g)}</span>
            <button style={btn} onClick={() => copy(link(g))}>Copy</button>
          </div>
        ))}
        <p style={{ fontSize: 13, opacity: 0.7, marginTop: 10 }}>Danh sách khách lưu trên trình duyệt bạn đang dùng. Hãy luôn tạo link ở cùng một máy/trình duyệt.</p>
      </div>

      <div style={card}>
        <h3>Chi tiết lời chúc ({wishes.length})</h3>
        {wishes.map((w, i) => (
          <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>
            <b>{w.name}</b> · {w.side === "groom" ? "Nhà trai" : w.side === "bride" ? "Nhà gái" : "?"} · {label[w.isAttend] || w.isAttend}
            <div style={{ opacity: 0.85 }}>{w.wish}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
