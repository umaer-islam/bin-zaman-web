import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COMPANY, FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SplitText } from "./reactbits/SplitText";
import { ActionButton } from "./ui/ActionButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clear Value Proposition & Direct Actions */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="font-mono text-xs font-semibold tracking-[0.16em] text-[#547083] uppercase"
            >
              Shuchona Model Town, Mohammadpur • Dhaka-1207
            </motion.p>

            <h1
              id="hero-heading"
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#233C55] leading-[1.08] sm:text-5xl lg:text-[3.4rem]"
            >
              <SplitText text="Own Land in Mohammadpur. Build at Actual Cost." />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-[1.75] text-[#475569] sm:text-[17px]"
            >
              Acquire direct {FLAGSHIP_PROJECT.registrationTermBn} land share
              ownership on a verified {FLAGSHIP_PROJECT.landArea} residential
              plot. Inspect original deeds, Khatians, and mutation records in
              person at our Mohammadpur office before making any commitment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <ActionButton variant="primary" to="/contact">
                <span>Book Office &amp; Site Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>

              <ActionButton
                variant="secondary"
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp: {COMPANY.phoneDisplay}</span>
              </ActionButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-8 border-t border-[#E2E8F0] pt-5 text-xs leading-relaxed text-[#64748B]"
            >
              <strong className="font-semibold text-[#233C55]">
                {COMPANY.name}
              </strong>{" "}
              — {COMPANY.address}
            </motion.p>
          </div>

          {/* Right Column: Minimal Institutional Offering Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-7 sm:p-8">
              <div className="border-b border-[#E2E8F0] pb-4">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#547083] uppercase">
                  Active Land Share Offering
                </p>
                <h2 className="mt-1.5 text-lg font-bold text-[#233C55]">
                  {FLAGSHIP_PROJECT.title}
                </h2>
              </div>

              <dl className="divide-y divide-[#E2E8F0] text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#64748B]">Location</dt>
                  <dd className="text-right font-semibold text-[#1E293B]">
                    Shuchona Model Town, Dhaka-1207
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#64748B]">Land Area</dt>
                  <dd className="font-mono font-semibold text-[#1E293B]">
                    {FLAGSHIP_PROJECT.landArea} ({FLAGSHIP_PROJECT.totalShares}{" "}
                    Shares)
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#64748B]">Price Per Share</dt>
                  <dd className="font-mono font-bold text-[#233C55]">
                    {FLAGSHIP_PROJECT.priceFormatted}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-[#64748B]">Availability</dt>
                  <dd className="font-mono font-semibold text-[#233C55]">
                    {FLAGSHIP_PROJECT.sharesRemaining} of{" "}
                    {FLAGSHIP_PROJECT.totalShares} Remaining (
                    {FLAGSHIP_PROJECT.sharesSold} Sold)
                  </dd>
                </div>
              </dl>

              <div className="mt-3 border-l-2 border-[#233C55] bg-white px-4 py-3 text-xs leading-relaxed text-[#1E293B]">
                <span className="font-semibold text-[#233C55]">
                  Early-Bird Benefit:
                </span>{" "}
                {FLAGSHIP_PROJECT.earlyBirdOfferDetail}
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  to="/legal-verification"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#233C55] transition-colors hover:text-[#547083]"
                >
                  <span>Review 6-Point Document Verification Checklist</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
