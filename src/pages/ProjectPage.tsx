import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import {
  DOCUMENT_ROWS,
  PROCESS_ROWS,
  PROJECT_ROWS,
  SITE_INFO,
  buildWhatsAppLink,
} from "../data/site-data";
import { AnnotationText } from "../components/motion-brew/AnnotationText";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { ShareAvailabilityWidget } from "../components/ui/ShareAvailabilityWidget";
import { VerificationAuditCard } from "../components/ui/VerificationAuditCard";
import {
  GoogleMapEmbed,
  PageHeader,
  RelatedRoutes,
} from "../components/ui/PageShell";

function formatBdt(amount: number): string {
  return "৳" + new Intl.NumberFormat("en-IN").format(amount);
}

export function ProjectPage() {
  const [shareCount, setShareCount] = useState(1);
  const totalAmount = shareCount * SITE_INFO.sharePriceBdt;

  return (
    <article>
      <PageHeader
        eyebrow="Active Flagship Project · Zam Zam City, Dhaka"
        title="Al Qamar Palace — 5.5 Katha Land Share in Zam Zam City, Dhaka"
        summary="Bin Zaman Group's Al Qamar Palace (5.5-katha North/South-facing plot in Zam Zam City, Dhaka — only 3km from Bosila Bridge) features 1,200 sq ft units, planned 10-storey building (3 flats/floor), 25 ft & 30 ft roads, electricity connection, and 4 of 30 shares left at ৳4,70,000."
        highlights={[
          "Zam Zam City, Dhaka (3km from Bosila Bridge)",
          "1,200 sq ft · 10-Storey",
          "4 shares remaining",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Al Qamar Palace" },
        ]}
      />

      <section className="section">
        <div className="wrap grid split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>Project Specifications &amp; Share Availability</h2>
              <p>
                Review fixed plot size, open share inventory (only 4 remaining), and{" "}
                <AnnotationText
                  type="underline"
                  color="#233c55"
                  strokeWidth={2}
                >
                  direct Saf Kabla deed terms
                </AnnotationText>{" "}
                before booking a site walk at Al Qamar Palace.
              </p>
            </div>
            <ul className="rows">
              {PROJECT_ROWS.map((row) => (
                <li key={row.label}>
                  <span className="rows__name">
                    {row.label}
                    <small>{row.detail}</small>
                  </span>
                  <span className="rows__value">{row.value}</span>
                </li>
              ))}
            </ul>
            <div className="share-calc">
              <div className="field">
                <label htmlFor="project-share-count">Select shares to estimate</label>
                <select
                  id="project-share-count"
                  value={shareCount}
                  onChange={(e) => setShareCount(Number(e.target.value))}
                >
                  <option value={1}>1 share (1/30th stake)</option>
                  <option value={2}>2 shares (2/30th stake)</option>
                  <option value={3}>3 shares (3/30th stake)</option>
                  <option value={4}>4 shares (4/30th stake)</option>
                </select>
              </div>
              <div className="share-calc__out" aria-live="polite">
                <span className="share-calc__total">{formatBdt(totalAmount)}</span>
                <span className="share-calc__note">
                  Only 4 shares remaining at {SITE_INFO.sharePriceFormatted} per share · Direct Saf Kabla
                </span>
              </div>
            </div>
            <div className="btn-row" style={{ marginTop: "var(--s-6)" }}>
              <a
                className="btn btn--primary"
                href={buildWhatsAppLink(
                  `Assalamu Alaikum Bin Zaman Group, I am interested in ${shareCount} share(s) (${formatBdt(totalAmount)}) in Al Qamar Palace at Zam Zam City, Dhaka (3km from Bosila Bridge) and would like to inspect documents.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book via WhatsApp
              </a>
              <Link className="btn btn--secondary" to="/contact">
                Office &amp; contact details
              </Link>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <ShareAvailabilityWidget linkToProject={false} />
          </ScrollSettle>
        </div>
      </section>

      <section className="section ground-surface">
        <div className="wrap grid split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>Step-by-Step Verification Workflow</h2>
              <p>
                Every prospective buyer inspects the physical plot and reviews
                registered papers prior to financial commitment.
              </p>
            </div>
            <ul className="rows">
              {PROCESS_ROWS.map((step) => (
                <li key={step.step}>
                  <span className="rows__name">
                    {step.step} — {step.title}
                    <small>{step.summary}</small>
                  </span>
                  <span className="rows__value">{step.timing}</span>
                </li>
              ))}
            </ul>
            <div className="free-reg-callout">
              <ShieldCheck size={18} aria-hidden="true" />
              <div>
                <strong>Final 4 Shares Availability Notice:</strong> 26 of 30
                undivided shares in Al Qamar Palace (Zam Zam City, Dhaka — only
                3km from Bosila Bridge) are already allocated. The final 4 shares
                remain available at ৳4,70,000 per share with direct Saf Kabla
                Sub-Registry deed transfer.
              </div>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <VerificationAuditCard />
          </ScrollSettle>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid--top">
          <ScrollSettle className="span-5">
            <div className="section-head">
              <h2>Project Site &amp; Mohammadpur Office Map</h2>
              <p>
                Review title papers at our Mohammadpur office (House 10, Road
                04, Shuchona Model Town, Dhaka-1207, Sat–Thu 10:00 AM–10:00 PM)
                and join a guided site tour to the 5.5-katha Al Qamar Palace
                plot in Zam Zam City, Dhaka (3km from Bosila Bridge).
              </p>
            </div>
            <ul className="plain-check-list">
              {DOCUMENT_ROWS.map((doc) => (
                <li key={doc.name}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>
                    <strong>{doc.name}</strong> — {doc.purpose}
                  </span>
                </li>
              ))}
            </ul>
            <div className="btn-row" style={{ marginTop: "var(--s-5)" }}>
              <a
                className="btn btn--primary"
                href={SITE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={16} aria-hidden="true" />
                Open directions
              </a>
            </div>
          </ScrollSettle>
          <ScrollSettle className="span-7" delay={0.08}>
            <GoogleMapEmbed title="Shuchona Model Town, Mohammadpur Map" />
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/projects/shuchona-model-town-land-share" />
    </article>
  );
}
