import { useState, useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import {
  MdSearch,
  MdRefresh,
  MdEmail,
  MdPhone,
  MdSend,
  MdCheckCircle,
  MdSchedule,
} from "react-icons/md";
import api from "../../api/axios";
import Drawer from "../../components/Drawer";

const fmtDt = (d) =>
  d
    ? new Date(d).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

function StatusPill({ status }) {
  const responded = status === "RESPONDED";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        fontSize: "0.62rem",
        fontWeight: 800,
        padding: "2px 8px",
        borderRadius: 999,
        background: responded ? "rgba(34,197,94,0.12)" : "rgba(245,158,11,0.12)",
        color: responded ? "#16a34a" : "#d97706",
        border: `1px solid ${responded ? "rgba(34,197,94,0.28)" : "rgba(245,158,11,0.28)"}`,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        flexShrink: 0,
      }}
    >
      {responded ? <MdCheckCircle size={11} /> : <MdSchedule size={11} />}
      {status || "PENDING"}
    </span>
  );
}

export default function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  const fetchMessages = async (st = statusFilter) => {
    setLoading(true);
    try {
      const params = {};
      if (st) params.status = st;
      const r = await api.get("/support", { params });
      const list = Array.isArray(r.data?.data) ? r.data.data : [];
      setMessages(list);
      if (selected) {
        const refreshed = list.find((m) => m.id === selected.id);
        if (refreshed) setSelected(refreshed);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load contact messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages("");
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return messages;
    return messages.filter((m) =>
      [m.name, m.email, m.phone, m.message]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [messages, search]);

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!selected || !replyText.trim() || sendingReply) return;

    setSendingReply(true);
    try {
      await api.post(`/support/${selected.id}/reply`, {
        message: replyText.trim(),
      });
      toast.success("Reply sent via email");
      setReplyText("");
      await fetchMessages(statusFilter);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send reply");
    } finally {
      setSendingReply(false);
    }
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
            {filtered.length} message{filtered.length === 1 ? "" : "s"}
          </span>
          <button
            className="app_btn app_btn_cancel"
            style={{
              height: 30,
              padding: "0 10px",
              fontSize: "0.72rem",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
            onClick={() => fetchMessages(statusFilter)}
          >
            <MdRefresh size={14} /> Refresh
          </button>
        </div>

        {/* Search & status filter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ position: "relative" }}>
            <MdSearch
              size={16}
              style={{
                position: "absolute",
                left: 11,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
                pointerEvents: "none",
              }}
            />
            <input
              className="modal-input"
              style={{ paddingLeft: 34, marginBottom: 0 }}
              placeholder="Search by name, email, phone, or message…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            {[
              { label: "All", value: "" },
              { label: "Pending", value: "PENDING" },
              { label: "Responded", value: "RESPONDED" },
            ].map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.label}
                  onClick={() => {
                    setStatusFilter(opt.value);
                    fetchMessages(opt.value);
                  }}
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                    background: active ? "var(--bg-active)" : "var(--bg-hover)",
                    color: active ? "var(--accent)" : "var(--text-muted)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message List */}
        {loading ? (
          <div
            className="page_loader_spinner"
            style={{ width: 22, height: 22, margin: "32px auto" }}
          />
        ) : filtered.length === 0 ? (
          <div className="admin_empty">
            <p style={{ margin: 0, fontSize: "0.82rem" }}>No contact messages found.</p>
          </div>
        ) : (
          <div className="admin_drawer_list">
            {filtered.map((m) => (
              <div
                key={m.id}
                className="admin_drawer_row"
                style={{
                  cursor: "pointer",
                  flexDirection: "column",
                  alignItems: "stretch",
                  gap: 6,
                  padding: "12px 14px",
                }}
                onClick={() => {
                  setSelected(m);
                  setReplyText("");
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontWeight: 800, fontSize: "0.86rem", color: "var(--text-heading)", flex: 1, minWidth: 0 }}>
                    {m.name || "Unknown Sender"}
                  </div>
                  <StatusPill status={m.status} />
                </div>

                <div
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  {m.email && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                      <MdEmail size={12} /> {m.email}
                    </span>
                  )}
                  {m.phone && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                      <MdPhone size={12} /> {m.phone}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-body)",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {m.message}
                </div>

                <div
                  style={{
                    fontSize: "0.68rem",
                    color: "var(--text-muted)",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <span>{m.replies?.length || 0} repl{m.replies?.length === 1 ? "y" : "ies"}</span>
                  <span>{fmtDt(m.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Detail & Reply Drawer */}
      {selected && (
        <Drawer
          isOpen
          onClose={() => setSelected(null)}
          title={selected.name || "Contact Message"}
          description={selected.email}
          width={560}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: "var(--bg-active)",
                border: "1px solid rgba(203,108,220,0.2)",
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: "0.78rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <strong style={{ fontSize: "0.95rem", color: "var(--text-heading)" }}>
                  {selected.name}
                </strong>
                <StatusPill status={selected.status} />
              </div>
              <div style={{ color: "var(--text-muted)" }}>
                Email:{" "}
                <a href={`mailto:${selected.email}`} style={{ color: "var(--accent)", fontWeight: 600 }}>
                  {selected.email}
                </a>
              </div>
              {selected.phone && (
                <div style={{ color: "var(--text-muted)" }}>
                  Phone: <strong style={{ color: "var(--text-body)" }}>{selected.phone}</strong>
                </div>
              )}
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                Received: {fmtDt(selected.createdAt)}
              </div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: "var(--bg-hover)",
                border: "1px solid var(--border)",
                fontSize: "0.86rem",
                lineHeight: 1.55,
                whiteSpace: "pre-wrap",
                color: "var(--text-body)",
              }}
            >
              {selected.message}
            </div>

            {/* Replies */}
            {selected.replies?.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: "0.74rem", fontWeight: 800, color: "var(--text-heading)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Replies ({selected.replies.length})
                </div>
                {selected.replies.map((r) => (
                  <div
                    key={r.id}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: "rgba(34,197,94,0.08)",
                      border: "1px solid rgba(34,197,94,0.22)",
                      fontSize: "0.82rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "var(--text-muted)",
                        marginBottom: 4,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <strong>{r.admin?.fullName || "Admin"}</strong>
                      <span>{fmtDt(r.createdAt)}</span>
                    </div>
                    <div style={{ whiteSpace: "pre-wrap", color: "var(--text-body)" }}>
                      {r.message}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Form */}
            <form onSubmit={handleSendReply} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: "0.74rem", fontWeight: 800, color: "var(--text-heading)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Send Email Reply
              </label>
              <textarea
                className="modal-input"
                rows={4}
                style={{ resize: "vertical", marginBottom: 0, fontFamily: "inherit" }}
                placeholder={`Write a reply to ${selected.name}…`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                required
              />
              <button
                type="submit"
                className="app_btn app_btn_confirm"
                style={{
                  height: 38,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontWeight: 700,
                }}
                disabled={sendingReply || !replyText.trim()}
              >
                <MdSend size={15} />
                {sendingReply ? "Sending…" : "Send Reply"}
              </button>
            </form>
          </div>
        </Drawer>
      )}
    </>
  );
}
