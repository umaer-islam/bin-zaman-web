import { Link } from "react-router-dom";
import { Building2, FileSearch, MapPin, ShieldCheck } from "lucide-react";
import { SITE_INFO, buildWhatsAppLink } from "../data/site-data";
import { ScrollSettle } from "../components/motion/ScrollSettle";
import {
  GoogleMapEmbed,
  PageHeader,
  RelatedRoutes,
} from "../components/ui/PageShell";

export function MohammadpurPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Local Authority Guide · Dhaka-1207"
        title="Residential Land Share in Mohammadpur & Shuchona Model Town"
        summary="Residential land shares in Mohammadpur allow Dhaka families to secure direct Saf Kabla land ownership inside an established neighborhood before construction begins. At Shuchona Model Town (Dhaka-1207), Bin Zaman Group operates an on-site office at House 10, Road 04 for transparent plot and record inspection."
        highlights={[
          "direct Saf Kabla land ownership",
          "Shuchona Model Town",
          "House 10, Road 04",
        ]}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Land Share Mohammadpur" },
        ]}
      />

      <section className="section">
        <div className="wrap grid split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>Why Families Prioritize Mohammadpur Residential Zones</h2>
              <p>
                Compared with speculative outer-suburb schemes, established blocks
                within Mohammadpur connect daily school, healthcare, shopping,
                and road networks across western and central Dhaka.
              </p>
            </div>
            <div className="info-cards-stack">
              <div className="info-card">
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <h3>Established Dhaka-1207 Neighborhood</h3>
                  <p>
                    Shuchona Model Town sits inside the wider Mohammadpur urban
                    catchment with paved internal residential streets rather than
                    undeveloped distant wetland plots.
                  </p>
                </div>
              </div>
              <div className="info-card">
                <Building2 size={18} aria-hidden="true" />
                <div>
                  <h3>Separate Land Title Before Construction</h3>
                  <p>
                    Instead of committing high upfront premiums on pre-priced ready
                    apartments, co-owners lock registered undivided land shares first
                    and design their building jointly afterward.
                  </p>
                </div>
              </div>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <div className="hero__media" style={{ minHeight: "360px" }}>
              <img
                src="/assets/img/photo-887.jpg"
                srcSet="/assets/img/photo-887-500.jpg 500w, /assets/img/photo-887-960.jpg 960w, /assets/img/photo-887.jpg 1280w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={1280}
                height={853}
                alt="Clean multi-storey concrete apartment facade representing joint residential construction in Mohammadpur"
                loading="lazy"
              />
            </div>
          </ScrollSettle>
        </div>
      </section>

      <section className="section ground-surface">
        <div className="wrap grid split-balanced">
          <ScrollSettle className="span-6">
            <div className="section-head">
              <h2>How Bin Zaman Group&apos;s On-Site Office Works</h2>
              <p>
                We keep our desk right inside Shuchona Model Town so visitors can
                audit all survey records and depart cleanly with our team for the
                5.5-katha Zam Zam City, Dhaka plot (3km from Bosila Bridge).
              </p>
            </div>
            <div className="info-cards-stack">
              <div className="info-card">
                <FileSearch size={18} aria-hidden="true" />
                <div>
                  <h3>Bring Your Lawyer or Surveyor First</h3>
                  <p>
                    Review CS, SA, RS, BS/BRSA khatians, mutation (Namjari), Khajna,
                    and linked transfer deeds at House 10, Road 04 with zero booking
                    pressure.
                  </p>
                </div>
              </div>
              <div className="info-card">
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <h3>Al Qamar Palace — Zam Zam City, Dhaka (3km from Bosila Bridge)</h3>
                  <p>
                    5.5-katha North/South-facing residential plot with 1,200 sq ft
                    units, planned 10-storey building (3 flats/floor), 25 ft &amp;
                    30 ft roads, and electricity. 4 of 30 shares remain open at{" "}
                    {SITE_INFO.sharePriceFormatted} per share via Saf Kabla deed.
                  </p>
                </div>
              </div>
            </div>
            <div className="btn-row" style={{ marginTop: "var(--s-6)" }}>
              <Link
                className="btn btn--primary"
                to="/projects/shuchona-model-town-land-share"
              >
                Explore active 5.5-katha project
              </Link>
              <a
                className="btn btn--secondary"
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule site visit
              </a>
            </div>
          </ScrollSettle>

          <ScrollSettle className="span-6 start-7" delay={0.08}>
            <GoogleMapEmbed title="Bin Zaman Group On-Site Office in Mohammadpur" />
          </ScrollSettle>
        </div>
      </section>

      <RelatedRoutes currentPath="/land-share-mohammadpur" />
    </article>
  );
}
