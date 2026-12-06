import { Link } from "react-router-dom";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { COMPANY, FAQ_LIST } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { FaqSection } from "../components/FaqSection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";

export function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_LIST.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        path="/faq"
        title={`Land Share Frequently Asked Questions (FAQ) | ${COMPANY.name}`}
        description="Answers to common questions about Land Share in Dhaka, 5 Katha / 30 Shares pricing (3,50,000 BDT/share), Free Registration early-bird offer, and document verification."
        keywords="Land Share FAQ Bangladesh, Saf Kabla FAQ Dhaka, Bin Zaman Group FAQ, Free Registration Land Share"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
        extraSchema={faqSchema}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#547083] hover:text-[#233C55]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-[#547083] uppercase">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AEO KNOWLEDGE CENTER</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
              Land Share Questions & Answers
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#475569]">
              Browse verified answers by topic or contact our Mohammadpur
              office directly at {COMPANY.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      <FaqSection showCategoryFilter />
      <LeadCaptureSection />
    </>
  );
}
