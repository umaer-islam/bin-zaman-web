import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Compass, ArrowRight, MessageCircle } from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { KeyMetricsStrip } from "../components/KeyMetricsStrip";
import { SiteGallerySection } from "../components/SiteGallerySection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";
import { ActionButton } from "../components/ui/ActionButton";
import { SectionHeader } from "../components/ui/SectionHeader";

export function MohammadpurPage() {
  const localSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Shuchona Model Town, Mohammadpur, Dhaka-1207",
    address: {
      "@type": "PostalAddress",
      streetAddress: "House 10, Road 04, Shuchona Model Town, Mohammadpur",
      addressLocality: "Dhaka",
      postalCode: "1207",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.746,
      longitude: 90.35,
    },
  };

  return (
    <>
      <SeoHead
        path="/mohammadpur-dhaka"
        title={`Shuchona Model Town & Mohammadpur, Dhaka-1207 Land Share | ${COMPANY.name}`}
        description="Explore residential Land Share ownership in Shuchona Model Town, Mohammadpur, Dhaka-1207 with Bin Zaman Group. Visit House 10, Road 04 for plot inspection and document verification."
        keywords="Shuchona Model Town Mohammadpur Dhaka-1207, Mohammadpur Land Share Dhaka, Bin Zaman Group Mohammadpur Office"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Mohammadpur, Dhaka-1207", path: "/mohammadpur-dhaka" },
        ]}
        extraSchema={localSchema}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#547083] hover:text-[#233C55]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LOCAL GEO HUB • DHAKA-1207</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
                Shuchona Model Town, Mohammadpur, Dhaka-1207
              </h1>
              <p className="mt-5 text-base leading-[1.75] text-[#475569] sm:text-[17px]">
                Both our corporate office and our active 5 Katha Residential
                Land Share project are rooted in Shuchona Model Town,
                Mohammadpur, Dhaka-1207—giving buyers effortless access for
                in-person site walkthroughs and document verification.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <ActionButton variant="primary" to="/project/shuchona-model-town">
                <span>View 5 Katha Offer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <ActionButton
                variant="secondary"
                href={createWhatsAppLink(
                  "Assalamu Alaikum Bin Zaman Group, I would like directions and an appointment to visit your Shuchona Model Town, Mohammadpur office and the 5 Katha plot."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Directions</span>
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <KeyMetricsStrip />

      {/* Local Office & Site Proximity Band */}
      <section className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="ON-GROUND PRESENCE"
            title="Visit Our Mohammadpur Office & Plot Together"
            description="No remote-only sales pitch—inspect both the original records at our office and the physical 5 Katha plot during a single visit."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <MapPin className="h-5 w-5 text-[#233C55]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#233C55]">
                Office Address
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#475569]">
                {COMPANY.address}
              </p>
            </div>
            <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <Compass className="h-5 w-5 text-[#233C55]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-[#233C55]">
                Active Plot Coordinates
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#475569]">
                {FLAGSHIP_PROJECT.location} • 5 Katha residential plot divided
                into {FLAGSHIP_PROJECT.totalShares} shares (
                {FLAGSHIP_PROJECT.sharesRemaining} available).
              </p>
            </div>
            <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <MessageCircle
                className="h-5 w-5 text-[#233C55]"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-bold text-[#233C55]">
                Direct Scheduling
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#475569]">
                Call or message {COMPANY.phoneDisplay} or email {COMPANY.email}{" "}
                to confirm your site visit window.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteGallerySection />
      <LeadCaptureSection />
    </>
  );
}
