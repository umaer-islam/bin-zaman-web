import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, MessageCircle } from "lucide-react";
import { COMPANY, createWhatsAppLink } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { LegalChecklistSection } from "../components/LegalChecklistSection";
import { OwnershipProcessSection } from "../components/OwnershipProcessSection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";
import { ActionButton } from "../components/ui/ActionButton";

export function LegalVerificationPage() {
  return (
    <>
      <SeoHead
        path="/legal-verification"
        title={`Land Document Verification & Saf Kabla Due Diligence | ${COMPANY.name}`}
        description="Verify CS, SA, RS, BS Khatians, Bia deeds, Namjari, and land tax receipts in person at Bin Zaman Group's Mohammadpur office before booking your Land Share."
        keywords="Verify Land Documents Bangladesh, CS SA RS BS Khatian Check Dhaka, Namjari DCR Verification, Saf Kabla Due Diligence"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Legal Verification", path: "/legal-verification" },
        ]}
      />

      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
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
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LEGAL TRANSPARENCY CENTER</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#233C55] sm:text-5xl leading-[1.1]">
                Independent Document Verification Before You Commit
              </h1>
              <p className="mt-5 text-base leading-[1.75] text-[#475569] sm:text-[17px]">
                Trust starts with verifiable paperwork. Visit{" "}
                <strong className="text-[#233C55]">{COMPANY.address}</strong>{" "}
                to inspect every record of our 5 Katha Shuchona Model Town
                plot—and bring your own legal advisor for full peace of mind.
              </p>
            </div>

            <ActionButton
              variant="primary"
              href={createWhatsAppLink(
                "Assalamu Alaikum Bin Zaman Group, I would like to schedule an office appointment to inspect the original land documents for the 5 Katha Shuchona Model Town project."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Document Inspection</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <LegalChecklistSection />
      <OwnershipProcessSection />
      <LeadCaptureSection />
    </>
  );
}
