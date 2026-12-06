import { motion } from "framer-motion";
import { OWNERSHIP_STEPS } from "../data/site-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#DCE2E8] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            How Ownership Works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
            Four direct steps from verifying the 5 Katha land records to
            completed registration and collective construction.
          </p>
        </motion.div>

        {/* Horizontal 4-Step Architectural Timeline (Desktop) / Clean Numbered List (Mobile) */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#DCE2E8] border-y border-[#DCE2E8] md:grid-cols-4 md:divide-x md:divide-y-0">
          {OWNERSHIP_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE }}
              className="py-8 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <span className="tabular-specs font-mono text-sm font-bold text-[#162B44]">
                {step.number}.
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
