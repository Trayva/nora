import React from "react";
import { Link } from "react-router-dom";
import {
  LEGAL_LAST_UPDATED,
  styles,
  LegalNav,
  TableOfContents,
} from "./legalShared";

const TOC = [
  { id: "purpose", label: "Purpose & Scope" },
  { id: "accounts", label: "Accounts & Marketplace Conduct" },
  { id: "ai-rules", label: "NORA AI Assistant Rules" },
  { id: "kiosks", label: "Kiosks, Equipment & Food Safety" },
  { id: "security-abuse", label: "Security & Technical Abuse" },
  { id: "content", label: "Content & Media Uploads" },
  { id: "enforcement", label: "Enforcement & Reporting" },
];

export default function AcceptableUsePolicy() {
  return (
    <div style={styles.container}>
      <div style={styles.badge}>Platform Safety · Nigeria &amp; UAE</div>
      <h1 style={styles.h1}>Acceptable Use Policy</h1>
      <p style={styles.subtitle}>
        Last Updated: {LEGAL_LAST_UPDATED} · Applies to all NORA AI Ltd &amp; Dalsmanone Portal LLC users and visitors
      </p>

      <LegalNav active="aup" />
      <TableOfContents items={TOC} />

      <div style={styles.body}>
        <section id="purpose" style={styles.section}>
          <h2 style={styles.h2}>1. Purpose &amp; Scope</h2>
          <p>
            This Acceptable Use Policy (&ldquo;AUP&rdquo;) sets out the rules for using NORA&apos;s website, mobile
            apps, APIs, smart kiosks, marketplace, and AI Assistant. It applies alongside our{" "}
            <Link to="/legal/terms" style={styles.link}>
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/legal/privacy-policy" style={styles.link}>
              Privacy Policy
            </Link>{" "}
            to all account holders (Customers, Vendors, Operators, Suppliers, Riders, and Franchisees) and
            unauthenticated visitors.
          </p>
        </section>

        <section id="accounts" style={styles.section}>
          <h2 style={styles.h2}>2. Accounts &amp; Marketplace Conduct</h2>
          <p>You must not:</p>
          <ul style={styles.ul}>
            <li>Submit false, forged, or stolen identity, business, or KYC documents (including through Sumsub).</li>
            <li>Create duplicate or fraudulent accounts to abuse promotions, credit limits, or referral programs.</li>
            <li>Engage in fraudulent orders, fake sales entries, chargeback abuse, or money laundering.</li>
            <li>Bypass platform commission/sales formulas, invoicing, or approved payment channels (Paystack / Stripe).</li>
            <li>Copy, resell, or operate leased food brand concepts, recipes, or menus outside an active agreement.</li>
          </ul>
        </section>

        <section id="ai-rules" style={styles.section}>
          <h2 style={styles.h2}>3. NORA AI Assistant Rules</h2>
          <ul style={styles.ul}>
            <li>Do not submit passwords, OTPs, transaction PINs, card numbers, bank logins, or government ID numbers.</li>
            <li>Do not attempt prompt injection, jailbreaking, extracting system prompts, or bypassing role/access restrictions.</li>
            <li>Do not use automated scripts to spam, flood, or abuse AI chat endpoints.</li>
          </ul>
        </section>

        <section id="kiosks" style={styles.section}>
          <h2 style={styles.h2}>4. Kiosks, Equipment &amp; Food Safety</h2>
          <ul style={styles.ul}>
            <li>Do not tamper with, obstruct, disconnect, or misuse kiosk hardware, POS devices, or assigned monitoring equipment.</li>
            <li>Do not falsify inventory counts, supply deliveries, or hygiene/maintenance task logs or videos.</li>
            <li>Comply strictly with NAFDAC/local health standards (Nigeria) and Dubai Municipality food safety rules (UAE).</li>
          </ul>
        </section>

        <section id="security-abuse" style={styles.section}>
          <h2 style={styles.h2}>5. Security &amp; Technical Abuse</h2>
          <ul style={styles.ul}>
            <li>No unauthorized probing, vulnerability scanning, penetration testing, or exploiting bugs without written permission.</li>
            <li>No scraping, harvesting user data, credential stuffing, DDoS attacks, or uploading malware/malicious files.</li>
            <li>All API requests are monitored and logged via our automated security audit logs.</li>
          </ul>
        </section>

        <section id="content" style={styles.section}>
          <h2 style={styles.h2}>6. Content &amp; Media Uploads</h2>
          <p>
            Images, logos, videos (hosted on Cloudinary/Vimeo), and support ticket messages must not contain unlawful,
            defamatory, harassing, hateful, explicit, or copyright-infringing material.
          </p>
        </section>

        <section id="enforcement" style={styles.section}>
          <h2 style={styles.h2}>7. Enforcement &amp; Reporting</h2>
          <p>
            Violations may result in warnings, content removal, temporary suspension, permanent account termination,
            forfeiture or holding of disputed settlements where legally permitted, cancellation of kiosk/concept
            leases, or reporting to law enforcement. To report abuse or security concerns, contact{" "}
            <a href="mailto:support@trynora.net" style={styles.link}>
              support@trynora.net
            </a>{" "}
            or{" "}
            <a href="mailto:privacy@trynora.net" style={styles.link}>
              privacy@trynora.net
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
