import { useState, useMemo, useRef } from "react";
import { toast } from "react-toastify";
import {
  MdUploadFile,
  MdSearch,
  MdChevronLeft,
  MdChevronRight,
  MdLock,
  MdPublic,
  MdErrorOutline,
  MdSpeed,
  MdHttp,
  MdPerson,
  MdLayers,
  MdExpandMore,
  MdExpandLess,
  MdClose,
  MdInsertDriveFile,
} from "react-icons/md";
import Drawer from "../../components/Drawer";
import {
  fmtDt,
  MethodBadge,
  StatusBadge,
  JsonBlock,
  StatMini,
  groupSequentialLogs,
  LogRow,
} from "./AdminActivityLogs";

const JSON_FIELDS = ["query", "params", "headers", "body", "responseSummary"];

function tryParseJson(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

/**
 * RFC-4180 compliant CSV parser that properly handles quoted values,
 * escaped double quotes (""), and embedded newlines inside JSON cells.
 */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\r") {
      // Skip CR (handled with LF or standalone)
      if (next !== "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      }
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((c) => c !== ""));
  if (nonEmpty.length < 2) return [];

  const headers = nonEmpty[0].map((h) => h.trim());
  return nonEmpty.slice(1).map((cols, idx) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = cols[i] ?? "";
    });
    return normalizeImportedLog(obj, idx);
  });
}

function normalizeImportedLog(raw, index = 0) {
  const rolesRaw = raw.userRoles;
  let userRoles = [];
  if (Array.isArray(rolesRaw)) {
    userRoles = rolesRaw;
  } else if (typeof rolesRaw === "string" && rolesRaw.trim()) {
    userRoles = rolesRaw
      .split("|")
      .map((r) => r.trim())
      .filter(Boolean);
  }

  const isAuthVal = raw.isAuthenticated;
  const isAuthenticated =
    isAuthVal === true ||
    isAuthVal === "true" ||
    isAuthVal === "1" ||
    Boolean(raw.userId && String(raw.userId).trim());

  const parsed = {
    id: raw.id || `imported-${index}`,
    createdAt: raw.createdAt || new Date().toISOString(),
    isAuthenticated,
    userId: raw.userId || null,
    userName: raw.userName || raw.user?.fullName || null,
    userEmail: raw.userEmail || raw.user?.email || null,
    userRoles,
    method: String(raw.method || "GET").toUpperCase(),
    path: raw.path || (raw.originalUrl ? String(raw.originalUrl).split("?")[0] : "/"),
    originalUrl: raw.originalUrl || raw.path || "/",
    statusCode: Number(raw.statusCode || 200),
    durationMs: Number(raw.durationMs || 0),
    ip: raw.ip || null,
    origin: raw.origin || null,
    referer: raw.referer || null,
    userAgent: raw.userAgent || null,
    errorMessage: raw.errorMessage || null,
    user: raw.user || null,
  };

  for (const field of JSON_FIELDS) {
    parsed[field] = tryParseJson(raw[field]);
  }

  return parsed;
}

