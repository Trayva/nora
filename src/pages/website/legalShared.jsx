import React from "react";
import { Link } from "react-router-dom";

export const LEGAL_LAST_UPDATED = "December 26, 2026";

export const SUB_PROCESSORS = [
  {
    name: "Sumsub",
    purpose: "KYC / Identity verification, document checks, and AML screening",
    data: "Government IDs, selfies/verification media, name, address, verification status",
  },
  {
    name: "Paystack",
    purpose: "Nigeria payment processing, bank payouts, and dedicated virtual accounts",
    data: "Name, email, phone, payment references, bank account metadata",
  },
  {
    name: "Stripe",
    purpose: "UAE and international card / online payment processing",
    data: "Name, email, billing metadata, payment intents & transaction status",
  },
  {
    name: "Google Gemini (@google/generative-ai)",
    purpose: "NORA AI Assistant natural-language responses & summaries",
    data: "Chat prompts and scoped account/operational context during active sessions",
  },
  {
    name: "Cloudinary",
    purpose: "Cloud image and document storage",
    data: "Profile photos, menu/brand logos, receipts, KYC uploads, task photos",
  },
  {
    name: "Vimeo",
    purpose: "Video hosting and streaming",
    data: "Training/tutorial videos and uploaded task verification videos",
  },
  {
    name: "go2rtc (Planned / In Development)",
    purpose: "Future operational camera streaming for equipped kiosks (not yet active)",
    data: "No live camera feeds are currently collected or streamed in production",
  },
  {
    name: "Expo Push Notifications",
    purpose: "Mobile push notifications (iOS & Android)",
    data: "Device push tokens and notification message payloads",
  },
  {
    name: "Nodemailer / SMTP Provider",
    purpose: "Transactional email delivery (verification, invoices, tickets)",
    data: "Email address, recipient name, email content & attachments",
  },
  {
    name: "PostgreSQL (Prisma) & Redis Hosting",
    purpose: "Primary database storage, caching, and session management",
    data: "All platform records, hashed credentials, and redacted activity logs",
  },
];

export const styles = {
  container: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "120px 24px 80px",
    fontFamily: "'Outfit', 'Inter', sans-serif",
    color: "var(--text-body)",
    lineHeight: 1.75,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "4px 12px",
    borderRadius: 999,
    background: "rgba(203, 108, 220, 0.12)",
    color: "var(--accent)",
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    marginBottom: 14,
  },
  h1: {
    fontSize: "2.45rem",
    fontWeight: 800,
    color: "var(--text-heading)",
    marginBottom: 10,
    letterSpacing: "-0.03em",
  },
  subtitle: {
    color: "var(--text-muted)",
    fontSize: "0.95rem",
    marginBottom: 26,
  },
  section: {
    scrollMarginTop: 100,
  },
  h2: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "var(--text-heading)",
    marginBottom: 10,
  },
  h3: {
    fontSize: "1rem",
    fontWeight: 700,
    color: "var(--text-heading)",
    marginTop: 14,
    marginBottom: 6,
  },
  card: {
    padding: 18,
    borderRadius: 14,
    border: "1px solid var(--border, rgba(0,0,0,0.1))",
    background: "var(--bg-card, rgba(0,0,0,0.02))",
  },
  callout: {
    padding: "15px 18px",
    borderRadius: 14,
    border: "1px solid rgba(245, 158, 11, 0.35)",
    background: "rgba(245, 158, 11, 0.08)",
    fontSize: "0.9rem",
  },
  link: {
    color: "var(--accent)",
    fontWeight: 600,
    textDecoration: "underline",
  },
  ul: {
    paddingLeft: 20,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginTop: 8,
  },
  body: {
    display: "flex",
    flexDirection: "column",
    gap: 28,
    fontSize: "0.95rem",
  },
};

