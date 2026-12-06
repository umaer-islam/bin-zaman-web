import { motion } from "framer-motion";
import { COMPANY, VERIFICATION_ROWS } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function VerificationSection() {
  return (
    <section
      id="why-this-model"
      className="border-b border-[#DCE2E8] bg-[#F5F6F8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
              Built on Verification, Not Promises.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              Bin Zaman Group invites every buyer to inspect original land
              papers in person at {COMPANY.shortAddress} before paying a single
              taka.
            </p>
          </motion.div>

          {/* Right Column: 4 Sharp Scannable Horizontal Rows */}
          <div className="divide-y divide-[#DCE2E8] border-y border-[#DCE2E8] lg:col-span-7">
            {VERIFICATION_ROWS.map((row, idx) => (
              <motion.div
                key={row.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE }}
                className="py-7 first:pt-6 last:pb-6"
              >
                <p className="font-mono text-xs font-semibold tracking-wider text-[#2E4A68] uppercase">
                  {row.code}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#0F172A] sm:text-xl">
                  {row.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#475569]">
                  {row.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