export default function AdminImportLogs() {
  const [logs, setLogs] = useState([]);
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("ALL");
  const [authFilter, setAuthFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [viewMode, setViewMode] = useState("grouped");
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [page, setPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState(null);
  const fileInputRef = useRef(null);
  const limit = 25;

  const processFile = async (file) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["json", "csv"].includes(ext)) {
      toast.error("Please select a .json or .csv activity log file");
      return;
    }

    try {
      const text = await file.text();
      let parsed = [];

      if (ext === "json") {
        const json = JSON.parse(text);
        const list = Array.isArray(json)
          ? json
          : Array.isArray(json?.items)
            ? json.items
            : Array.isArray(json?.data)
              ? json.data
              : null;
        if (!list) {
          throw new Error("JSON file must contain an array of log entries");
        }
        parsed = list.map((item, idx) => normalizeImportedLog(item, idx));
      } else {
        parsed = parseCsv(text);
      }

      if (parsed.length === 0) {
        toast.warn("No activity log entries found in that file");
        return;
      }

      // Sort newest first to match the live Activity Logs view
      parsed.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setLogs(parsed);
      setFileName(file.name);
      setPage(1);
      setExpandedGroups(new Set());
      setSearch("");
      setMethodFilter("ALL");
      setAuthFilter("ALL");
      setStatusFilter("");
      setDateFrom("");
      setDateTo("");
      toast.success(`Loaded ${parsed.length.toLocaleString()} log entries from ${file.name}`);
    } catch (err) {
      toast.error(err?.message || "Failed to parse log file");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const clearLoaded = () => {
    setLogs([]);
    setFileName("");
    setSelectedLog(null);
    setExpandedGroups(new Set());
    setPage(1);
  };

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const fromMs = dateFrom ? new Date(dateFrom).getTime() : null;
    const toMs = dateTo ? new Date(`${dateTo}T23:59:59.999Z`).getTime() : null;

    return logs.filter((log) => {
      if (methodFilter !== "ALL" && log.method !== methodFilter) return false;
      if (authFilter === "true" && !log.isAuthenticated) return false;
      if (authFilter === "false" && log.isAuthenticated) return false;

      if (statusFilter === "2xx" && (log.statusCode < 200 || log.statusCode >= 300))
        return false;
      if (statusFilter === "4xx" && (log.statusCode < 400 || log.statusCode >= 500))
        return false;
      if (statusFilter === "5xx" && (log.statusCode < 500 || log.statusCode >= 600))
        return false;

      const ts = new Date(log.createdAt).getTime();
      if (fromMs !== null && !Number.isNaN(fromMs) && ts < fromMs) return false;
      if (toMs !== null && !Number.isNaN(toMs) && ts > toMs) return false;

      if (q) {
        const hay = [
          log.path,
          log.originalUrl,
          log.userEmail,
          log.userName,
          log.userId,
          log.ip,
          log.userAgent,
          log.errorMessage,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [logs, search, methodFilter, authFilter, statusFilter, dateFrom, dateTo]);

  const stats = useMemo(() => {
    let authenticated = 0;
    let errors = 0;
    let totalMs = 0;
    for (const l of filteredLogs) {
      if (l.isAuthenticated) authenticated++;
      if (l.statusCode >= 400) errors++;
      totalMs += Number(l.durationMs || 0);
    }
    return {
      total: filteredLogs.length,
      authenticated,
      unauthenticated: filteredLogs.length - authenticated,
      errors,
      avgDurationMs: filteredLogs.length ? Math.round(totalMs / filteredLogs.length) : 0,
    };
  }, [filteredLogs]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / limit));
  const safePage = Math.min(page, totalPages);
  const pageLogs = filteredLogs.slice((safePage - 1) * limit, safePage * limit);
  const groupedLogs = viewMode === "grouped" ? groupSequentialLogs(pageLogs) : [];

  const toggleGroup = (key) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const copyText = (text, label = "value") => {
    navigator.clipboard?.writeText(text);
    toast.success(`Copied ${label}`);
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.csv,application/json,text/csv"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        {/* Dropzone when no file is loaded */}
        {logs.length === 0 ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            style={{
              border: `2px dashed ${isDragging ? "var(--accent)" : "var(--border)"}`,
              background: isDragging ? "var(--bg-active)" : "var(--bg-hover)",
              borderRadius: 16,
              padding: "48px 24px",
              textAlign: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--bg-active)",
                color: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MdUploadFile size={28} />
            </div>
            <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--text-heading)" }}>
              Import Exported Activity Logs
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", maxWidth: 380 }}>
              Click to browse or drag &amp; drop a <strong>.json</strong> or{" "}
              <strong>.csv</strong> file exported from Activity Logs. Everything is parsed locally
              in your browser — nothing is uploaded to the database.
            </div>
          </div>
        ) : (
          <>
            {/* File banner */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                flexWrap: "wrap",
                padding: "10px 12px",
                borderRadius: 10,
                background: "var(--bg-active)",
                border: "1px solid rgba(203,108,220,0.25)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <MdInsertDriveFile size={18} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--text-heading)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {fileName}
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", flexShrink: 0 }}>
                  ({logs.length.toLocaleString()} loaded · local only)
                </span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  className="app_btn app_btn_cancel"
                  style={{
                    height: 28,
                    padding: "0 10px",
                    fontSize: "0.7rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <MdUploadFile size={13} /> Replace File
                </button>
                <button
                  className="app_btn app_btn_cancel"
                  style={{
                    height: 28,
                    padding: "0 10px",
                    fontSize: "0.7rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    color: "#ef4444",
                    borderColor: "rgba(239,68,68,0.25)",
                  }}
                  onClick={clearLoaded}
                >
                  <MdClose size={13} /> Clear
                </button>
              </div>
            </div>

            {/* Stats strip */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <StatMini
                label="Matching"
                value={stats.total.toLocaleString()}
                color="#3b82f6"
                icon={MdHttp}
              />
              <StatMini
                label="Authenticated"
                value={stats.authenticated.toLocaleString()}
                color="#10b981"
                icon={MdLock}
              />
              <StatMini
                label="Guest / Public"
                value={stats.unauthenticated.toLocaleString()}
                color="#8b5cf6"
                icon={MdPublic}
              />
              <StatMini
                label="Errors (4xx/5xx)"
                value={stats.errors.toLocaleString()}
                color="#ef4444"
                icon={MdErrorOutline}
              />
              <StatMini
                label="Avg Latency"
                value={`${stats.avgDurationMs} ms`}
                color="#f59e0b"
                icon={MdSpeed}
              />
            </div>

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
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                {["ALL", "GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => {
                  const active = methodFilter === m;
                  return (
                    <button
                      key={m}
                      onClick={() => {
                        setMethodFilter(m);
                        setPage(1);
                      }}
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
                      onClick={() => {
                        setAuthFilter(opt.value);
                        setPage(1);
                      }}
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
                      onClick={() => {
                        setStatusFilter(opt.value);
                        setPage(1);
                      }}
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
                >
                  <MdLayers size={12} />
                  {viewMode === "grouped" ? "Grouped" : "Flat View"}
                </button>
              </div>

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
                    onChange={(e) => {
                      setDateFrom(e.target.value);
                      setPage(1);
                    }}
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
                    onChange={(e) => {
                      setDateTo(e.target.value);
                      setPage(1);
                    }}
                  />
                </label>
                {(dateFrom || dateTo) && (
                  <button
                    onClick={() => {
                      setDateFrom("");
                      setDateTo("");
                      setPage(1);
                    }}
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
            {pageLogs.length === 0 ? (
              <div className="admin_empty">
                <p style={{ margin: 0, fontSize: "0.82rem" }}>
                  No imported logs match the selected filters.
                </p>
              </div>
            ) : viewMode === "flat" ? (
              <div className="admin_drawer_list">
                {pageLogs.map((log) => (
                  <LogRow key={log.id} log={log} onClick={() => setSelectedLog(log)} />
                ))}
              </div>
            ) : (
              <div className="admin_drawer_list">
                {groupedLogs.map((group) => {
                  if (group.items.length === 1) {
                    const only = group.items[0];
                    return (
                      <LogRow key={only.id} log={only} onClick={() => setSelectedLog(only)} />
                    );
                  }

                  const isExpanded = expandedGroups.has(group.key);
                  const actor = group.actor;
                  const spanMs = Math.max(0, group.newestTs - group.oldestTs);
                  const spanLabel =
                    spanMs >= 1000 ? `${(spanMs / 1000).toFixed(1)}s` : `${spanMs}ms`;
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
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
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
                            {actor.isAuthenticated ? <MdLock size={12} /> : <MdPublic size={12} />}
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
                            {isExpanded ? <MdExpandLess size={16} /> : <MdExpandMore size={16} />}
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
                              idx > 0 ? new Date(sequence[idx - 1].createdAt).getTime() : null;
                            const deltaMs =
                              prevTs !== null ? new Date(item.createdAt).getTime() - prevTs : null;
                            return (
                              <LogRow
                                key={item.id}
                                log={item}
                                compact
                                stepIndex={idx + 1}
                                deltaMs={deltaMs}
                                onClick={() => setSelectedLog(item)}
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
                  onClick={() => setPage(safePage - 1)}
                  disabled={safePage <= 1}
                >
                  <MdChevronLeft size={16} />
                </button>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  Page {safePage} of {totalPages}
                </span>
                <button
                  className="biz_icon_btn"
                  onClick={() => setPage(safePage + 1)}
                  disabled={safePage >= totalPages}
                >
                  <MdChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Log Detail Inspector Drawer */}
      {selectedLog && (
        <Drawer
          isOpen
          onClose={() => setSelectedLog(null)}
          title="Imported Log Inspector"
          description={selectedLog.path || selectedLog.id}
          width={640}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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
                <div
                  style={{
                    color: "var(--text-muted)",
                    fontWeight: 700,
                    marginBottom: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <MdPerson size={13} /> User
                </div>
                <div style={{ color: "var(--text-heading)", fontWeight: 700 }}>
                  {selectedLog.user?.fullName ||
                    selectedLog.userName ||
                    (selectedLog.isAuthenticated ? "Authenticated User" : "Guest / Unauthenticated")}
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
        </Drawer>
      )}
    </>
  );
}
