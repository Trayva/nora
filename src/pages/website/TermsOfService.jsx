import React from "react";
import { Link } from "react-router-dom";
import {
  LEGAL_LAST_UPDATED,
  styles,
  LegalNav,
  EntitiesGrid,
  TableOfContents,
} from "./legalShared";

const TOC = [
  { id: "entities", label: "Contracting Entities & Acceptance" },
  { id: "accounts-kyc", label: "Accounts, Roles & KYC" },
  { id: "esignatures", label: "E-Signatures & Binding Contracts" },
  { id: "payments", label: "Orders, Wallets, Invoices & Taxes" },
  { id: "operations", label: "Kiosks, Supply Chain & Food Safety" },
  { id: "cameras", label: "Kiosk Cameras & Monitoring" },
  { id: "ai-terms", label: "NORA AI Assistant Terms" },
  { id: "ip", label: "Intellectual Property & Concepts" },
  { id: "aup-security", label: "Acceptable Use & Security Logging" },
  { id: "termination", label: "Suspension, Termination & Deletion" },
  { id: "liability", label: "Disclaimers & Limitation of Liability" },
  { id: "governing-law", label: "Governing Law & Disputes" },
  { id: "changes-contact", label: "Changes & Contact" },
];

export default function TermsOfService() {
  return (
    <div style={styles.container}>
      <div style={styles.badge}>Terms &amp; Conditions · Nigeria &amp; UAE</div>
      <h1 style={styles.h1}>Terms of Service</h1>
      <p style={styles.subtitle}>
        Last Updated: {LEGAL_LAST_UPDATED} · Governing NORA Web, Mobile, Kiosks, Marketplace &amp; AI Assistant
      </p>

      <LegalNav active="terms" />
      <EntitiesGrid roleLabel="Contracting Entity" />
      <TableOfContents items={TOC} />

      <div style={styles.body}>
        <section id="entities" style={styles.section}>
          <h2 style={styles.h2}>1. Contracting Entities &amp; Acceptance</h2>
          <p>
            By accessing or using the NORA platform, web app, mobile apps, kiosks, APIs, or AI Assistant, you agree
            to these Terms, our{" "}
            <Link to="/legal/privacy-policy" style={styles.link}>
              Privacy Policy
            </Link>
            , and our{" "}
            <Link to="/legal/aup" style={styles.link}>
              Acceptable Use Policy
            </Link>
            . For Nigeria users and NGN invoices, your contracting entity is <strong>NORA AI Ltd</strong>. For UAE
            and all other international users (including AED and other non-NGN invoices), your contracting entity is{" "}
            <strong>Dalsmanone Portal LLC</strong>.
          </p>
        </section>

        <section id="accounts-kyc" style={styles.section}>
          <h2 style={styles.h2}>2. Accounts, Roles &amp; KYC Verification</h2>
          <p>
            You must be at least 18 years old to register. You are responsible for keeping your password, 2FA, and
            wallet transaction PIN confidential and for all activity under your account. Vendors, Operators,
            Suppliers, Riders, and Kiosk/Franchise Owners must complete identity verification (via{" "}
            <strong>Sumsub</strong> or compliance review) before accessing restricted financial or operational
            features.
          </p>
        </section>

        <section id="esignatures" style={styles.section}>
          <h2 style={styles.h2}>3. E-Signatures &amp; Binding Contracts</h2>
          <p>
            Kiosk purchases, franchise leases, concept rentals, and vendor brand assignments may require electronic
            signature. Typing your full name, checking the consent box, and submitting creates a legally binding
            electronic signature under both Nigerian electronic evidence/transactions law and{" "}
            <strong>UAE Federal Decree-Law No. 46 of 2021 on Electronic Transactions and Trust Services</strong>.
          </p>
        </section>

        <section id="payments" style={styles.section}>
          <h2 style={styles.h2}>4. Orders, Wallets, Invoices &amp; Taxes</h2>
          <p>
            All kiosk purchases, rentals, supply orders, and service fees generate invoices specifying amounts,
            applicable VAT/taxes, deposits, discounts, due dates, and currency. Payments are processed via{" "}
            <strong>Paystack</strong> (Nigeria), <strong>Stripe</strong> (UAE/international), or approved bank
            transfer methods. Unpaid or overdue invoices may result in suspension of licenses, kiosks, or access.
          </p>
        </section>

        <section id="operations" style={styles.section}>
          <h2 style={styles.h2}>5. Kiosks, Supply Chain &amp; Food Safety</h2>
          <p>
            Vendors, operators, suppliers, and riders are responsible for complying with applicable food safety,
            hygiene, licensing, labor, and delivery laws—including <strong>NAFDAC</strong> and state agencies in
            Nigeria and <strong>Dubai Municipality</strong> regulations in the UAE. You agree to maintain accurate
            inventory, task records, and brand quality standards.
          </p>
        </section>

        <section id="cameras" style={styles.section}>
          <h2 style={styles.h2}>6. Kiosk Cameras &amp; Operational Monitoring</h2>
          <p>
            Kiosk CCTV and live camera monitoring (planned via <strong>go2rtc</strong>) is currently{" "}
            <strong>in development and not yet available</strong>. Once deployed on equipped kiosks, owners and
            operators must display visible signage informing staff and customers of monitoring and must not tamper
            with or disable assigned camera equipment.
          </p>
        </section>

        <section id="ai-terms" style={styles.section}>
          <h2 style={styles.h2}>7. NORA AI Assistant Terms</h2>
          <div style={styles.callout}>
            <strong>AI Notice:</strong> NORA AI Assistant conversations are{" "}
            <strong>not end-to-end encrypted</strong> and may be stored and reviewed by authorized administrators.
            Never enter passwords, OTPs, PINs, card/bank details, or government ID numbers into the chat.
          </div>
          <p style={{ marginTop: 12 }}>
            The AI Assistant uses third-party generative AI (<strong>Google Gemini</strong>) to answer questions and
            assist with platform actions. Outputs are provided &ldquo;as is&rdquo; and may contain errors; always
            verify financial figures, invoices, and contracts before acting. It does not provide legal, tax, or
            accounting advice.
          </p>
        </section>

        <section id="ip" style={styles.section}>
          <h2 style={styles.h2}>8. Intellectual Property &amp; Brand Concepts</h2>
          <p>
            The NORA software, trademarks, designs, and documentation belong to NORA AI Ltd, Dalsmanone Portal LLC,
            or their licensors. Food brand concepts, menus, and recipes remain the property of their respective
            Vendors and may only be used during an active, approved rental or franchise agreement.
          </p>
        </section>

        <section id="aup-security" style={styles.section}>
          <h2 style={styles.h2}>9. Acceptable Use &amp; Security Logging</h2>
          <p>
            All users must comply with our{" "}
            <Link to="/legal/aup" style={styles.link}>
              Acceptable Use Policy
            </Link>
            . You acknowledge that authenticated and unauthenticated platform requests are logged and monitored for
            security, fraud prevention, and reliability as described in our Privacy Policy.
          </p>
        </section>

        <section id="termination" style={styles.section}>
          <h2 style={styles.h2}>10. Suspension, Termination &amp; Account Deletion</h2>
          <p>
            We may suspend or terminate accounts for breaches of these Terms or the AUP, overdue invoices, fraud,
            or safety/legal risks. You may request account deletion anytime via the{" "}
            <Link to="/legal/delete-account" style={styles.link}>
              Delete Account page
            </Link>
            , subject to settling active leases, orders, or open balances.
          </p>
        </section>

        <section id="liability" style={styles.section}>
          <h2 style={styles.h2}>11. Disclaimers &amp; Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, the platform and AI Assistant are provided &ldquo;as is&rdquo;
            and &ldquo;as available.&rdquo; Neither NORA AI Ltd nor Dalsmanone Portal LLC is liable for indirect,
            incidental, consequential, or punitive damages, third-party outages, unverified AI outputs, or losses
            arising from compromised user credentials.
          </p>
        </section>

        <section id="governing-law" style={styles.section}>
          <h2 style={styles.h2}>12. Governing Law &amp; Disputes</h2>
          <ul style={styles.ul}>
            <li>
              <strong>Nigeria (NORA AI Ltd):</strong> Governed by the laws of the{" "}
              <strong>Federal Republic of Nigeria</strong>; disputes resolved by competent courts in Abuja, Nigeria.
            </li>
            <li>
              <strong>UAE &amp; International (Dalsmanone Portal LLC):</strong> Governed by the federal laws of the{" "}
              <strong>United Arab Emirates</strong> as applicable in Dubai; disputes resolved by competent courts of
              Dubai, UAE.
            </li>
          </ul>
        </section>

        <section id="changes-contact" style={styles.section}>
          <h2 style={styles.h2}>13. Changes &amp; Contact</h2>
          <p>
            We may update these Terms periodically; continued use after updates constitutes acceptance. Contact{" "}
            <a href="mailto:contact@trynora.net" style={styles.link}>
              contact@trynora.net
            </a>{" "}
            (Nigeria) or{" "}
            <a href="mailto:support@trynora.net" style={styles.link}>
              support@trynora.net
            </a>{" "}
            (UAE &amp; International).
          </p>
        </section>
      </div>
    </div>
  );
}
