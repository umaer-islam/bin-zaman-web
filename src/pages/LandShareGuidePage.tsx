import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, ArrowRight } from "lucide-react";
import {
  COMPANY,
  LEGAL_CHECKLIST_ITEMS,
} from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { ComparisonSection } from "../components/ComparisonSection";
import { WhyLandShareSection } from "../components/WhyLandShareSection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";
import { ActionButton } from "../components/ui/ActionButton";
import { SectionHeader } from "../components/ui/SectionHeader";

export function LandShareGuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Complete Guide to Land Share Ownership & Saf Kabla Registration in Bangladesh",
    description:
      "Learn how Land Share projects work in Dhaka, Bangladesh—comparing Saf Kabla land ownership vs traditional ready-flat buying, cost-at-construction governance, and key land documents.",
    author: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
    },
    mainEntityOfPage: `${COMPANY.siteUrl}/land-share-guide`,
  };

  return (
    <>
      <SeoHead
        path="/land-share-guide"
        title={`Land Share Guide in Bangladesh (Saf Kabla & Legal Basics) | ${COMPANY.name}`}
        description="Authoritative guide on buying a Land Share in Dhaka, Bangladesh: Saf Kabla (সাফ-কবলা) registration, CS/SA/RS/BS Khatians, Namjari, and Land Share vs Ready Flat comparison."
        keywords="What is Land Share in Bangladesh, Saf Kabla registration guide, Land Share vs Ready Flat Dhaka, Namjari Khatian Bangladesh"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Land Share Guide", path: "/land-share-guide" },
        ]}
        extraSchema={articleSchema}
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

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>BUYER EDUCATION & AEO PILLAR GUIDE</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
              How Land Share Ownership Works in Bangladesh
            </h1>
            <p className="mt-5 text-base leading-[1.75] text-[#475569] sm:text-[17px]">
              In a Land Share model, buyers jointly acquire an urban residential
              plot and register proportional undivided land shares directly in
              their own names via Saf Kabla (সাফ-কবলা) deed before building
              construction begins—combining early legal title security with
              transparent construction-at-cost development.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionButton variant="primary" to="/project/shuchona-model-town">
                <span>View Active 5 Katha Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <ActionButton variant="secondary" to="/legal-verification">
                <span>Document Verification Checklist</span>
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <ComparisonSection />
      <WhyLandShareSection />

      {/* Legal Terminology Glossary */}
      <section className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="BANGLADESH LAND LAW GLOSSARY"
            title="Essential Terms Every Land Share Buyer Should Know"
            description="Verify every term below during your in-person document review at House 10, Road 04, Shuchona Model Town, Mohammadpur."
          />

          <dl className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEGAL_CHECKLIST_ITEMS.map((doc) => (
              <div
                key={doc.code}
                className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-7"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#547083]">
                    {doc.code}
                  </span>
                  <dt className="mt-3 text-lg font-bold text-[#233C55]">
                    {doc.term}
                  </dt>
                  <p className="font-bangla mt-1 text-xs font-semibold text-[#547083]">
                    {doc.termBn}
                  </p>
                  <dd className="mt-3 text-sm leading-[1.7] text-[#475569]">
                    {doc.purpose}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <LeadCaptureSection />
    </>
  );
}
