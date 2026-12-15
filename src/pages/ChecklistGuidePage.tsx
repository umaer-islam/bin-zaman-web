import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { CHECKLIST_DETAILS } from "../data/pages-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { VerificationAuditCard } from "../components/ui/VerificationAuditCard";
import { PageHeader, RelatedRoutes } from "../components/ui/PageShell";

export function ChecklistGuidePage() {
  return (
    <article>
      <PageHeader
        eyebrow="Linkable Verification Checklist · Bangladesh"
        title="Land Document Verification Checklist in Bangladesh"
        summary="Verifying residential land in Bangladesh requires reviewing continuous survey Khatiyans (CS, SA, RS, and BS), AC Land Office Mutation (Namjari) with DCR receipts, the complete Bia Deed transfer chain, a matching Mouza Map, and a Sub-Registry Non-Encumbrance Certificate (NEC) through independent legal counsel prior to Saf Kabla registration."
        highlights={[
          "CS, SA, RS, and BS",
          "Mutation (Namjari)",
          "Non-Encumbrance Certificate (NEC)",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Guides", to: "/guides/land-share-buying-guide-dhaka" },
          { label: "Document Verification Checklist" },
        ]}
      />

      <section className="section">
        <div className="wrap grid grid--top">
          <ScrollSettle className="span-7">
            <div className="legal-notice">
              <Scale size={18} aria-hidden="true" />
              <div>
                <strong>Educational Guidance Notice:</strong> This checklist is
                general educational guidance for property buyers in Bangladesh—it
                does not constitute legal advice. Always engage an independent
                property advocate and licensed surveyor (Amin) before signing any
                deed or transferring funds.
              </div>
            </div>

            <div className="checklist-cards">
              {CHECKLIST_DETAILS.map((item, idx) => (
                <div className="checklist-card" key={item.title}>
                  <div className="checklist-card__head">
                    <span className="checklist-card__num">0{idx + 1}</span>
                    <div>
                      <h2>{item.title}</h2>
                      <p className="checklist-card__bn" lang="bn">
                        {item.banglaTerm}
                      </p>
                    </div>
                  </div>
                  <p>
                    <strong>What it shows:</strong> {item.whatItShows}
                  </p>
                  <p>
                    <strong>What to check:</strong> {item.howBuyersReview}
                  </p>
                </div>
              ))}
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-5 guide-sidebar" delay={0.08}>
            <VerificationAuditCard />
            <div className="info-card" style={{ marginTop: "var(--s-5)" }}>
              <div>
                <h3>Inspect Files in Person at Mohammadpur</h3>
                <p>
                  For our active 5.5-katha Al Qamar Palace plot at Zam Zam City,
                  Dhaka (3km from Bosila Bridge), buyers may bring their advocate
                  directly to our Mohammadpur office at{" "}
                  <strong>House 10, Road 04, Shuchona Model Town</strong> to
                  audit copies of the active survey and mutation files.
                </p>
                <div className="btn-row" style={{ marginTop: "var(--s-4)" }}>
                  <Link className="btn btn--primary" to="/contact">
                    Schedule file inspection
                  </Link>
                </div>
              </div>
            </div>
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/guides/land-document-verification-checklist-bangladesh" />
    </article>
  );
}
