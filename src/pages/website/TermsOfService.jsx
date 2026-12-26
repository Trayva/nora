import React from "react";
import { Link } from "react-router-dom";

const LAST_UPDATED = "December 26, 2026";

const sectionHeadingStyle = {
  fontSize: "1.25rem",
  fontWeight: 700,
  color: "var(--text-heading)",
  marginBottom: 10,
};

const cardStyle = {
  padding: 18,
  borderRadius: 14,
  border: "1px solid var(--border, rgba(0,0,0,0.1))",
  background: "var(--bg-card, rgba(0,0,0,0.02))",
};

const calloutStyle = {
  padding: "16px 20px",
  borderRadius: 14,
  border: "1px solid rgba(245, 158, 11, 0.35)",
  background: "rgba(245, 158, 11, 0.08)",
};

export default function TermsOfService() {
  return (
    <div
      style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "120px 24px 72px",
        fontFamily: "'Outfit', 'Inter', sans-serif",
        color: "var(--text-body)",
        lineHeight: 1.75,
      }}
    >
      <div
        style={{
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
        }}
      >
        Terms &amp; Conditions · Nigeria &amp; UAE
      </div>

      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          color: "var(--text-heading)",
          marginBottom: 10,
          letterSpacing: "-0.03em",
        }}
      >
        Terms of Service
      </h1>
      <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: 28 }}>
        Last Updated: {LAST_UPDATED} · Governing NORA AI Web, Mobile, Kiosk, Marketplace &amp; AI Assistant Services
      </p>

      {/* Contracting Entities */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 14,
          marginBottom: 32,
        }}
      >
        <div style={cardStyle}>
          <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            Nigeria Contracting Entity
          </div>
          <div style={{ fontWeight: 800, color: "var(--text-heading)", fontSize: "1rem", marginBottom: 4 }}>
            NORA AI Ltd
          </div>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            50 Ebitu Ukiwe Street, Jabi, Abuja, Nigeria
            <br />
            Email:{" "}
            <a href="mailto:contact@trynora.net" style={{ color: "var(--accent)" }}>
              contact@trynora.net
            </a>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            UAE &amp; International Contracting Entity
          </div>
          <div style={{ fontWeight: 800, color: "var(--text-heading)", fontSize: "1rem", marginBottom: 4 }}>
            Dalsmanone Portal LLC
          </div>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Office 1703 – Fahidi Heights, Alhamriya, Dubai, United Arab Emirates
            <br />
            Email:{" "}
            <a href="mailto:support@trynora.net" style={{ color: "var(--accent)" }}>
              support@trynora.net
            </a>{" "}
            ·{" "}
            <a href="https://dalsmanone.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
              dalsmanone.org
            </a>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26, fontSize: "0.95rem" }}>
        <section>
          <h2 style={sectionHeadingStyle}>1. Agreement to Terms &amp; Contracting Entity</h2>
          <p>
            By accessing or using the NORA AI platform, web application, mobile apps, kiosks, APIs, or the NORA AI
            Assistant, you agree to be bound by these Terms of Service and our{" "}
            <Link to="/legal/privacy-policy" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Privacy Policy
            </Link>
            . If you are located in or transacting in <strong>Nigeria</strong> (including NGN invoices), your
            contracting entity is <strong>NORA AI Ltd</strong>. For users in the{" "}
            <strong>United Arab Emirates</strong> and all other jurisdictions (including AED or other non-NGN
            invoices), your contracting entity is <strong>Dalsmanone Portal LLC</strong>.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>2. Accounts, Roles &amp; KYC Verification</h2>
          <p>
            You must be at least 18 years old to register an account. You agree to provide accurate, complete
            information and maintain the security of your login credentials, two-factor authentication, and wallet
            transaction PIN. You are responsible for all activities conducted under your account. Certain roles
            (including Vendors, Operators, Suppliers, Riders, and Kiosk/Franchise Owners) must complete KYC
            verification before accessing full financial or operational features.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>3. E-Signatures &amp; Binding Contracts</h2>
          <p>
            Certain transactions—such as kiosk purchases, franchise leases, concept rentals, and vendor brand
            assignments—require electronic signature. By typing your full name, checking the consent confirmation,
            and submitting, you agree that your e-signature constitutes a valid, legally binding electronic signature
            equivalent to a handwritten signature under both the Nigerian{" "}
            <strong>Evidence Act / Electronic Transactions framework</strong> and the UAE{" "}
            <strong>Federal Decree-Law No. 46 of 2021 on Electronic Transactions and Trust Services</strong>.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>4. Payments, Wallets, Invoices &amp; Taxes</h2>
          <p>
            All kiosk purchases, rentals, supply orders, and service fees generate invoices specifying amounts,
            applicable VAT/taxes, due dates, and currency (e.g., NGN for Nigeria issued by NORA AI Ltd; AED or
            other currencies for UAE/international issued by Dalsmanone Portal LLC). You agree to pay all amounts
            due in cleared funds via approved payment methods. Overdue balances may result in suspension of
            licenses, kiosk operations, or platform access.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>5. Kiosk Operations, Food Safety &amp; Marketplace Rules</h2>
          <p>
            Vendors, operators, suppliers, and riders using the platform are responsible for complying with all
            applicable local food safety, hygiene, licensing, municipal, labor, and delivery regulations (including
            NAFDAC/state agencies in Nigeria and Dubai Municipality/DM food safety rules in the UAE). Operators and
            vendors agree to accurate inventory logging, task completion, and compliance with brand quality
            standards.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>6. NORA AI Assistant Terms &amp; Disclaimer</h2>
          <div style={calloutStyle}>
            <p style={{ margin: 0, fontSize: "0.9rem" }}>
              <strong>AI Usage Notice:</strong> NORA AI Assistant chats are <strong>not end-to-end encrypted</strong>{" "}
              and may be logged and reviewed by authorized administrators for monitoring, security, and quality
              improvement. Never submit passwords, OTPs, card numbers, or sensitive personal IDs into the AI chat.
            </p>
          </div>
          <p style={{ marginTop: 12 }}>
            The NORA AI Assistant uses generative artificial intelligence (including third-party models such as
            Google Gemini) to answer questions, summarize account data, and assist with supported platform actions.
            AI outputs are provided &ldquo;as is&rdquo; for convenience and may occasionally be inaccurate or incomplete. You
            must independently verify financial figures, invoices, contracts, and operational instructions before
            relying on them. The AI Assistant does not provide legal, accounting, tax, or regulatory advice.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>7. Platform Security &amp; Activity Monitoring</h2>
          <p>
            To protect users, prevent fraud, and ensure reliable operations, you acknowledge that all platform
            interactions—both authenticated and unauthenticated—are subject to automated security monitoring and
            activity logging as described in our Privacy Policy. You agree not to probe, reverse-engineer, scrape,
            abuse, or attempt to bypass access controls or rate limits on any part of the platform.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>8. Intellectual Property</h2>
          <p>
            The NORA platform, software, trademarks, brand assets, UI designs, and documentation are the property of
            NORA AI Ltd, Dalsmanone Portal LLC, or their licensors. Food brand concepts, recipes, and menus remain
            the intellectual property of their respective Vendors and may only be used under an active, approved
            concept rental or franchise agreement.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>9. Suspension, Termination &amp; Account Deletion</h2>
          <p>
            We may suspend or terminate access if you breach these Terms, fail to pay overdue invoices, engage in
            fraud, or pose a legal/safety risk. You may request account deletion at any time through our{" "}
            <Link to="/legal/delete-account" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Delete Account page
            </Link>
            , subject to settling any active leases, open orders, or unpaid invoices.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>10. Limitation of Liability &amp; Disclaimers</h2>
          <p>
            To the maximum extent permitted by applicable law, the platform and AI Assistant are provided &ldquo;as
            is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind. Neither NORA AI Ltd nor
            Dalsmanone Portal LLC shall be liable for indirect, incidental, consequential, or punitive damages, or
            losses resulting from reliance on unverified AI outputs, third-party outages, or unauthorized access
            caused by compromised user credentials.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>11. Governing Law &amp; Dispute Resolution</h2>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            <li>
              <strong>For Nigeria Users (NORA AI Ltd):</strong> These Terms and any contracts executed with NORA AI
              Ltd are governed by the laws of the <strong>Federal Republic of Nigeria</strong>, and disputes shall be
              subject to the jurisdiction of the courts in Abuja, Nigeria.
            </li>
            <li>
              <strong>For UAE &amp; International Users (Dalsmanone Portal LLC):</strong> These Terms and any
              contracts executed with Dalsmanone Portal LLC are governed by the federal laws of the{" "}
              <strong>United Arab Emirates</strong> as applicable in the Emirate of Dubai, and disputes shall be
              subject to the competent courts of Dubai, UAE.
            </li>
          </ul>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>12. Contact Us</h2>
          <p>
            For questions about these Terms of Service, contact{" "}
            <a href="mailto:contact@trynora.net" style={{ color: "var(--accent)", fontWeight: 600 }}>
              contact@trynora.net
            </a>{" "}
            (Nigeria) or{" "}
            <a href="mailto:support@trynora.net" style={{ color: "var(--accent)", fontWeight: 600 }}>
              support@trynora.net
            </a>{" "}
            (UAE &amp; International).
          </p>
        </section>
      </div>
    </div>
  );
}
