import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import {
  MdSearch,
  MdChevronLeft,
  MdChevronRight,
  MdContentCopy,
  MdSupportAgent,
  MdPerson,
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

function initials(u) {
  return (u?.fullName || u?.email || "U").charAt(0).toUpperCase();
}

function StatusPill({ status }) {
  const isOpen = status === "OPEN";
  return (
    <span
      style={{
        fontSize: "0.6rem",
        fontWeight: 800,
        padding: "2px 8px",
        borderRadius: 999,
        background: isOpen ? "rgba(34,197,94,0.1)" : "rgba(107,114,128,0.12)",
        color: isOpen ? "#16a34a" : "var(--text-muted)",
        border: `1px solid ${
          isOpen ? "rgba(34,197,94,0.25)" : "var(--border)"
        }`,
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}
    >
      {status || "OPEN"}
    </span>
  );
}

export default function AdminAISupportSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 15;
  const searchTimer = useRef(null);

  // Selected session detail
  const [selectedSession, setSelectedSession] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchSessions = async (q = search, p = page, st = statusFilter) => {
    setLoading(true);
    try {
      const params = { page: p, limit };
      if (q.trim()) params.search = q.trim();
      if (st) params.status = st;
      const r = await api.get("/ai-support/sessions", { params });
      const d = r.data.data || {};
      setSessions(d.items || []);
      setTotal(d.total || 0);
      setTotalPages(Math.max(1, d.pages || Math.ceil((d.total || 0) / limit)));
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to load chat support sessions"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => fetchSessions(val, 1, statusFilter), 400);
  };

  const handleStatusChange = (st) => {
    setStatusFilter(st);
    setPage(1);
    fetchSessions(search, 1, st);
  };

  const handlePage = (p) => {
    setPage(p);
    fetchSessions(search, p, statusFilter);
  };

  const openSession = async (sessionId) => {
    setDetailLoading(true);
    setSelectedSession({ id: sessionId, messages: [], user: null });
    try {
      const r = await api.get(`/ai-support/sessions/${sessionId}`);
      setSelectedSession(r.data.data);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to load session details"
      );
      setSelectedSession(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const copyId = (val) => {
    navigator.clipboard?.writeText(val);
    toast.success("Copied ID");
  };

  return (
    <>
      <div className="admin_section" style={{ marginBottom: 0 }}>
        <div className="admin_section_header">
          <span className="admin_section_title">AI Chat Support Sessions</span>
          <span className="admin_section_count">{total}</span>
        </div>

        {/* Search + Status Filter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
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
              placeholder="Search by user name, email, user ID, or session ID…"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
            {loading && (
              <div
                className="page_loader_spinner"
                style={{
                  width: 14,
                  height: 14,
                  position: "absolute",
                  right: 11,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
            )}
          </div>

          <div style={{ display: "flex", gap: 6 }}>
            {[
              { label: "All", value: "" },
              { label: "Open", value: "OPEN" },
              { label: "Closed", value: "CLOSED" },
            ].map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.label}
                  onClick={() => handleStatusChange(opt.value)}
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

        {/* Sessions List */}
        {!loading && sessions.length === 0 ? (
          <div className="admin_empty">
            <p style={{ margin: 0, fontSize: "0.82rem" }}>
              No AI support sessions found.
            </p>
          </div>
        ) : (
          <div className="admin_drawer_list">
            {sessions.map((s) => {
              const u = s.user || {};
              const lastMsg = s.messages?.[0];
              return (
                <div
                  key={s.id}
                  className="admin_drawer_row"
                  style={{ cursor: "pointer", alignItems: "flex-start" }}
                  onClick={() => openSession(s.id)}
                >
                  {u.image ? (
                    <img
                      src={u.image}
                      alt={u.fullName || ""}
                      className="admin_drawer_avatar"
                      style={{ objectFit: "cover", padding: 0 }}
                    />
                  ) : (
                    <div className="admin_drawer_avatar">{initials(u)}</div>
                  )}

                  <div className="admin_drawer_info" style={{ minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                      }}
                    >
                      <div className="admin_drawer_name">
                        {u.fullName || "Unknown User"}
                      </div>
                      <StatusPill status={s.status} />
                    </div>
                    <div className="admin_drawer_sub" style={{ marginBottom: 4 }}>
                      {u.email || "—"}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "var(--text-muted)",
                        fontFamily: "monospace",
                        marginBottom: 4,
                      }}
                    >
                      User ID: {u.id || "—"}
                    </div>
                    {lastMsg && (
                      <div
                        style={{
                          fontSize: "0.74rem",
                          color: "var(--text-body)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <strong>{lastMsg.role === "user" ? "User:" : "AI:"}</strong>{" "}
                        {lastMsg.content}
                      </div>
                    )}
                    <div
                      style={{
                        fontSize: "0.68rem",
                        color: "var(--text-muted)",
                        marginTop: 4,
                        display: "flex",
                        gap: 10,
                      }}
                    >
                      <span>{s._count?.messages ?? s.messages?.length ?? 0} messages</span>
                      <span>·</span>
                      <span>{fmtDt(s.updatedAt || s.createdAt)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginTop: 16,
            }}
          >
            <button
              className="biz_icon_btn"
              onClick={() => handlePage(page - 1)}
              disabled={page <= 1}
            >
              <MdChevronLeft size={16} />
            </button>
            <span
              style={{
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                fontWeight: 600,
              }}
            >
              Page {page} of {totalPages}
            </span>
            <button
              className="biz_icon_btn"
              onClick={() => handlePage(page + 1)}
              disabled={page >= totalPages}
            >
              <MdChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Session Detail Drawer */}
      {selectedSession && (
        <Drawer
          isOpen
          onClose={() => setSelectedSession(null)}
          title={selectedSession.user?.fullName || "Support Session"}
          description={`Session #${selectedSession.id?.slice(0, 8).toUpperCase()}`}
          width={560}
        >
          {detailLoading ? (
            <div
              className="page_loader_spinner"
              style={{ width: 24, height: 24, margin: "40px auto" }}
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* User Details Card */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: 14,
                  borderRadius: 12,
                  background: "var(--bg-active)",
                  border: "1px solid rgba(203,108,220,0.2)",
                }}
              >
                {selectedSession.user?.image ? (
                  <img
                    src={selectedSession.user.image}
                    alt={selectedSession.user.fullName || ""}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid var(--accent)",
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: "var(--accent)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {initials(selectedSession.user)}
                  </div>
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 2,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 800,
                        color: "var(--text-heading)",
                      }}
                    >
                      {selectedSession.user?.fullName || "Unknown User"}
                    </span>
                    <StatusPill status={selectedSession.status} />
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      wordBreak: "break-all",
                      marginBottom: 4,
                    }}
                  >
                    {selectedSession.user?.email || "—"}
                  </div>
                  {selectedSession.user?.id && (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: "0.7rem",
                        fontFamily: "monospace",
                        color: "var(--text-body)",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        borderRadius: 6,
                        padding: "2px 8px",
                      }}
                    >
                      <span>ID: {selectedSession.user.id}</span>
                      <button
                        onClick={() => copyId(selectedSession.user.id)}
                        title="Copy User ID"
                        style={{
                          background: "none",
                          border: "none",
                          padding: 0,
                          cursor: "pointer",
                          color: "var(--accent)",
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        <MdContentCopy size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {(!selectedSession.messages ||
                  selectedSession.messages.length === 0) ? (
                  <div className="admin_empty">
                    <p style={{ margin: 0, fontSize: "0.82rem" }}>
                      No messages in this session.
                    </p>
                  </div>
                ) : (
                  selectedSession.messages.map((m) => {
                    const isUser = m.role === "user";
                    return (
                      <div
                        key={m.id}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: isUser ? "flex-end" : "flex-start",
                        }}
                      >
                        <div
                          style={{
                            maxWidth: "85%",
                            padding: "10px 14px",
                            borderRadius: 12,
                            background: isUser
                              ? "var(--accent)"
                              : "var(--bg-hover)",
                            color: isUser ? "#fff" : "var(--text-body)",
                            border: isUser ? "none" : "1px solid var(--border)",
                            fontSize: "0.8rem",
                            lineHeight: 1.45,
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                              fontSize: "0.66rem",
                              fontWeight: 800,
                              opacity: isUser ? 0.9 : 0.7,
                              marginBottom: 4,
                              textTransform: "uppercase",
                            }}
                          >
                            {isUser ? (
                              <MdPerson size={12} />
                            ) : (
                              <MdSupportAgent size={12} />
                            )}
                            <span>{isUser ? "User" : "AI Assistant"}</span>
                          </div>
                          {m.content}
                        </div>
                        <span
                          style={{
                            fontSize: "0.64rem",
                            color: "var(--text-muted)",
                            marginTop: 3,
                            padding: "0 4px",
                          }}
                        >
                          {fmtDt(m.createdAt)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </Drawer>
      )}
    </>
  );
}

