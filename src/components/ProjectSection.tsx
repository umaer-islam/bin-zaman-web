import { motion } from "framer-motion";
import { PROJECT, buildWhatsAppUrl } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectSection() {
  const soldPct = Math.round((PROJECT.sharesSold / PROJECT.totalShares) * 100);

  return (
    <section
      id="project"
      className="border-b border-[#DCE2E8] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Architectural Site Photo Frame + Minimal Share Progress Bar */}
          <div className="lg:col-span-6">
            <figure className="border border-[#DCE2E8] bg-[#F5F6F8]">
              <div className="relative flex aspect-[16/10] w-full flex-col justify-between p-6 frame-drafting-grid">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#475569]">
                  <span>SITE PHOTOGRAPH FRAME</span>
                  <span className="tabular-specs">{PROJECT.coordinates}</span>
                </div>

                {/* Minimal architectural crosshair */}
                <div className="my-auto flex flex-col items-center justify-center text-center">
                  <div className="h-px w-16 bg-[#162B44]/30" />
                  <p className="my-3 font-mono text-xs font-medium tracking-widest text-[#162B44] uppercase">
                    Shuchona Model Town • 5 Katha Plot
                  </p>
                  <div className="h-px w-16 bg-[#162B44]/30" />
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] text-[#475569]">
                  <span>MOHAMMADPUR, DHAKA-1207</span>
                  <span>ON-SITE WALKTHROUGH AVAILABLE</span>
                </div>
              </div>

              <figcaption className="border-t border-[#DCE2E8] bg-white px-5 py-3.5 text-sm text-[#475569]">
                Office located directly in Shuchona Model Town — Walk to the
                plot
              </figcaption>
            </figure>

            {/* Minimal Share Progress Bar */}
            <div className="mt-8 border border-[#DCE2E8] bg-[#F5F6F8] p-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Share Allocation Status
                </p>
                <p className="tabular-specs text-sm font-semibold text-[#162B44]">
                  {PROJECT.sharesSold} Sold • {PROJECT.sharesRemaining} Available
                  out of {PROJECT.totalShares} Total Shares
                </p>
              </div>

              <div
                role="progressbar"
                aria-valuenow={PROJECT.sharesSold}
                aria-valuemin={0}
                aria-valuemax={PROJECT.totalShares}
                aria-label="5 sold out of 30 total shares"
                className="mt-4 h-2 w-full bg-[#DCE2E8]"
              >
                <div
                  style={{ width: `${soldPct}%` }}
                  className="h-full bg-[#162B44]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Clean Hairline Spec Table + Early-Bird Left-Bar Callout */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
              Shuchona Model Town Land Share Project
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              Acquire direct joint land ownership in Mohammadpur before vertical
              development begins, backed by full legal verification at our
              neighborhood office.
            </p>

            {/* Hairline-Divided Spec Table */}
            <dl className="mt-8 divide-y divide-[#DCE2E8] border-y border-[#DCE2E8]">
              <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-[#475569]">Location</dt>
                <dd className="text-base font-semibold text-[#0F172A]">
                  {PROJECT.location}
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-[#475569]">
                  Land Area
                </dt>
                <dd className="tabular-specs text-base font-semibold text-[#0F172A]">
                  {PROJECT.landArea}
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-[#475569]">
                  Total Shares
                </dt>
                <dd className="tabular-specs text-base font-semibold text-[#0F172A]">
                  {PROJECT.totalShares} Shares
                </dd>
              </div>

              <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                <dt className="text-sm font-medium text-[#475569]">
                  Price Per Share
                </dt>
                <dd className="tabular-specs text-base font-semibold text-[#162B44]">
                  {PROJECT.priceLong}
                </dd>
              </div>
            </dl>

            {/* Early-Bird Benefit — Left Navy Accent Bar */}
            <div className="mt-8 border-l-4 border-[#162B44] bg-[#F5F6F8] py-4 pr-5 pl-5">
              <p className="text-sm font-bold text-[#162B44]">
                Early-Bird Benefit
              </p>
              <p className="mt-1 text-base leading-relaxed text-[#0F172A]">
                <strong>Free Registration</strong> for the first 10 buyers who
                complete full payment.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(
                  "Assalamu Alaikum Bin Zaman Group, I would like to visit your Shuchona Model Town office to verify the land documents for the 5 Katha project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[2px] bg-[#162B44] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#2E4A68]"
              >
                Verify Documents at Our Office
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
