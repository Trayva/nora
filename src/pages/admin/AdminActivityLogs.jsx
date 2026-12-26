import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import {
  MdSearch,
  MdChevronLeft,
  MdChevronRight,
  MdRefresh,
  MdContentCopy,
  MdDeleteSweep,
  MdLock,
  MdPublic,
  MdErrorOutline,
  MdSpeed,
  MdHttp,
  MdPerson,
  MdDataObject,
  MdExpandMore,
  MdExpandLess,
  MdLayers,
  MdDownload,
} from "react-icons/md";
import api from "../../api/axios";
import Drawer from "../../components/Drawer";

export const fmtDt = (d) =>
  d
    ? new Date(d).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    : "—";

const METHOD_STYLES = {
  GET: { bg: "rgba(59,130,246,0.12)", color: "#3b82f6", border: "rgba(59,130,246,0.3)" },
  POST: { bg: "rgba(16,185,129,0.12)", color: "#10b981", border: "rgba(16,185,129,0.3)" },
  PUT: { bg: "rgba(245,158,11,0.12)", color: "#f59e0b", border: "rgba(245,158,11,0.3)" },
  PATCH: { bg: "rgba(139,92,246,0.12)", color: "#8b5cf6", border: "rgba(139,92,246,0.3)" },
  DELETE: { bg: "rgba(239,68,68,0.12)", color: "#ef4444", border: "rgba(239,68,68,0.3)" },
};

export function MethodBadge({ method }) {
  const s = METHOD_STYLES[method] || METHOD_STYLES.GET;
  return (
    <span
      style={{
        fontSize: "0.62rem",
        fontWeight: 800,
        padding: "2px 7px",
        borderRadius: 6,
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        fontFamily: "monospace",
        letterSpacing: "0.04em",
        flexShrink: 0,
      }}
    >
      {method}
    </span>
  );
}

export function StatusBadge({ code }) {
  const n = Number(code);
  let style = { bg: "rgba(107,114,128,0.12)", color: "var(--text-muted)", border: "var(--border)" };
  if (n >= 200 && n < 300) {
    style = { bg: "rgba(34,197,94,0.12)", color: "#16a34a", border: "rgba(34,197,94,0.28)" };
  } else if (n >= 300 && n < 400) {
    style = { bg: "rgba(59,130,246,0.12)", color: "#3b82f6", border: "rgba(59,130,246,0.28)" };
  } else if (n >= 400 && n < 500) {
    style = { bg: "rgba(245,158,11,0.12)", color: "#d97706", border: "rgba(245,158,11,0.28)" };
  } else if (n >= 500) {
    style = { bg: "rgba(239,68,68,0.12)", color: "#ef4444", border: "rgba(239,68,68,0.28)" };
  }
  return (
    <span
      style={{
        fontSize: "0.64rem",
        fontWeight: 800,
        padding: "2px 7px",
        borderRadius: 999,
        background: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        fontFamily: "monospace",
        flexShrink: 0,
      }}
    >
      {code}
    </span>
  );
}

