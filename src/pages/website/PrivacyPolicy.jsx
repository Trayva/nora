import React from "react";
import { Link } from "react-router-dom";

const LAST_UPDATED = "December 26, 2026";

const sectionHeadingStyle = {
  fontSize: "1.25rem",
  fontWeight: 700,
  color: "var(--text-heading)",
  marginBottom: 10,
};

const subHeadingStyle = {
  fontSize: "1rem",
  fontWeight: 700,
  color: "var(--text-heading)",
  marginTop: 14,
  marginBottom: 6,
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

export default function PrivacyPolicy() {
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
        Legal &amp; Data Protection · Nigeria &amp; UAE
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
        Privacy Policy
      </h1>
      <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: 28 }}>
        Last Updated: {LAST_UPDATED} · Effective for all NORA Web, Mobile, Kiosk, and AI Assistant users
      </p>

      {/* Data Controllers */}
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
            Nigeria Data Controller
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
            </a>
            <br />
            Regulated under the Nigeria Data Protection Act, 2023 (NDPA)
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            UAE &amp; International Data Controller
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
            Regulated under UAE Federal Decree-Law No. 45 of 2021 (PDPL)
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26, fontSize: "0.95rem" }}>
        <section>
          <h2 style={sectionHeadingStyle}>1. Scope &amp; Who We Are</h2>
          <p>
            This Privacy Policy explains how <strong>NORA AI Ltd</strong> (for users located in or transacting in{" "}
            <strong>Nigeria</strong>) and <strong>Dalsmanone Portal LLC</strong> (for users located in the{" "}
            <strong>United Arab Emirates</strong> and all other international jurisdictions) collect, use, store,
            share, and protect personal data across our website, mobile apps (Customer, Operator, Vendor, Supplier,
            and Rider), physical kiosks, admin dashboards, and the <strong>NORA AI Assistant</strong>.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>2. Information We Collect</h2>
          <h3 style={subHeadingStyle}>a. Account, Profile &amp; Business Data</h3>
          <p>
            Full name, email address, phone number, password (stored securely hashed), profile photo, assigned role(s)
            (Customer, Vendor, Operator, Supplier, Rider, Aggregator, Staff, or Admin), business name, registration
            documents, brand logo, and operational addresses.
          </p>

          <h3 style={subHeadingStyle}>b. Identity &amp; KYC Verification Data</h3>
          <p>
            When completing verification tiers, we may collect your residential address, city, country, government ID
            type and number, identity document images, proof of address, and verification status/notes.
          </p>

          <h3 style={subHeadingStyle}>c. Financial, Wallet &amp; Payment Information</h3>
          <p>
            Wallet balances, bank account details, bank code, account name, dedicated virtual account references,
            transaction history, invoices, tax/VAT records, and hashed transaction PINs. Card and payment processing
            is handled by approved third-party payment processors (such as Paystack or licensed UAE/international
            gateways). We do not store raw card numbers or CVV codes on our servers.
          </p>

          <h3 style={subHeadingStyle}>d. E-Signatures &amp; Contract Execution Records</h3>
          <p>
            For kiosk purchases, franchise agreements, and food concept rentals, we record your typed full name,
            explicit consent confirmations, IP address, date/time stamps, and signed agreement terms as legally
            binding proof of execution.
          </p>

          <h3 style={subHeadingStyle}>e. Location, Delivery &amp; Kiosk Operations Data</h3>
          <p>
            Approximate or precise geolocation coordinates (for finding nearby kiosks, calculating delivery costs,
            and fulfilling orders), inventory records, sales data, supply requests, task checklists, and uploaded
            media (including task verification photos/videos and kiosk operational camera streams where installed).
          </p>

          <h3 style={subHeadingStyle}>f. Support Tickets, Communications &amp; Device Data</h3>
          <p>
            Messages submitted via our support portal or email, push notification device tokens, two-factor
            authentication settings, email/phone verification status, and e-learning/onboarding assessment records.
          </p>

          <h3 style={subHeadingStyle}>g. Technical &amp; Activity Logs (Authenticated &amp; Guest)</h3>
          <p>
            To secure the platform, prevent fraud, troubleshoot errors, and maintain audit trails, we automatically
            log API and platform activity for both authenticated users and unauthenticated visitors. This includes
            request method, endpoint path, HTTP status code, latency, IP address, browser/device User-Agent,
            Origin/Referer headers, user identifier/roles (when signed in), and sanitized request/response payloads.
            Sensitive credentials—including passwords, authorization tokens, cookies, API keys, PINs, OTPs, card
            numbers, and government ID numbers—are automatically <strong>redacted</strong> before storage.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>3. NORA AI Assistant (Smart Support)</h2>
          <div style={calloutStyle}>
            <p style={{ margin: 0, fontSize: "0.9rem" }}>
              <strong>Important Notice for AI Chat Users:</strong> Conversations with the NORA AI Assistant are{" "}
              <strong>not end-to-end encrypted</strong>. Chat sessions and any actions triggered through the
              assistant are stored on our servers and{" "}
              <strong>may be monitored or reviewed by authorized administrators</strong> for quality assurance,
              security, troubleshooting, and service improvement. Please <strong>do not</strong> share passwords,
              OTPs, PINs, full credit/debit card details, bank credentials, or sensitive personal ID numbers in the
              AI chat.
            </p>
          </div>
          <p style={{ marginTop: 12 }}>
            When you use the NORA AI Assistant, your prompts and relevant real-time account context (such as wallet
            balance summaries, pending invoices, open tasks, sales reports, or maintenance issues) are processed
            using third-party generative AI infrastructure (such as <strong>Google Gemini</strong>) solely to
            generate helpful responses and carry out actions you request. AI responses are assistive and do not
            constitute legal, tax, financial, or regulatory advice.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>4. Lawful Basis &amp; How We Use Your Data</h2>
          <p>
            Under both the <strong>Nigeria Data Protection Act, 2023 (NDPA)</strong> and{" "}
            <strong>UAE Federal Decree-Law No. 45 of 2021 (PDPL)</strong>, we process personal data based on:
          </p>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            <li><strong>Contractual Necessity:</strong> Creating accounts, fulfilling orders, managing kiosks, settling wallets/invoices, and executing e-signed agreements.</li>
            <li><strong>Legal &amp; Regulatory Obligations:</strong> KYC/AML verification, tax/VAT reporting, financial record-keeping, and responding to lawful requests from authorities.</li>
            <li><strong>Consent:</strong> Marketing communications, optional geolocation access, camera/media uploads, and voluntary AI Assistant interactions (which you may withdraw at any time).</li>
            <li><strong>Legitimate Interests / Platform Security:</strong> Fraud prevention, system monitoring, activity logging, troubleshooting, and improving our services.</li>
          </ul>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>5. Data Sharing &amp; Third-Party Processors</h2>
          <p>We do not sell your personal data. We share data only where necessary with:</p>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            <li><strong>Platform Counterparties:</strong> Vendors, brand/concept owners, operators, suppliers, and riders strictly as needed to fulfill orders, deliveries, and franchise operations.</li>
            <li><strong>Payment &amp; Banking Partners:</strong> Licensed payment gateways (e.g., Paystack and approved UAE/international processors) to settle invoices and wallet transfers.</li>
            <li><strong>Cloud, Media &amp; AI Providers:</strong> Hosting, database, Redis, email/notification delivery, cloud media storage (e.g., Cloudinary), mapping/location services, and generative AI providers (Google Gemini).</li>
            <li><strong>Regulators &amp; Legal Authorities:</strong> Where required by applicable Nigerian, UAE, or international law, court order, or valid regulatory request.</li>
          </ul>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>6. Cross-Border Data Transfers</h2>
          <p>
            Because NORA operates across Nigeria, the United Arab Emirates, and global cloud infrastructure, your
            personal data may be transferred to and processed in countries outside your country of residence. Where
            such transfers occur, we implement appropriate contractual, technical, and organizational safeguards in
            accordance with the <strong>NDPA 2023</strong> (Nigeria) and <strong>UAE PDPL</strong>.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>7. Data Retention &amp; Security</h2>
          <p>
            We apply administrative, technical, and physical safeguards—including encrypted HTTPS/TLS transit,
            password and PIN hashing, role-based access control, automatic log redaction, and audit monitoring—to
            protect your data from unauthorized access or misuse.
          </p>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            <li><strong>Account &amp; Profile Data:</strong> Retained while your account is active and deleted or anonymized upon verified deletion request.</li>
            <li><strong>Financial, Tax &amp; Signed Contract Records:</strong> Retained for up to <strong>7 years</strong> (or longer if required by Nigerian or UAE law) strictly for tax, audit, and legal compliance.</li>
            <li><strong>Activity &amp; Security Logs:</strong> Retained on a rolling operational basis and periodically pruned by administrators.</li>
            <li><strong>AI Support Sessions:</strong> Retained for service continuity, support history, and monitoring, and deleted when you delete your account.</li>
          </ul>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>8. Your Privacy Rights (Nigeria &amp; UAE)</h2>
          <p>
            Subject to applicable law (NDPA 2023 in Nigeria and UAE PDPL in the UAE), you have the right to:
          </p>
          <ul style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            <li>Request access to a copy of the personal data we hold about you.</li>
            <li>Request correction or updating of inaccurate or incomplete data.</li>
            <li>
              Request permanent deletion of your account and personal data via our{" "}
              <Link to="/legal/delete-account" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Delete Account page
              </Link>
              .
            </li>
            <li>Withdraw consent, restrict processing, or object to specific processing activities.</li>
            <li>Request data portability in a structured, commonly used format.</li>
            <li>
              Lodge a complaint with your local data protection authority: the{" "}
              <strong>Nigeria Data Protection Commission (NDPC)</strong> (for Nigeria) or the{" "}
              <strong>UAE Data Office</strong> (for the United Arab Emirates).
            </li>
          </ul>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>9. Cookies &amp; Local Storage</h2>
          <p>
            We use essential cookies and browser local storage to maintain your login session, theme preferences,
            selected region/currency, and UI settings (such as widget positioning). We do not use intrusive
            third-party advertising trackers.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>10. Children&apos;s Privacy</h2>
          <p>
            Our platform and services are intended for adults aged 18 and over (or the age of majority in your
            jurisdiction). We do not knowingly collect personal data from children under 18.
          </p>
        </section>

        <section>
          <h2 style={sectionHeadingStyle}>11. Changes &amp; Contact Information</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our technology, legal
            obligations, or services. Material updates will be posted on this page with a revised &ldquo;Last Updated&rdquo;
            date.
          </p>
          <p style={{ marginTop: 8 }}>
            To exercise your privacy rights or contact our Data Protection Officer (DPO):
            <br />
            <strong>Email:</strong>{" "}
            <a href="mailto:privacy@trynora.net" style={{ color: "var(--accent)", fontWeight: 600 }}>
              privacy@trynora.net
            </a>{" "}
            | <strong>General Support:</strong>{" "}
            <a href="mailto:support@trynora.net" style={{ color: "var(--accent)", fontWeight: 600 }}>
              support@trynora.net
            </a>
            <br />
            <strong>Nigeria:</strong> NORA AI Ltd, 50 Ebitu Ukiwe Street, Jabi, Abuja, Nigeria
            <br />
            <strong>UAE / International:</strong> Dalsmanone Portal LLC, Office 1703 – Fahidi Heights, Alhamriya, Dubai, United Arab Emirates
          </p>
        </section>
      </div>
    </div>
  );
}
