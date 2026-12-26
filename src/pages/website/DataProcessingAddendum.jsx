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
  { id: "roles", label: "Roles & Applicability" },
  { id: "details", label: "Processing Details" },
  { id: "obligations", label: "Processor Obligations" },
  { id: "subprocessors", label: "Authorized Sub-Processors" },
  { id: "transfers", label: "International Transfers" },
  { id: "breach", label: "Personal Data Breach" },
  { id: "audit-deletion", label: "Audit, Return & Deletion" },
  { id: "contact", label: "Contact" },
];

export default function DataProcessingAddendum() {
  return (
    <div style={styles.container}>
      <div style={styles.badge}>B2B Compliance · NDPA 2023 &amp; UAE PDPL</div>
      <h1 style={styles.h1}>Data Processing Addendum (DPA)</h1>
      <p style={styles.subtitle}>
        Last Updated: {LEGAL_LAST_UPDATED} · Applies to Vendors, Concept Owners, Franchisees &amp; Corporate Partners
      </p>

      <LegalNav active="dpa" />
      <EntitiesGrid roleLabel="Processor / Operator" />
      <TableOfContents items={TOC} />

      <div style={styles.body}>
        <section id="roles" style={styles.section}>
          <h2 style={styles.h2}>1. Roles &amp; Applicability</h2>
          <p>
            This Data Processing Addendum (&ldquo;DPA&rdquo;) forms part of your{" "}
            <Link to="/legal/terms" style={styles.link}>
              Terms of Service
            </Link>{" "}
            and commercial agreements with <strong>NORA AI Ltd</strong> (Nigeria) or{" "}
            <strong>Dalsmanone Portal LLC</strong> (UAE &amp; International). Where a Vendor, Brand/Concept Owner,
            Franchisee, or Corporate Supplier provides or collects personal data of their staff, operators, or
            customers through the NORA platform, that partner is the <strong>Data Controller</strong> and NORA acts
            as the <strong>Data Processor</strong> solely to provide the contracted services.
          </p>
        </section>

        <section id="details" style={styles.section}>
          <h2 style={styles.h2}>2. Processing Details</h2>
          <ul style={styles.ul}>
            <li><strong>Subject Matter &amp; Purpose:</strong> Operating smart kiosks, order fulfillment, delivery coordination, inventory, supply requests, operator tasks, invoicing, and analytics.</li>
            <li><strong>Duration:</strong> For the term of the active agreement plus any legally mandated retention period.</li>
            <li><strong>Categories of Data Subjects:</strong> Customers, assigned operators, delivery riders, vendor staff, and authorized representatives.</li>
            <li><strong>Categories of Personal Data:</strong> Contact details, delivery addresses/coordinates, order &amp; payment references, task logs/media, and support messages. (Kiosk CCTV/camera feeds are currently in development and not yet processed in production.)</li>
          </ul>
        </section>

        <section id="obligations" style={styles.section}>
          <h2 style={styles.h2}>3. Processor Obligations</h2>
          <ul style={styles.ul}>
            <li>Process personal data only on documented instructions from the Controller (including via platform actions) unless required by law.</li>
            <li>Ensure personnel authorized to process personal data are bound by confidentiality obligations.</li>
            <li>Maintain appropriate technical and organizational security controls (TLS encryption, hashed credentials/PINs, RBAC, and redacted audit logs).</li>
            <li>Reasonably assist the Controller in responding to Data Subject Requests (access, correction, deletion, objection) and regulatory inquiries.</li>
          </ul>
        </section>

        <section id="subprocessors" style={styles.section}>
          <h2 style={styles.h2}>4. Authorized Sub-Processors</h2>
          <p>
            The Controller provides general authorization for NORA to engage the sub-processors listed below to
            deliver the platform. We will update this list before onboarding any material new sub-processor handling
            personal data.
          </p>
          <SubProcessorsTable />
        </section>

        <section id="transfers" style={styles.section}>
          <h2 style={styles.h2}>5. International Transfers</h2>
          <p>
            Where personal data is transferred across borders (including between Nigeria, the United Arab Emirates,
            and cloud/AI service providers), the parties agree to apply lawful transfer mechanisms and technical
            safeguards required under the <strong>NDPA 2023</strong> and <strong>UAE PDPL</strong>.
          </p>
        </section>

        <section id="breach" style={styles.section}>
          <h2 style={styles.h2}>6. Personal Data Breach</h2>
          <p>
            NORA will notify the affected Controller without undue delay (and within <strong>72 hours</strong> of
            confirming a breach where feasible) with available details of the incident, affected data categories,
            containment actions taken, and contact details for follow-up.
          </p>
        </section>

        <section id="audit-deletion" style={styles.section}>
          <h2 style={styles.h2}>7. Audit, Return &amp; Deletion</h2>
          <p>
            Upon termination of the commercial agreement, NORA will, at the Controller&apos;s written request,
            return or permanently delete/anonymize personal data processed on its behalf—except for financial,
            tax, invoice, and e-signed contract records retained for up to <strong>7 years</strong> as required by
            Nigerian or UAE law. Controllers may request reasonable compliance information by contacting{" "}
            <a href="mailto:privacy@trynora.net" style={styles.link}>
              privacy@trynora.net
            </a>
            .
          </p>
        </section>

        <section id="contact" style={styles.section}>
          <h2 style={styles.h2}>8. Contact</h2>
          <p>
            For DPA execution copies or privacy compliance questions, email{" "}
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
