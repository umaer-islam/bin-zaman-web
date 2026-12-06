import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, ShieldCheck, MessageCircle } from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { FlagshipProjectSection } from "../components/FlagshipProjectSection";
import { SiteGallerySection } from "../components/SiteGallerySection";
import { OwnershipProcessSection } from "../components/OwnershipProcessSection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";
import { ActionButton } from "../components/ui/ActionButton";

export function ProjectDetailPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: FLAGSHIP_PROJECT.title,
    url: `${COMPANY.siteUrl}/project/shuchona-model-town`,
    description: `${FLAGSHIP_PROJECT.landArea} Residential Land Share Project in ${FLAGSHIP_PROJECT.location}. ${FLAGSHIP_PROJECT.totalShares} total shares (${FLAGSHIP_PROJECT.sharesSold} sold, ${FLAGSHIP_PROJECT.sharesRemaining} remaining) at ${FLAGSHIP_PROJECT.priceFormatted} per share. ${FLAGSHIP_PROJECT.earlyBirdOfferDetail}`,
    offers: {
      "@type": "Offer",
      price: FLAGSHIP_PROJECT.pricePerShareBdt,
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <SeoHead
        path="/project/shuchona-model-town"
        title={`Shuchona Model Town 5 Katha Land Share | ${COMPANY.name}`}
        description={`5 Katha Residential Land Share Project in Shuchona Model Town, Mohammadpur, Dhaka-1207. 30 total shares (5 sold, 25 remaining) at 3,50,000 BDT per share with FREE Registration for the first 10 full-payment buyers.`}
        keywords="Shuchona Model Town Land Share, 5 Katha Land Share Mohammadpur, 350000 BDT Land Share Dhaka, Bin Zaman Group Project"
        breadcrumbs={[
          { name: "Home", path: "/" },
          {
            name: "Shuchona Model Town Project",
            path: "/project/shuchona-model-town",
          },
        ]}
        extraSchema={schema}
      />

      {/* Page Hero Banner */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#547083] hover:text-[#233C55]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home Overview</span>
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
                ACTIVE RESIDENTIAL LAND SHARE PROJECT
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
                {FLAGSHIP_PROJECT.title}
              </h1>
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#233C55]" aria-hidden="true" />
                  {FLAGSHIP_PROJECT.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-4 w-4 text-[#233C55]"
                    aria-hidden="true"
                  />
                  {FLAGSHIP_PROJECT.earlyBirdOfferDetail}
                </span>
              </p>
            </div>

            <ActionButton
              variant="primary"
              href={createWhatsAppLink(
                "Assalamu Alaikum Bin Zaman Group, I viewed the Shuchona Model Town 5 Katha project page and want to verify documents and reserve shares."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Site Visit on WhatsApp</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <FlagshipProjectSection />
      <SiteGallerySection />
      <OwnershipProcessSection />
      <LeadCaptureSection />
    </>
  );
}
