import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { FileCheck2, ShieldCheck, ArrowUpRight } from "lucide-react";
import { DOCUMENT_ROWS } from "../../data/site-data";

/**
 * Interactive architectural inspection card pairing document verification rows
 * with Framer Motion layout indicators (replaces generic stock placeholder photos).
 */
export function VerificationAuditCard() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { pathname } = useLocation();
  const isChecklistPage =
    pathname === "/guides/land-document-verification-checklist-bangladesh";
  const current = DOCUMENT_ROWS[selectedIdx] ?? DOCUMENT_ROWS[0];

  return (
    <div className="audit-card">
      <div className="audit-card__head">
        <span className="audit-card__badge">
          <ShieldCheck size={15} aria-hidden="true" />
          Open Desk Verification
        </span>
        <span className="audit-card__meta">House 10, Road 04 · Office File</span>
      </div>

      <div className="audit-card__tabs" role="tablist" aria-label="Document steps">
        {DOCUMENT_ROWS.map((doc, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={doc.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIdx(idx)}
              className={`audit-card__tab${isActive ? " is-selected" : ""}`}
            >
              {isActive && (
                <motion.span
                  layoutId="audit-active-pill"
                  className="audit-card__tab-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="audit-card__tab-label">0{idx + 1}</span>
            </button>
          );
        })}
      </div>

      <div className="audit-card__detail">
        <div className="audit-card__row">
          <FileCheck2 size={18} className="audit-card__icon" aria-hidden="true" />
          <div>
            <p className="audit-card__status">{current.status}</p>
            <h3>{current.name}</h3>
          </div>
        </div>
        <p className="audit-card__desc">{current.purpose}</p>
      </div>

      <div className="audit-card__foot">
        <p>
          Buyers &amp; independent lawyers can verify original record copies
          before payment.
        </p>
        <Link
          to={
            isChecklistPage
              ? "/contact"
              : "/guides/land-document-verification-checklist-bangladesh"
          }
          className="link inline-link"
        >
          {isChecklistPage
            ? "Book in-person record inspection"
            : "Read full verification checklist"}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
