import { motion } from "framer-motion";
import { PROJECT, buildWhatsAppUrl } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-72px)] flex-col justify-between bg-[#162B44] text-white hero-blueprint-grid"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-white leading-[1.06] sm:text-5xl lg:text-[4.15rem]">
            Own Land in Mohammadpur.
            <br />
            Build at Actual Cost.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            5 Katha residential land share in Shuchona Model Town, Dhaka-1207 —
            transparent ownership starting at{" "}
            <span className="tabular-specs font-semibold text-white">
              {PROJECT.priceDisplay}
            </span>{" "}
            per share.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[2px] bg-white px-7 py-4 text-sm font-semibold text-[#162B44] transition-colors hover:bg-[#F5F6F8]"
            >
              Book Office &amp; Site Visit
            </a>

            <a
              href="#project"
              className="inline-flex items-center justify-center rounded-[2px] border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              View Project Breakdown ↓
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Architectural Spec Bar (1px Hairline Separated) */}
      <div className="border-t border-white/15 bg-[#162B44]/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="py-5 sm:pr-6">
              <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Location
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {PROJECT.location}
              </dd>
            </div>

            <div className="py-5 sm:pl-6 lg:px-6">
              <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Land Size
              </dt>
              <dd className="tabular-specs mt-1 text-sm font-semibold text-white">
                {PROJECT.landArea}
              </dd>
            </div>

            <div className="py-5 sm:pr-6 lg:px-6">
              <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Per Share
              </dt>
              <dd className="tabular-specs mt-1 text-sm font-semibold text-white">
                {PROJECT.priceDisplay}
              </dd>
            </div>

            <div className="py-5 sm:pl-6 lg:pl-6">
              <dt className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Availability
              </dt>
              <dd className="tabular-specs mt-1 text-sm font-semibold text-white">
                {PROJECT.sharesRemaining} of {PROJECT.totalShares} Remaining (
                {PROJECT.sharesSold} Sold)
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
