import { Link } from "react-router-dom";
import { ArrowLeft, CalendarCheck } from "lucide-react";
import { COMPANY } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { LeadCaptureSection } from "../components/LeadCaptureSection";

export function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${COMPANY.name}`,
    url: `${COMPANY.siteUrl}/contact`,
    mainEntity: {
      "@type": "RealEstateAgent",
      name: COMPANY.name,
      telephone: COMPANY.phoneDisplay,
      email: COMPANY.email,
      address: COMPANY.address,
    },
  };

  return (
    <>
      <SeoHead
        path="/contact"
        title={`Book Office & Site Visit | ${COMPANY.name}`}
        description={`Contact Bin Zaman Group at ${COMPANY.phoneDisplay} or visit ${COMPANY.address} to inspect documents and reserve Land Shares in Shuchona Model Town, Mohammadpur.`}
        keywords="Contact Bin Zaman Group, Book Site Visit Shuchona Model Town, Mohammadpur Land Share WhatsApp"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        extraSchema={contactSchema}
      />

      <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#547083] hover:text-[#233C55]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>OFFICE & SITE CONSULTATION</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
              Contact Bin Zaman Group
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#475569]">
              Schedule your document review and 5 Katha Shuchona Model Town
              walkthrough in person or via WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <LeadCaptureSection />
    </>
  );
}