export function JsonBlock({ title, data, onCopy }) {
  const isEmpty =
    data === null ||
    data === undefined ||
    (typeof data === "object" && Object.keys(data).length === 0);

  return (
    <div
      style={{
        background: "var(--bg-hover)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-card)",
        }}
      >
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            color: "var(--text-heading)",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          <MdDataObject size={14} style={{ color: "var(--accent)" }} />
          {title}
        </span>
        {!isEmpty && (
          <button
            onClick={() => onCopy(JSON.stringify(data, null, 2), title)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--accent)",
              fontSize: "0.68rem",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: 0,
            }}
          >
            <MdContentCopy size={12} /> Copy
          </button>
        )}
      </div>
      {isEmpty ? (
        <div
          style={{
            padding: "10px 12px",
            fontSize: "0.74rem",
            color: "var(--text-muted)",
            fontStyle: "italic",
          }}
        >
          Empty
        </div>
      ) : (
        <pre
          style={{
            margin: 0,
            padding: 12,
            fontSize: "0.7rem",
            lineHeight: 1.45,
            fontFamily: "monospace",
            color: "var(--text-body)",
            overflowX: "auto",
            maxHeight: 280,
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

export function StatMini({ label, value, color, icon: Icon }) {
  return (
    <div
      style={{
        flex: "1 1 110px",
        padding: "10px 12px",
        borderRadius: 10,
        background: "var(--bg-hover)",
        border: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        gap: 9,
        minWidth: 0,
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          background: `${color}18`,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={15} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: "0.95rem",
            fontWeight: 800,
            color: "var(--text-heading)",
            lineHeight: 1.15,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontSize: "0.65rem",
            color: "var(--text-muted)",
            fontWeight: 600,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

function getActorKey(log) {
  if (log.userId) return `user:${log.userId}`;
  if (log.userEmail) return `email:${log.userEmail.toLowerCase()}`;
  if (log.ip) return `guest:${log.ip}`;
  return "guest:unknown";
}

export function groupSequentialLogs(logs) {
  if (!logs || logs.length === 0) return [];
  const groups = [];

  for (const log of logs) {
    const actorKey = getActorKey(log);
    const ts = new Date(log.createdAt).getTime();
    const current = groups[groups.length - 1];

    if (current && current.actorKey === actorKey) {
      current.items.push(log);
      if (ts < current.oldestTs) current.oldestTs = ts;
      if (ts > current.newestTs) current.newestTs = ts;
      current.totalDurationMs += Number(log.durationMs || 0);
      if (log.statusCode >= 400) current.errorCount += 1;
    } else {
      groups.push({
        key: `${actorKey}-${log.id}`,
        actorKey,
        actor: log,
        items: [log],
        oldestTs: ts,
        newestTs: ts,
        totalDurationMs: Number(log.durationMs || 0),
        errorCount: log.statusCode >= 400 ? 1 : 0,
      });
    }
  }

  return groups;
}

export function LogRow({ log, onClick, compact = false, stepIndex = null, deltaMs = null }) {
  return (
    <div
      className="admin_drawer_row"
      style={{
        cursor: "pointer",
        flexDirection: "column",
        alignItems: "stretch",
        gap: compact ? 4 : 6,
        padding: compact ? "8px 10px" : "10px 12px",
        background: compact ? "var(--bg-card)" : undefined,
      }}
      onClick={onClick}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        {stepIndex !== null && (
          <span
            style={{
              fontSize: "0.62rem",
              fontWeight: 800,
              color: "var(--accent)",
              background: "var(--bg-active)",
              borderRadius: 999,
              width: 18,
              height: 18,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {stepIndex}
          </span>
        )}
        <MethodBadge method={log.method} />
        <StatusBadge code={log.statusCode} />
        <span
          style={{
            fontSize: compact ? "0.74rem" : "0.78rem",
            fontWeight: 700,
            color: "var(--text-heading)",
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flex: 1,
            minWidth: 0,
          }}
        >
          {log.path}
        </span>
        {deltaMs !== null && deltaMs > 0 && (
          <span
            style={{
              fontSize: "0.62rem",
              color: "var(--accent)",
              fontFamily: "monospace",
              flexShrink: 0,
              opacity: 0.9,
            }}
            title="Time since previous request in sequence"
          >
            +{deltaMs}ms
          </span>
        )}
        <span
          style={{
            fontSize: "0.68rem",
            color: "var(--text-muted)",
            fontFamily: "monospace",
            flexShrink: 0,
          }}
        >
          {log.durationMs}ms
        </span>
      </div>

      {!compact && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            flexWrap: "wrap",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
                fontWeight: 700,
                color: log.isAuthenticated ? "#10b981" : "#8b5cf6",
              }}
            >
              {log.isAuthenticated ? <MdLock size={11} /> : <MdPublic size={11} />}
              {log.isAuthenticated
                ? log.userName || log.userEmail || log.userId?.slice(0, 8)
                : "Guest"}
            </span>
            {log.userEmail && log.userName && (
              <span style={{ opacity: 0.85 }}>{log.userEmail}</span>
            )}
            {log.ip && (
              <span style={{ fontFamily: "monospace", opacity: 0.85 }}>
                IP: {log.ip}
              </span>
            )}
          </div>
          <span style={{ fontSize: "0.68rem", flexShrink: 0 }}>
            {fmtDt(log.createdAt)}
          </span>
        </div>
      )}

      {log.errorMessage && (
        <div
          style={{
            fontSize: "0.7rem",
            color: "#ef4444",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 6,
            padding: "3px 8px",
          }}
        >
          {log.errorMessage}
        </div>
      )}
    </div>
  );
}

export default function AdminActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("ALL");
  const [authFilter, setAuthFilter] = useState("ALL"); // ALL | true | false
  const [statusFilter, setStatusFilter] = useState(""); // "" | 2xx | 3xx | 4xx | 5xx
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [exporting, setExporting] = useState(null); // null | "csv" | "json"
  const [viewMode, setViewMode] = useState("grouped"); // "grouped" | "flat"
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 25;
  const searchTimer = useRef(null);

  // Selected log detail
  const [selectedLog, setSelectedLog] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Prune / delete logs modal
  const [showPruneModal, setShowPruneModal] = useState(false);
  const [pruneMode, setPruneMode] = useState("days"); // "days" | "range"
  const [pruneDays, setPruneDays] = useState("30");
  const [pruneFrom, setPruneFrom] = useState("");
  const [pruneTo, setPruneTo] = useState("");
  const [pruning, setPruning] = useState(false);

  const fetchStats = async () => {
    try {
      const r = await api.get("/activity-logs/stats");
      setStats(r.data.data);
    } catch {
      // Ignore stats error silently
    }
  };

  const buildFilterParams = (
    q = search,
    method = methodFilter,
    auth = authFilter,
    statusGroup = statusFilter,
    from = dateFrom,
    to = dateTo
  ) => {
    const params = {};
    if (q.trim()) params.search = q.trim();
    if (method && method !== "ALL") params.method = method;
    if (auth !== "ALL") params.isAuthenticated = auth;
    if (statusGroup) params.statusGroup = statusGroup;
    if (from) params.from = from;
    if (to) params.to = to;
    return params;
  };

  const fetchLogs = async (
    q = search,
    p = page,
    method = methodFilter,
    auth = authFilter,
    statusGroup = statusFilter,
    from = dateFrom,
    to = dateTo
  ) => {
    setLoading(true);
    try {
      const params = {
        page: p,
        limit,
        ...buildFilterParams(q, method, auth, statusGroup, from, to),
      };
      const r = await api.get("/activity-logs", { params });
      const d = r.data.data || {};
      setLogs(d.items || []);
      setTotal(d.total || 0);
      setTotalPages(Math.max(1, d.pages || Math.ceil((d.total || 0) / limit)));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load activity logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchLogs();
  }, []);

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(
      () => fetchLogs(val, 1, methodFilter, authFilter, statusFilter, dateFrom, dateTo),
      350
    );
  };

  const applyFilter = (
    nextMethod,
    nextAuth,
    nextStatus,
    nextFrom = dateFrom,
    nextTo = dateTo
  ) => {
    setMethodFilter(nextMethod);
    setAuthFilter(nextAuth);
    setStatusFilter(nextStatus);
    setDateFrom(nextFrom);
    setDateTo(nextTo);
    setPage(1);
    fetchLogs(search, 1, nextMethod, nextAuth, nextStatus, nextFrom, nextTo);
  };

  const handlePage = (p) => {
    setPage(p);
    fetchLogs(search, p, methodFilter, authFilter, statusFilter, dateFrom, dateTo);
  };

  const handleRefresh = () => {
    fetchStats();
    fetchLogs(search, page, methodFilter, authFilter, statusFilter, dateFrom, dateTo);
  };

  const handleExport = async (format = "csv") => {
    setExporting(format);
    try {
      const params = {
        format,
        ...buildFilterParams(),
      };
      const res = await api.get("/activity-logs/export", {
        params,
        responseType: "blob",
      });
      const blob = new Blob([res.data], {
        type: format === "json" ? "application/json" : "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const fromLabel = dateFrom || "start";
      const toLabel = dateTo || "now";
      a.href = url;
      a.download = `activity-logs_${fromLabel}_to_${toLabel}.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(`Exported activity logs (${format.toUpperCase()})`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to export activity logs");
    } finally {
      setExporting(null);
    }
  };

  const openPruneModal = () => {
    setPruneMode(dateFrom || dateTo ? "range" : "days");
    setPruneFrom(dateFrom);
    setPruneTo(dateTo);
    setShowPruneModal(true);
  };

  const handleConfirmPrune = async () => {
    let params = {};
    if (pruneMode === "days") {
      const days = Number(pruneDays);
      if (pruneDays === "" || Number.isNaN(days) || days < 0) {
        return toast.error("Enter a valid number of days (0 or greater)");
      }
      params = { olderThanDays: days };
    } else {
      if (!pruneFrom && !pruneTo) {
        return toast.error("Select at least a From or To date");
      }
      if (pruneFrom) params.from = pruneFrom;
      if (pruneTo) params.to = pruneTo;
    }

    setPruning(true);
    try {
      const r = await api.delete("/activity-logs", { params });
      toast.success(r.data?.message || "Logs deleted");
      setShowPruneModal(false);
      handleRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete logs");
    } finally {
      setPruning(false);
    }
  };

  const openLogDetail = async (id) => {
    setDetailLoading(true);
    setSelectedLog({ id });
    try {
      const r = await api.get(`/activity-logs/${id}`);
      setSelectedLog(r.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load log details");
      setSelectedLog(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const copyText = (text, label = "value") => {
    navigator.clipboard?.writeText(text);
    toast.success(`Copied ${label}`);
  };

  const toggleGroup = (key) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const groupedLogs = viewMode === "grouped" ? groupSequentialLogs(logs) : [];

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Header actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              fontWeight: 600,
            }}
          >
            {total.toLocaleString()} matching event{total === 1 ? "" : "s"} · Sensitive fields redacted
          </span>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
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
              onClick={() => handleExport("csv")}
              disabled={!!exporting}
            >
              <MdDownload size={14} /> {exporting === "csv" ? "Exporting…" : "Export CSV"}
            </button>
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
              onClick={() => handleExport("json")}
              disabled={!!exporting}
            >
              <MdDownload size={14} /> {exporting === "json" ? "Exporting…" : "Export JSON"}
            </button>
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
              onClick={handleRefresh}
            >
              <MdRefresh size={14} /> Refresh
            </button>
            <button
              className="app_btn app_btn_cancel"
              style={{
                height: 30,
                padding: "0 10px",
                fontSize: "0.72rem",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                color: "#ef4444",
                borderColor: "rgba(239,68,68,0.25)",
              }}
              onClick={openPruneModal}
            >
              <MdDeleteSweep size={14} /> Delete Logs
            </button>
          </div>
        </div>

        {/* Stats strip */}
        {stats && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <StatMini
              label="Total Logs"
              value={stats.total?.toLocaleString() ?? 0}
              color="#3b82f6"
              icon={MdHttp}
            />
            <StatMini
              label="Last 24h"
              value={stats.last24h?.toLocaleString() ?? 0}
              color="#06b6d4"
              icon={MdRefresh}
            />
            <StatMini
              label="Authenticated"
              value={stats.authenticated?.toLocaleString() ?? 0}
              color="#10b981"
              icon={MdLock}
            />
            <StatMini
              label="Guest / Public"
              value={stats.unauthenticated?.toLocaleString() ?? 0}
              color="#8b5cf6"
              icon={MdPublic}
            />
            <StatMini
              label="Errors (4xx/5xx)"
              value={stats.errors?.toLocaleString() ?? 0}
              color="#ef4444"
              icon={MdErrorOutline}
            />
            <StatMini
              label="Avg Latency"
              value={`${stats.avgDurationMs ?? 0} ms`}
              color="#f59e0b"
              icon={MdSpeed}
            />
          </div>
        )}

        {/* Search & Filters */}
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
              placeholder="Search path, email, user name, user ID, IP, or error…"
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

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
            {["ALL", "GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => {
              const active = methodFilter === m;
              return (
                <button
                  key={m}
                  onClick={() => applyFilter(m, authFilter, statusFilter)}
                  style={{
                    padding: "3px 9px",
                    borderRadius: 999,
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                    background: active ? "var(--bg-active)" : "var(--bg-hover)",
                    color: active ? "var(--accent)" : "var(--text-muted)",
                  }}
                >
                  {m}
                </button>
              );
            })}

            <span style={{ width: 1, height: 16, background: "var(--border)", margin: "0 2px" }} />

            {[
              { label: "All Users", value: "ALL" },
              { label: "Auth", value: "true" },
              { label: "Guest", value: "false" },
            ].map((opt) => {
              const active = authFilter === opt.value;
              return (
                <button
                  key={opt.label}
                  onClick={() => applyFilter(methodFilter, opt.value, statusFilter)}
                  style={{
                    padding: "3px 9px",
                    borderRadius: 999,
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: `1px solid ${active ? "#10b981" : "var(--border)"}`,
                    background: active ? "rgba(16,185,129,0.12)" : "var(--bg-hover)",
                    color: active ? "#10b981" : "var(--text-muted)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}

            <span style={{ width: 1, height: 16, background: "var(--border)", margin: "0 2px" }} />

            {[
              { label: "All Status", value: "" },
              { label: "2xx", value: "2xx" },
              { label: "4xx", value: "4xx" },
              { label: "5xx", value: "5xx" },
            ].map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.label}
                  onClick={() => applyFilter(methodFilter, authFilter, opt.value)}
                  style={{
                    padding: "3px 9px",
                    borderRadius: 999,
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    border: `1px solid ${active ? "#f59e0b" : "var(--border)"}`,
                    background: active ? "rgba(245,158,11,0.12)" : "var(--bg-hover)",
                    color: active ? "#d97706" : "var(--text-muted)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}

            <span style={{ width: 1, height: 16, background: "var(--border)", margin: "0 2px" }} />

            <button
              onClick={() => setViewMode((v) => (v === "grouped" ? "flat" : "grouped"))}
              style={{
                padding: "3px 10px",
                borderRadius: 999,
                fontSize: "0.68rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                border: `1px solid ${viewMode === "grouped" ? "var(--accent)" : "var(--border)"}`,
                background: viewMode === "grouped" ? "var(--bg-active)" : "var(--bg-hover)",
                color: viewMode === "grouped" ? "var(--accent)" : "var(--text-muted)",
              }}
              title="Group consecutive requests by the same user"
            >
              <MdLayers size={12} />
              {viewMode === "grouped" ? "Grouped" : "Flat View"}
            </button>
          </div>

          {/* Date range filter */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                fontWeight: 600,
              }}
            >
              From
              <input
                type="date"
                className="modal-input"
                style={{ width: "auto", height: 30, padding: "0 8px", marginBottom: 0, fontSize: "0.72rem" }}
                value={dateFrom}
                onChange={(e) =>
                  applyFilter(methodFilter, authFilter, statusFilter, e.target.value, dateTo)
                }
              />
            </label>
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                fontWeight: 600,
              }}
            >
              To
              <input
                type="date"
                className="modal-input"
                style={{ width: "auto", height: 30, padding: "0 8px", marginBottom: 0, fontSize: "0.72rem" }}
                value={dateTo}
                onChange={(e) =>
                  applyFilter(methodFilter, authFilter, statusFilter, dateFrom, e.target.value)
                }
              />
            </label>
            {(dateFrom || dateTo) && (
              <button
                onClick={() => applyFilter(methodFilter, authFilter, statusFilter, "", "")}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--accent)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  padding: "0 4px",
                }}
              >
                Clear dates
              </button>
            )}
          </div>
        </div>

        {/* Log List */}
        {!loading && logs.length === 0 ? (
          <div className="admin_empty">
            <p style={{ margin: 0, fontSize: "0.82rem" }}>
              No activity logs found for the selected filters.
            </p>
          </div>
        ) : viewMode === "flat" ? (
          <div className="admin_drawer_list">
            {logs.map((log) => (
              <LogRow
                key={log.id}
                log={log}
                onClick={() => openLogDetail(log.id)}
              />
            ))}
          </div>
        ) : (
          <div className="admin_drawer_list">
            {groupedLogs.map((group) => {
              if (group.items.length === 1) {
                const only = group.items[0];
                return (
                  <LogRow
                    key={only.id}
                    log={only}
                    onClick={() => openLogDetail(only.id)}
                  />
                );
              }

              const isExpanded = expandedGroups.has(group.key);
              const actor = group.actor;
              const spanMs = Math.max(0, group.newestTs - group.oldestTs);
              const spanLabel =
                spanMs >= 1000 ? `${(spanMs / 1000).toFixed(1)}s` : `${spanMs}ms`;
              // Inside expanded sequence, show chronological order (oldest -> newest)
              const sequence = [...group.items].sort(
                (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
              );

              return (
                <div
                  key={group.key}
                  style={{
                    borderRadius: 12,
                    border: "1px solid rgba(203,108,220,0.28)",
                    background: "var(--bg-hover)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    onClick={() => toggleGroup(group.key)}
                    style={{
                      cursor: "pointer",
                      padding: "10px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 5,
                      background: isExpanded ? "var(--bg-active)" : "transparent",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: "0.66rem",
                          fontWeight: 800,
                          padding: "2px 8px",
                          borderRadius: 999,
                          background: "var(--accent)",
                          color: "#fff",
                          flexShrink: 0,
                        }}
                      >
                        <MdLayers size={11} />
                        {group.items.length} requests
                      </span>

                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                          fontSize: "0.76rem",
                          fontWeight: 800,
                          color: actor.isAuthenticated ? "#10b981" : "#8b5cf6",
                        }}
                      >
                        {actor.isAuthenticated ? (
                          <MdLock size={12} />
                        ) : (
                          <MdPublic size={12} />
                        )}
                        {actor.isAuthenticated
                          ? actor.userName || actor.userEmail || actor.userId?.slice(0, 8)
                          : "Guest"}
                      </span>

                      {actor.userEmail && actor.userName && (
                        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                          {actor.userEmail}
                        </span>
                      )}

                      {group.errorCount > 0 && (
                        <span
                          style={{
                            fontSize: "0.62rem",
                            fontWeight: 800,
                            padding: "1px 7px",
                            borderRadius: 999,
                            background: "rgba(239,68,68,0.12)",
                            color: "#ef4444",
                            border: "1px solid rgba(239,68,68,0.28)",
                          }}
                        >
                          {group.errorCount} error{group.errorCount === 1 ? "" : "s"}
                        </span>
                      )}

                      <span
                        style={{
                          marginLeft: "auto",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: "0.68rem",
                          fontFamily: "monospace",
                          color: "var(--text-muted)",
                        }}
                      >
                        {spanLabel} span · {group.totalDurationMs}ms
                        {isExpanded ? (
                          <MdExpandLess size={16} />
                        ) : (
                          <MdExpandMore size={16} />
                        )}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        flexWrap: "wrap",
                        fontSize: "0.68rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "monospace",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          maxWidth: "65%",
                        }}
                      >
                        {sequence.map((i) => `${i.method} ${i.path}`).join("  →  ")}
                      </span>
                      <span>
                        {actor.ip ? `IP: ${actor.ip} · ` : ""}
                        {fmtDt(group.newestTs)}
                      </span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div
                      style={{
                        padding: "8px 10px 10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        borderTop: "1px solid var(--border)",
                      }}
                    >
                      {sequence.map((item, idx) => {
                        const prevTs =
                          idx > 0
                            ? new Date(sequence[idx - 1].createdAt).getTime()
                            : null;
                        const deltaMs =
                          prevTs !== null
                            ? new Date(item.createdAt).getTime() - prevTs
                            : null;
                        return (
                          <LogRow
                            key={item.id}
                            log={item}
                            compact
                            stepIndex={idx + 1}
                            deltaMs={deltaMs}
                            onClick={() => openLogDetail(item.id)}
                          />
                        );
                      })}
                    </div>
                  )}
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
              marginTop: 8,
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

      {/* Prune / Delete Logs Modal */}
      {showPruneModal && (
        <div
          onClick={() => !pruning && setShowPruneModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: 22,
              width: "100%",
              maxWidth: 400,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div>
              <div style={{ fontSize: "1rem", fontWeight: 800, color: "#ef4444", marginBottom: 4 }}>
                Delete Activity Logs
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Permanently delete logs older than a number of days or within a specific date range.
              </div>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              {[
                { key: "days", label: "Older than N days" },
                { key: "range", label: "Date range" },
              ].map((opt) => {
                const active = pruneMode === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPruneMode(opt.key)}
                    style={{
                      flex: 1,
                      padding: "7px 10px",
                      borderRadius: 8,
                      fontSize: "0.74rem",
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

            {pruneMode === "days" ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  Delete logs older than (days)
                </label>
                <input
                  type="number"
                  min="0"
                  className="modal-input"
                  style={{ marginBottom: 0 }}
                  value={pruneDays}
                  onChange={(e) => setPruneDays(e.target.value)}
                  placeholder="e.g. 30"
                />
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {[7, 14, 30, 60, 90].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setPruneDays(String(d))}
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        border: `1px solid ${pruneDays === String(d) ? "var(--accent)" : "var(--border)"}`,
                        background: pruneDays === String(d) ? "var(--bg-active)" : "var(--bg-hover)",
                        color: pruneDays === String(d) ? "var(--accent)" : "var(--text-muted)",
                      }}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.74rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  From
                  <input
                    type="date"
                    className="modal-input"
                    style={{ marginBottom: 0 }}
                    value={pruneFrom}
                    onChange={(e) => setPruneFrom(e.target.value)}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.74rem", fontWeight: 700, color: "var(--text-heading)" }}>
                  To
                  <input
                    type="date"
                    className="modal-input"
                    style={{ marginBottom: 0 }}
                    value={pruneTo}
                    onChange={(e) => setPruneTo(e.target.value)}
                  />
                </label>
              </div>
            )}

            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button
                className="app_btn app_btn_cancel"
                style={{ flex: 1, height: 38 }}
                onClick={() => setShowPruneModal(false)}
                disabled={pruning}
              >
                Cancel
              </button>
              <button
                className="app_btn"
                style={{
                  flex: 1,
                  height: 38,
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  fontWeight: 700,
                  cursor: pruning ? "not-allowed" : "pointer",
                  opacity: pruning ? 0.7 : 1,
                }}
                onClick={handleConfirmPrune}
                disabled={pruning}
              >
                {pruning ? "Deleting…" : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Log Detail Inspector Drawer */}
      {selectedLog && (
        <Drawer
          isOpen
          onClose={() => setSelectedLog(null)}
          title="Activity Log Inspector"
          description={selectedLog.path || selectedLog.id}
          width={640}
        >
          {detailLoading ? (
            <div
              className="page_loader_spinner"
              style={{ width: 24, height: 24, margin: "40px auto" }}
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Overview Card */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: "var(--bg-active)",
                  border: "1px solid rgba(203,108,220,0.2)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <MethodBadge method={selectedLog.method} />
                  <StatusBadge code={selectedLog.statusCode} />
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 999,
                      background: selectedLog.isAuthenticated
                        ? "rgba(16,185,129,0.12)"
                        : "rgba(139,92,246,0.12)",
                      color: selectedLog.isAuthenticated ? "#10b981" : "#8b5cf6",
                    }}
                  >
                    {selectedLog.isAuthenticated ? "Authenticated" : "Unauthenticated"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontFamily: "monospace",
                      color: "var(--text-muted)",
                      marginLeft: "auto",
                    }}
                  >
                    {selectedLog.durationMs} ms · {fmtDt(selectedLog.createdAt)}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--text-heading)",
                    wordBreak: "break-all",
                  }}
                >
                  {selectedLog.originalUrl}
                </div>
                {selectedLog.errorMessage && (
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#ef4444",
                      background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      borderRadius: 8,
                      padding: "6px 10px",
                    }}
                  >
                    <strong>Error:</strong> {selectedLog.errorMessage}
                  </div>
                )}
              </div>

              {/* User & Network Metadata */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: "var(--bg-hover)",
                  border: "1px solid var(--border)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  fontSize: "0.74rem",
                }}
              >
                <div>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2, display: "flex", alignItems: "center", gap: 4 }}>
                    <MdPerson size={13} /> User
                  </div>
                  <div style={{ color: "var(--text-heading)", fontWeight: 700 }}>
                    {selectedLog.user?.fullName || selectedLog.userName || (selectedLog.isAuthenticated ? "Authenticated User" : "Guest / Unauthenticated")}
                  </div>
                  <div style={{ color: "var(--text-muted)", wordBreak: "break-all" }}>
                    {selectedLog.user?.email || selectedLog.userEmail || "—"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2 }}>
                    User ID / Roles
                  </div>
                  <div style={{ fontFamily: "monospace", color: "var(--text-body)", wordBreak: "break-all" }}>
                    {selectedLog.userId || "—"}
                  </div>
                  <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: "0.68rem" }}>
                    {selectedLog.userRoles?.length ? selectedLog.userRoles.join(", ") : "—"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2 }}>
                    Client IP
                  </div>
                  <div style={{ fontFamily: "monospace", color: "var(--text-body)" }}>
                    {selectedLog.ip || "—"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2 }}>
                    Origin
                  </div>
                  <div style={{ fontFamily: "monospace", color: "var(--text-body)", wordBreak: "break-all" }}>
                    {selectedLog.origin || "—"}
                  </div>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2 }}>
                    Referer
                  </div>
                  <div style={{ fontFamily: "monospace", color: "var(--text-body)", wordBreak: "break-all" }}>
                    {selectedLog.referer || "—"}
                  </div>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <div style={{ color: "var(--text-muted)", fontWeight: 700, marginBottom: 2 }}>
                    User-Agent
                  </div>
                  <div style={{ fontFamily: "monospace", color: "var(--text-body)", wordBreak: "break-all" }}>
                    {selectedLog.userAgent || "—"}
                  </div>
                </div>
              </div>

              <JsonBlock title="Headers (Sanitized)" data={selectedLog.headers} onCopy={copyText} />
              <JsonBlock title="Query Params" data={selectedLog.query} onCopy={copyText} />
              <JsonBlock title="Route Params" data={selectedLog.params} onCopy={copyText} />
              <JsonBlock title="Request Body (Sanitized)" data={selectedLog.body} onCopy={copyText} />
              <JsonBlock title="Response Summary (Sanitized)" data={selectedLog.responseSummary} onCopy={copyText} />
            </div>
          )}
        </Drawer>
      )}
    </>
  );
}