export function LegalNav({ active }) {
  const items = [
    { key: "privacy", label: "Privacy Policy", to: "/legal/privacy-policy" },
    { key: "terms", label: "Terms of Service", to: "/legal/terms" },
    { key: "aup", label: "Acceptable Use", to: "/legal/aup" },
    { key: "dpa", label: "Data Processing (DPA)", to: "/legal/dpa" },
    { key: "delete", label: "Delete Account", to: "/legal/delete-account" },
  ];
  return (
    <nav
      aria-label="Legal documents"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 28,
      }}
    >
      {items.map((item) => {
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            to={item.to}
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              padding: "6px 13px",
              borderRadius: 999,
              textDecoration: "none",
              border: `1px solid ${isActive ? "var(--accent)" : "var(--border, rgba(0,0,0,0.12))"}`,
              background: isActive ? "rgba(203, 108, 220, 0.12)" : "transparent",
              color: isActive ? "var(--accent)" : "var(--text-muted)",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function EntitiesGrid({ roleLabel = "Data Controller" }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 14,
        marginBottom: 28,
      }}
    >
      <div style={styles.card}>
        <div
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            color: "var(--accent)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 6,
          }}
        >
          Nigeria {roleLabel}
        </div>
        <div style={{ fontWeight: 800, color: "var(--text-heading)", fontSize: "1rem", marginBottom: 4 }}>
          NORA AI Ltd
        </div>
        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
          50 Ebitu Ukiwe Street, Jabi, Abuja, Nigeria
          <br />
          Email:{" "}
          <a href="mailto:privacy@trynora.net" style={{ color: "var(--accent)" }}>
            privacy@trynora.net
          </a>{" "}
          ·{" "}
          <a href="mailto:contact@trynora.net" style={{ color: "var(--accent)" }}>
            contact@trynora.net
          </a>
          <br />
          NDPA 2023 (Nigeria Data Protection Commission)
        </div>
      </div>

      <div style={styles.card}>
        <div
          style={{
            fontSize: "0.72rem",
            fontWeight: 800,
            color: "var(--accent)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 6,
          }}
        >
          UAE &amp; International {roleLabel}
        </div>
        <div style={{ fontWeight: 800, color: "var(--text-heading)", fontSize: "1rem", marginBottom: 4 }}>
          Dalsmanone Portal LLC
        </div>
        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Office 1703 – Fahidi Heights, Alhamriya, Dubai, United Arab Emirates
          <br />
          Email:{" "}
          <a href="mailto:privacy@trynora.net" style={{ color: "var(--accent)" }}>
            privacy@trynora.net
          </a>{" "}
          ·{" "}
          <a href="https://dalsmanone.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
            dalsmanone.org
          </a>
          <br />
          UAE Federal Decree-Law No. 45 of 2021 (PDPL)
        </div>
      </div>
    </div>
  );
}

export function TableOfContents({ items }) {
  return (
    <div
      style={{
        ...styles.card,
        marginBottom: 32,
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          fontSize: "0.72rem",
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "var(--text-muted)",
          marginBottom: 10,
        }}
      >
        On This Page
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "6px 18px",
        }}
      >
        {items.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            style={{
              fontSize: "0.84rem",
              color: "var(--text-body)",
              textDecoration: "none",
              display: "inline-flex",
              gap: 6,
              alignItems: "baseline",
            }}
          >
            <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: "0.76rem" }}>
              {idx + 1}.
            </span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function SubProcessorsTable() {
  return (
    <div style={{ overflowX: "auto", marginTop: 12 }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.85rem",
          border: "1px solid var(--border, rgba(0,0,0,0.1))",
        }}
      >
        <thead>
          <tr style={{ background: "var(--bg-hover, rgba(0,0,0,0.03))" }}>
            <th style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.1))", color: "var(--text-heading)" }}>
              Sub-Processor
            </th>
            <th style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.1))", color: "var(--text-heading)" }}>
              Purpose
            </th>
            <th style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.1))", color: "var(--text-heading)" }}>
              Data Processed
            </th>
          </tr>
        </thead>
        <tbody>
          {SUB_PROCESSORS.map((sp) => (
            <tr key={sp.name}>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.08))", fontWeight: 700, color: "var(--text-heading)", whiteSpace: "nowrap" }}>
                {sp.name}
              </td>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.08))" }}>
                {sp.purpose}
              </td>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border, rgba(0,0,0,0.08))", color: "var(--text-muted)" }}>
                {sp.data}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
