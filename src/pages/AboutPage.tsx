import { Link } from "react-router-dom";
import { ShieldCheck, FileCheck2, Compass } from "lucide-react";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { AnnotationText } from "../components/motion-brew/AnnotationText";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import { PageHeader, RelatedRoutes } from "../components/ui/PageShell";

export function AboutPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Dhaka Real Estate Entity · Company Profile"
        title="About Bin Zaman Group"
        summary="Bin Zaman Group is a residential land share development company based in Mohammadpur, Dhaka, Bangladesh. Guided by 'Every Great future starts with land' (প্রতিটি বড় ভবিষ্যতের শুরু জমি দিয়েই), the firm focuses on document-first buyer verification, transparent undivided Saf Kabla share allocation, and collective homeowner planning."
        highlights={[
          "Mohammadpur, Dhaka, Bangladesh",
          "document-first buyer verification",
          "Saf Kabla share allocation",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "About Bin Zaman Group" },
        ]}
      />

      <section className="section">
        <div className="wrap grid split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>
                Every Great{" "}
                <AnnotationText type="underline" color="#233c55" strokeWidth={2}>
                  future
                </AnnotationText>{" "}
                starts with land
              </h2>
              <p className="t-lead" lang="bn">
                {SITE_INFO.taglineBn}
              </p>
              <p>
                Home ownership in Dhaka starts long before concrete is poured—it
                begins with verifiable land title, clean survey records, and clear
                contract terms between co-owners.
              </p>
            </div>
            <div className="prose-block">
              <h3>Transparency-First Operating Standard</h3>
              <p>
                We intentionally omit speculative return promises, artificial resale
                projections, and high-pressure booking tactics. Instead, we publish
                straight plot measurements, exact share inventory (30 total shares
                with 26 sold and 4 remaining), and direct per-share pricing (
                {SITE_INFO.sharePriceFormatted}).
              </p>
              <h3>Document-First Booking Policy</h3>
              <p>
                Before finalizing any land share reservation at Al Qamar Palace in
                Zam Zam City, Dhaka (3km from Bosila Bridge), buyers and their
                independent legal advisors examine CS, SA, RS, and BS/BRSA
                khatians, Namjari mutation records, and linked deeds at our
                Mohammadpur office desk.
              </p>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <div className="info-cards-stack">
              <div className="info-card">
                <Compass size={18} aria-hidden="true" />
                <div>
                  <h3>Official Company Identity (NAP)</h3>
                  <p>
                    <strong>Brand:</strong> {SITE_INFO.brandName}
                    <br />
                    <strong>Office:</strong> {SITE_INFO.officeAddress}
                    <br />
                    <strong>Phone / WhatsApp:</strong> {SITE_INFO.phoneDisplay}
                    <br />
                    <strong>Alt Phone:</strong> {SITE_INFO.altPhoneDisplay}
                    <br />
                    <strong>Email:</strong> {SITE_INFO.email}
                  </p>
                </div>
              </div>
              <div className="info-card">
                <FileCheck2 size={18} aria-hidden="true" />
                <div>
                  <h3>Current Active Project</h3>
                  <p>
                    Al Qamar Palace · 5.5-katha residential plot at Zam Zam City,
                    Dhaka (only 3km from Bosila Bridge · 1,200 sq ft units,
                    planned 10-storey building, 3 flats/floor, 25 ft &amp; 30 ft
                    roads, North/South facing, 4 of 30 shares remaining at{" "}
                    {SITE_INFO.sharePriceFormatted} per share).
                  </p>
                </div>
              </div>
              <div className="info-card">
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <h3>Connect &amp; Inspect Directly</h3>
                  <p>
                    <a
                      className="link"
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="me noopener noreferrer"
                    >
                      Official Facebook Page
                    </a>{" "}
                    ·{" "}
                    <Link
                      className="link"
                      to="/projects/shuchona-model-town-land-share"
                    >
                      Inspect Project Page
                    </Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="btn-row" style={{ marginTop: "var(--s-5)" }}>
              <a
                className="btn btn--primary"
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book office consultation
              </a>
              <Link className="btn btn--secondary" to="/contact">
                View map &amp; hours
              </Link>
            </div>
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/about" />
    </article>
  );
}
