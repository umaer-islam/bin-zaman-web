import { Link } from "react-router-dom";
import { DOCUMENT_ROWS } from "../data/site-data";
import { VerificationAuditCard } from "./ui/VerificationAuditCard";
import { ScrollSettle } from "./motion/ScrollSettle";

export function DocumentsSection() {
  return (
    <section
      className="section ground-surface"
      id="documents"
      aria-labelledby="documents-h"
    >
      <div className="wrap grid split-balanced">
        <ScrollSettle className="span-6">
          <div className="section-head">
            <h2 id="documents-h">Documents for land verification</h2>
            <p>
              Inspect copies of the full survey and mutation file at our
              Mohammadpur office with your legal advisor.{" "}
              <Link
                to="/guides/land-document-verification-checklist-bangladesh"
                className="link"
              >
                Open full Bangladesh document checklist
              </Link>
            </p>
          </div>
          <ul className="rows">
            {DOCUMENT_ROWS.map((doc) => (
              <li key={doc.name}>
                <span className="rows__name">
                  {doc.name}
                  <small>{doc.purpose}</small>
                </span>
                <span className="rows__value">{doc.status}</span>
              </li>
            ))}
          </ul>
        </ScrollSettle>
        <ScrollSettle className="span-6 start-7" delay={0.08}>
          <VerificationAuditCard />
        </ScrollSettle>
      </div>
    </section>
  );
}
