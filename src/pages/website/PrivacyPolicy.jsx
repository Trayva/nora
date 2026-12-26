import React from "react";
import { Link } from "react-router-dom";
import {
  LEGAL_LAST_UPDATED,
  styles,
  LegalNav,
  EntitiesGrid,
  TableOfContents,
  SubProcessorsTable,
} from "./legalShared";

const TOC = [
  { id: "who-we-are", label: "Who We Are" },
  { id: "scope", label: "Scope of This Policy" },
  { id: "data-we-collect", label: "Data We Collect" },
  { id: "how-we-use", label: "How We Use Your Data" },
  { id: "legal-basis", label: "Legal Basis" },
  { id: "sharing", label: "Sharing & Sub-Processors" },
  { id: "international", label: "International Transfers" },
  { id: "retention", label: "Data Retention" },
  { id: "security", label: "Security" },
  { id: "cookies", label: "Cookies & Local Storage" },
  { id: "ai", label: "Automated Processing & AI" },
  { id: "cameras-location", label: "Kiosk Cameras, Video & Location" },
  { id: "your-rights", label: "Your Rights" },
  { id: "children", label: "Children" },
  { id: "breaches", label: "Data Breach Notification" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact & DPO" },
];

export default function PrivacyPolicy() {
  return (
    <div style={styles.container}>
      <div style={styles.badge}>Legal &amp; Data Protection · Nigeria &amp; UAE</div>
      <h1 style={styles.h1}>Privacy Policy</h1>
      <p style={styles.subtitle}>
        Last Updated: {LEGAL_LAST_UPDATED} · Applies to NORA Web, Mobile, Kiosks, APIs &amp; AI Assistant
      </p>

      <LegalNav active="privacy" />
      <EntitiesGrid roleLabel="Data Controller" />
      <TableOfContents items={TOC} />

      <div style={styles.body}>
        <section id="who-we-are" style={styles.section}>
          <h2 style={styles.h2}>1. Who We Are</h2>
          <p>
            <strong>NORA AI Ltd</strong> (Abuja, Nigeria) acts as the Data Controller for users located in or
            transacting in Nigeria (including NGN transactions). <strong>Dalsmanone Portal LLC</strong> (Dubai,
            United Arab Emirates) acts as the Data Controller for users located in the UAE and all other
            international jurisdictions (including AED and other non-NGN transactions). Both entities maintain
            intercompany safeguards to operate the NORA platform seamlessly.
          </p>
        </section>

        <section id="scope" style={styles.section}>
          <h2 style={styles.h2}>2. Scope of This Policy</h2>
          <p>
            This Privacy Policy covers personal data processed across our public website, authenticated dashboards,
            iOS/Android mobile apps (Customer, Vendor, Operator, Supplier, and Rider), physical smart kiosks,
            support ticketing, e-signature workflows, and the <strong>NORA AI Assistant</strong>. For B2B vendors,
            concept owners, and corporate partners whose customer/staff data we process on their behalf, see our{" "}
            <Link to="/legal/dpa" style={styles.link}>
              Data Processing Addendum (DPA)
            </Link>
            .
          </p>
        </section>

        <section id="data-we-collect" style={styles.section}>
          <h2 style={styles.h2}>3. Data We Collect</h2>
          <h3 style={styles.h3}>a. Account, Profile &amp; Business Credentials</h3>
          <p>
            Full name, email address, phone number, hashed password, profile photo, assigned roles, permissions,
            business name, business registration documents, logos, and operational addresses.
          </p>

          <h3 style={styles.h3}>b. KYC &amp; Identity Verification (Sumsub &amp; Manual Review)</h3>
          <p>
            Residential address, city, country, government ID type and number, identity document images, proof of
            address, and verification tier/status returned by our verification provider (<strong>Sumsub</strong>) or
            compliance reviewers.
          </p>

          <h3 style={styles.h3}>c. Financial, Wallet &amp; Invoice Records</h3>
          <p>
            Wallet balances, bank account details, bank code, dedicated virtual account references, transaction
            history, VAT/tax figures, invoices, and hashed transaction PINs. Card payments are processed directly
            by <strong>Paystack</strong> (Nigeria) or <strong>Stripe</strong> (UAE/international)—we never store raw
            card numbers or CVV codes.
          </p>

          <h3 style={styles.h3}>d. E-Signatures &amp; Contract Execution Data</h3>
          <p>
            Typed full name, consent confirmations, IP address, date/time stamps, and executed contract terms for
            kiosk purchases, franchise leases, and concept rentals.
          </p>

          <h3 style={styles.h3}>e. Activity Logs &amp; Technical Telemetry (Authenticated &amp; Guest)</h3>
          <p>
            For security, fraud prevention, and debugging, our backend automatically logs API requests from both
            signed-in users and unauthenticated visitors—including HTTP method, endpoint path, status code,
            latency, IP address, User-Agent, Origin/Referer headers, user ID/roles (when authenticated), and
            sanitized request/response payloads. Sensitive values (passwords, bearer tokens, cookies, API keys,
            PINs, OTPs, card numbers, BVN/NIN/SSN, and government ID numbers) are automatically{" "}
            <strong>redacted</strong> before storage.
          </p>
        </section>

        <section id="how-we-use" style={styles.section}>
          <h2 style={styles.h2}>4. How We Use Your Data</h2>
          <ul style={styles.ul}>
            <li>Create, authenticate, and secure accounts (including email/phone verification and 2FA).</li>
            <li>Process orders, kiosk leases, concept rentals, supply requests, payouts, and VAT invoices.</li>
            <li>Verify identities (KYC/AML) and validate legally binding e-signed agreements.</li>
            <li>Match customers with nearby kiosks, calculate delivery fees, and coordinate riders.</li>
            <li>Deliver push notifications (Expo), transactional emails, and support ticket responses.</li>
            <li>Power the NORA AI Assistant and monitor platform performance, security, and abuse.</li>
          </ul>
        </section>

        <section id="legal-basis" style={styles.section}>
          <h2 style={styles.h2}>5. Legal Basis</h2>
          <p>
            Under the <strong>Nigeria Data Protection Act, 2023 (NDPA)</strong> and{" "}
            <strong>UAE Federal Decree-Law No. 45 of 2021 (PDPL)</strong>, we rely on:
          </p>
          <ul style={styles.ul}>
            <li><strong>Contractual Necessity:</strong> Delivering platform features, orders, wallets, and executed agreements.</li>
            <li><strong>Legal &amp; Regulatory Obligation:</strong> KYC/AML checks, tax/VAT reporting, and audit retention.</li>
            <li><strong>Consent:</strong> Optional geolocation, camera/media uploads, notifications, and voluntary AI Assistant chats.</li>
            <li><strong>Legitimate Interests:</strong> Security monitoring, fraud prevention, activity logging, and service reliability.</li>
          </ul>
        </section>

        <section id="sharing" style={styles.section}>
          <h2 style={styles.h2}>6. Sharing &amp; Sub-Processors</h2>
          <p>
            We do not sell your personal data. We share data only with platform counterparties (such as vendors,
            concept owners, operators, suppliers, and riders strictly as needed to fulfill orders or leases),
            regulators where legally required, and the authorized sub-processors below:
          </p>
          <SubProcessorsTable />
        </section>

        <section id="international" style={styles.section}>
          <h2 style={styles.h2}>7. International Transfers</h2>
          <p>
            Because NORA operates across Nigeria, the United Arab Emirates, and global cloud/AI infrastructure, data
            may be processed outside your home country. All cross-border transfers are protected by contractual
            safeguards, encryption in transit, and vendor DPAs consistent with <strong>NDPA 2023</strong> and{" "}
            <strong>UAE PDPL</strong>.
          </p>
        </section>

        <section id="retention" style={styles.section}>
          <h2 style={styles.h2}>8. Data Retention</h2>
          <ul style={styles.ul}>
            <li><strong>Account &amp; Profile Data:</strong> Retained while your account is active; deleted or anonymized upon verified deletion request.</li>
            <li><strong>Financial, Tax &amp; E-Signed Records:</strong> Retained for up to <strong>7 years</strong> (or longer where required by law) strictly for tax, audit, and legal compliance.</li>
            <li><strong>Activity &amp; Security Logs:</strong> Retained on a rolling operational basis and periodically pruned by administrators.</li>
            <li><strong>AI Chat Sessions:</strong> Retained for support continuity and monitoring; removed when you delete your account.</li>
          </ul>
        </section>

        <section id="security" style={styles.section}>
          <h2 style={styles.h2}>9. Security</h2>
          <p>
            We protect data using HTTPS/TLS encryption in transit, bcrypt password and transaction PIN hashing,
            JWT authentication with refresh token rotation, optional two-factor authentication, role-based access
            controls (RBAC), and automatic credential redaction in activity logs. No online system can guarantee
            absolute security; please safeguard your credentials and enable 2FA.
          </p>
        </section>

        <section id="cookies" style={styles.section}>
          <h2 style={styles.h2}>10. Cookies &amp; Local Storage</h2>
          <p>
            We use essential cookies and browser local storage to maintain your session, theme preference, region/currency
            settings, and interface layout state (such as widget positioning). We do not sell cookie data or run
            third-party ad tracking pixels.
          </p>
        </section>

        <section id="ai" style={styles.section}>
          <h2 style={styles.h2}>11. Automated Processing &amp; AI (NORA AI Assistant)</h2>
          <div style={styles.callout}>
            <strong>Important Notice:</strong> Chats with the NORA AI Assistant are{" "}
            <strong>not end-to-end encrypted</strong>. Conversations and triggered actions are stored on our
            servers and <strong>may be reviewed or monitored by authorized administrators</strong> for quality
            assurance, troubleshooting, safety, and service improvement. Do <strong>not</strong> share passwords,
            OTPs, PINs, card/bank details, or government ID numbers in the AI chat.
          </div>
          <p style={{ marginTop: 12 }}>
            When you use Smart Support, your prompts and scoped account context (e.g., wallet summaries, invoices,
            tasks, sales, or maintenance tickets) are sent to <strong>Google Gemini</strong> to generate responses
            and assist with supported actions. AI outputs are informational only and do not replace human, legal,
            tax, or financial judgment.
          </p>
        </section>

        <section id="cameras-location" style={styles.section}>
          <h2 style={styles.h2}>12. Kiosk Cameras, Video &amp; Location Services</h2>
          <p>
            <strong>Kiosk CCTV / camera monitoring is currently in development and not yet active.</strong> When
            released for equipped smart kiosks, optional operational video streaming (planned via{" "}
            <strong>go2rtc</strong>) will be used solely for theft prevention, equipment safety, and compliance
            verification, with advance notice, visible physical signage at monitored kiosks, and updated retention
            disclosures. Uploaded training and task verification videos are hosted via <strong>Vimeo</strong> and{" "}
            <strong>Cloudinary</strong>. Location coordinates are used solely to show nearby kiosks, compute
            delivery fees, and fulfill deliveries.
          </p>
        </section>

        <section id="your-rights" style={styles.section}>
          <h2 style={styles.h2}>13. Your Rights</h2>
          <p>
            Under <strong>NDPA 2023</strong> (Nigeria) and <strong>UAE PDPL</strong> (UAE), you may request access,
            correction, portability, restriction, objection, withdrawal of consent, or permanent deletion via our{" "}
            <Link to="/legal/delete-account" style={styles.link}>
              Delete Account page
            </Link>
            . You also have the right to lodge a complaint with the{" "}
            <strong>Nigeria Data Protection Commission (NDPC)</strong> or the <strong>UAE Data Office</strong>.
          </p>
        </section>

        <section id="children" style={styles.section}>
          <h2 style={styles.h2}>14. Children</h2>
          <p>
            Our platform is strictly intended for individuals aged 18 and older (or the age of majority in their
            jurisdiction). We do not knowingly collect personal data from children under 18.
          </p>
        </section>

        <section id="breaches" style={styles.section}>
          <h2 style={styles.h2}>15. Data Breach Notification</h2>
          <p>
            If a personal data breach occurs that is likely to result in a risk to your rights and freedoms, we
            will investigate promptly, take containment and remediation steps, notify the relevant authority
            (including the <strong>NDPC within 72 hours</strong> where required under NDPA 2023, and the{" "}
            <strong>UAE Data Office</strong> as required under UAE PDPL), and notify affected users without undue
            delay.
          </p>
        </section>

        <section id="changes" style={styles.section}>
          <h2 style={styles.h2}>16. Changes</h2>
          <p>
            We may update this Privacy Policy as our platform, integrations, or legal requirements evolve. Changes
            take effect when posted on this page with an updated &ldquo;Last Updated&rdquo; date.
          </p>
        </section>

        <section id="contact" style={styles.section}>
          <h2 style={styles.h2}>17. Contact &amp; DPO</h2>
          <p>
            To exercise your privacy rights or contact our Data Protection Officer (DPO), email{" "}
            <a href="mailto:privacy@trynora.net" style={styles.link}>
              privacy@trynora.net
            </a>{" "}
            (or{" "}
            <a href="mailto:support@trynora.net" style={styles.link}>
              support@trynora.net
            </a>
            ).
            <br />
            <strong>Nigeria:</strong> NORA AI Ltd, 50 Ebitu Ukiwe Street, Jabi, Abuja, Nigeria
            <br />
            <strong>UAE &amp; International:</strong> Dalsmanone Portal LLC, Office 1703 – Fahidi Heights, Alhamriya, Dubai, United Arab Emirates
          </p>
        </section>
      </div>
    </div>
  );
}
